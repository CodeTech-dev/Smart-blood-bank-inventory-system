from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from datetime import date
import pandas as pd

from database import get_db
from auth import get_current_user
import models
from predictor import forecast_all_series

router = APIRouter()


def build_monthly_records(db: Session) -> pd.DataFrame:
    """
    Queries the transfusions table and aggregates units_requested
    by year, month, blood_group, and blood_component.
    Returns a DataFrame matching what predict_next_month_demand expects:
    columns: date, blood_group, blood_component, units_requested
    """
    transfusions = db.query(models.Transfusion).all()

    if not transfusions:
        return pd.DataFrame(
            columns=["date", "blood_group", "blood_component", "units_requested"]
        )

    rows = []
    for t in transfusions:
        if not t.component or not t.bloodGroup or not t.dateTime:
            continue
        try:
            # Parse date from dateTime string
            date_part = t.dateTime.split("T")[0]
            parsed_date = pd.to_datetime(date_part)
            rows.append({
                "date": parsed_date.replace(day=1),  # first of month for grouping
                "blood_group": t.bloodGroup,
                "blood_component": t.component,
                "units_requested": t.unitsUsed or 0,
            })
        except Exception:
            continue

    if not rows:
        return pd.DataFrame(
            columns=["date", "blood_group", "blood_component", "units_requested"]
        )

    df = pd.DataFrame(rows)

    # Aggregate to monthly totals per blood_group + component
    df = (
        df.groupby(["date", "blood_group", "blood_component"], as_index=False)
        .agg(units_requested=("units_requested", "sum"))
    )

    return df.sort_values("date").reset_index(drop=True)


@router.get("/forecast")
def get_forecast(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    """
    Returns a demand forecast for all 16 blood_group + component combinations.
    Target month is always the next calendar month from today.
    Combinations with insufficient history return status='insufficient_history'.
    """
    today = date.today()
    # Target month: next month
    if today.month == 12:
        target_month = 1
    else:
        target_month = today.month + 1

    try:
        recent_records_df = build_monthly_records(db)
        forecasts = forecast_all_series(recent_records_df, target_month)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Forecast generation failed: {str(e)}"
        )

    return {
        "generatedAt": today.isoformat(),
        "targetMonth": target_month,
        "modelReady": True,
        "forecasts": forecasts,
    }


@router.get("/export-training-data")
def export_training_data(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    """
    Exports all transfusion records as structured JSON for
    model retraining purposes.
    """
    transfusions = db.query(models.Transfusion).all()
    inventory = db.query(models.Inventory).all()
    donations = db.query(models.Donation).all()

    return {
        "transfusions": [
            {
                "id": t.id,
                "bloodGroup": t.bloodGroup,
                "component": t.component,
                "unitsUsed": t.unitsUsed,
                "unitsRequested": t.unitsRequested,
                "dateTime": t.dateTime,
                "ward": t.ward,
                "urgencyLevel": t.urgencyLevel,
                "clinicalIndication": t.clinicalIndication,
            }
            for t in transfusions
        ],
        "inventory": [
            {
                "id": i.id,
                "bloodGroup": i.bloodGroup,
                "component": i.component,
                "quantity": i.quantity,
                "status": i.status,
                "expiryDate": i.expiryDate,
            }
            for i in inventory
        ],
        "donations": [
            {
                "id": d.id,
                "bloodGroup": d.bloodGroup,
                "volume": d.volume,
                "donationDate": d.donationDate,
                "screeningStatus": d.screeningStatus,
            }
            for d in donations
        ],
    }