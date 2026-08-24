import os
import json
import numpy as np
import tensorflow as tf
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ARTIFACT_DIR = os.path.join(BASE_DIR, "models")

MODEL_PATH = os.path.join(ARTIFACT_DIR, "lstm_demand_model.keras")
SCALERS_PATH = os.path.join(ARTIFACT_DIR, "lstm_scalers.pkl")
METADATA_PATH = os.path.join(ARTIFACT_DIR, "lstm_metadata.json")

# ── Load artifacts once on module import ────────────────────────
lstm_model = tf.keras.models.load_model(MODEL_PATH)
lstm_scalers = joblib.load(SCALERS_PATH)
with open(METADATA_PATH) as f:
    lstm_metadata = json.load(f)

SEQ_LEN = lstm_metadata["seq_len"]

BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
BLOOD_COMPONENTS = ["Whole Blood", "FFP"]


def build_series_id(blood_group: str, blood_component: str) -> str:
    """Converts 'O+', 'Whole Blood' -> 'O+_WholeBlood' to match training format."""
    comp_clean = blood_component.replace(" ", "")
    return f"{blood_group}_{comp_clean}"


def predict_next_month(
    series_id: str,
    last_n_months_values: list,
) -> float:
    """
    series_id: e.g. 'O+_WholeBlood'
    last_n_months_values: list of the last seq_len real units_requested values,
                           in chronological order (oldest to newest)
    Returns predicted units_requested for the next month, in real units.
    Raises ValueError if series is unknown or history length is wrong.
    """
    if series_id not in lstm_scalers:
        raise ValueError(
            f"Unknown series_id '{series_id}'. "
            f"Known series: {list(lstm_scalers.keys())}"
        )

    if len(last_n_months_values) != SEQ_LEN:
        raise ValueError(
            f"Expected {SEQ_LEN} months of history for {series_id}, "
            f"got {len(last_n_months_values)}"
        )

    scaler = lstm_scalers[series_id]

    values_arr = np.array(last_n_months_values).reshape(-1, 1)
    scaled_values = scaler.transform(values_arr).flatten()

    X_input = scaled_values.reshape(1, SEQ_LEN, 1)

    pred_scaled = lstm_model.predict(X_input, verbose=0).flatten()[0]
    pred_real = scaler.inverse_transform([[pred_scaled]])[0][0]

    return max(0, round(float(pred_real), 1))


def forecast_all_series(monthly_history: dict) -> list[dict]:
    """
    monthly_history: dict mapping series_id ('O+_WholeBlood') to a list of
    monthly totals in chronological order, e.g.
        { "O+_WholeBlood": [65, 72, 58, 70, ...], ... }

    Runs predict_next_month for all 16 blood_group + component combinations,
    using only the LAST seq_len values of each series' history.
    Returns a list of result dicts, one per combination. Combinations with
    fewer than seq_len months of history return status='insufficient_history'.
    """
    results = []
    for blood_group in BLOOD_GROUPS:
        for component in BLOOD_COMPONENTS:
            series_id = build_series_id(blood_group, component)
            history = monthly_history.get(series_id, [])

            if len(history) < SEQ_LEN:
                results.append({
                    "bloodGroup": blood_group,
                    "component": component,
                    "predictedUnits": None,
                    "status": "insufficient_history",
                })
                continue

            last_values = history[-SEQ_LEN:]

            try:
                predicted = predict_next_month(series_id, last_values)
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