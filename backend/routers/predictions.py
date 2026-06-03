from fastapi import APIRouter, Depends
from auth import get_current_user
import models

router = APIRouter()

@router.get("/forecast")
def get_forecast(
    days: int = 7,
    current_user: models.User = Depends(get_current_user)
):
    # TODO: load pretrained model and return forecast
    # Model will read from transfusions and inventory tables
    return {"message": "Model not yet integrated", "days": days}

@router.get("/stock-risk")
def get_stock_risk(
    current_user: models.User = Depends(get_current_user)
):
    # TODO: return blood groups at risk of hitting critical
    return {"message": "Model not yet integrated"}

@router.get("/trends")
def get_trends(
    current_user: models.User = Depends(get_current_user)
):
    # TODO: return demand trend analysis
    return {"message": "Model not yet integrated"}