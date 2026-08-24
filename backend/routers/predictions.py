from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date
import pandas as pd

from database import get_db
from auth import get_current_user
import models
from predictor import forecast_all_series, build_series_id, BLOOD_GROUPS, BLOOD_COMPONENTS

router = APIRouter()

def build_monthly_history(db: Session) -> dict:
    """
    Queries the transfusions table and aggregates units_used by
    year, month, blood_group, and blood_component. Returns a dict
    mapping series_id ('O+_WholeBlood') to a chronologically ordered
    list of monthly totals, e.g.
        { "O+_WholeBlood": [65, 72, 58, ...], ... }
    """
    transfusions = db.query(models.Transfusion).all()

    if not transfusions:
        return {}

    rows = []
    for t in transfusions:
        if not t.component or not t.bloodGroup or not t.dateTime:
            continue
        try:
            date_part = t.dateTime.split("T")[0]
            parsed_date = pd.to_datetime(date_part)
            rows.append({
                "date": parsed_date.replace(day=1),
                "blood_group": t.bloodGroup,
                "blood_component": t.component,
                "units_requested": t.unitsUsed or 0,
            })
        except Exception:
            continue

    if not rows:
        return {}

    df = pd.DataFrame(rows)
    df = (
        df.groupby(["date", "blood_group", "blood_component"], as_index=False)
        .agg(units_requested=("units_requested", "sum"))
        .sort_values("date")
    )

    monthly_history = {}
    for blood_group in BLOOD_GROUPS:
        for component in BLOOD_COMPONENTS:
            series_id = build_series_id(blood_group, component)
            series_df = df[
                (df["blood_group"] == blood_group) &
                (df["blood_component"] == component)
            ].sort_values("date")
            monthly_history[series_id] = series_df["units_requested"].tolist()

    return monthly_history


@router.get("/forecast")
def get_forecast(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    """
    Returns a demand forecast for all 16 blood_group + component
    combinations using the LSTM model. Target month is always the
    next calendar month from today.
    """
    today = date.today()
    target_month = 1 if today.month == 12 else today.month + 1

    try:
        monthly_history = build_monthly_history(db)
        forecasts = forecast_all_series(monthly_history)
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
                "quantity": d.quantity,
                "donationDate": d.donationDate,
                "screeningStatus": d.screeningStatus,
            }
            for d in donations
        ],
    }