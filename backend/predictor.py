import os
import pickle
import numpy as np
import pandas as pd

# ── Load model artifacts once on module import ─────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "blood_demand_rf_deploy_model.pkl")
FEATURES_PATH = os.path.join(BASE_DIR, "models", "blood_demand_rf_deploy_features.pkl")

with open(MODEL_PATH, "rb") as f:
    rf_deploy_model = pickle.load(f)

with open(FEATURES_PATH, "rb") as f:
    deploy_feature_cols = pickle.load(f)

BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
BLOOD_COMPONENTS = ["Whole Blood", "FFP"]
TARGET = "units_requested"


def predict_next_month_demand(
    recent_records_df: pd.DataFrame,
    blood_group: str,
    blood_component: str,
    target_month: int,
) -> float:
    """
    Predicts units_requested for the next month for a given
    blood_group + blood_component combination.

    recent_records_df must have columns:
        date, blood_group, blood_component, units_requested
    containing aggregated monthly demand — at least 3 months of history
    for this specific blood_group/component combination.

    Returns predicted units_requested (rounded to 1 decimal place).
    Raises ValueError if fewer than 3 months of history are available.
    """
    series = recent_records_df[
        (recent_records_df["blood_group"] == blood_group) &
        (recent_records_df["blood_component"] == blood_component)
    ].sort_values("date")

    if len(series) < 3:
        raise ValueError(
            f"Need at least 3 months of history for {blood_group} {blood_component}. "
            f"Only {len(series)} month(s) found."
        )

    last_3 = series[TARGET].values[-3:]

    row = {
        "month": target_month,
        "is_festive_period": 1 if target_month in [12, 1] else 0,
        "demand_lag1": last_3[-1],
        "demand_lag2": last_3[-2],
        "rolling_mean_3": np.mean(last_3),
        "rolling_std_3": np.std(last_3, ddof=1),
    }

    # One-hot encode blood_group and blood_component to match training columns
    for col in deploy_feature_cols:
        if col.startswith("bg_"):
            row[col] = 1 if col == f"bg_{blood_group}" else 0
        elif col.startswith("comp_"):
            comp_clean = blood_component.replace(" ", "")
            row[col] = 1 if col == f"comp_{comp_clean}" else 0

    row_df = pd.DataFrame([row])[deploy_feature_cols]
    prediction = rf_deploy_model.predict(row_df)[0]
    return round(float(prediction), 1)


def forecast_all_series(
    recent_records_df: pd.DataFrame,
    target_month: int,
) -> list[dict]:
    """
    Runs predict_next_month_demand for all 16 blood_group + component
    combinations. Returns a list of result dicts, one per combination.
    Combinations with insufficient history return status='insufficient_history'
    instead of a prediction.
    """
    results = []
    for blood_group in BLOOD_GROUPS:
        for component in BLOOD_COMPONENTS:
            try:
                predicted = predict_next_month_demand(
                    recent_records_df,
                    blood_group,
                    component,
                    target_month,
                )
                results.append({
                    "bloodGroup": blood_group,
                    "component": component,
                    "predictedUnits": predicted,
                    "status": "ok",
                })
            except ValueError:
                results.append({
                    "bloodGroup": blood_group,
                    "component": component,
                    "predictedUnits": None,
                    "status": "insufficient_history",
                })
    return results