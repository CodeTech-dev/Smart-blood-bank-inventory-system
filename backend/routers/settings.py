from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_user
import models, schemas

router = APIRouter()

@router.get("/", response_model=schemas.SettingsOut)
def get_settings(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    settings = db.query(models.Settings).filter(
        models.Settings.user_id == current_user.id
    ).first()

    # If no settings row exists yet, create one with defaults
    if not settings:
        settings = models.Settings(user_id=current_user.id)
        db.add(settings)
        db.commit()
        db.refresh(settings)

    return settings

@router.put("/", response_model=schemas.SettingsOut)
def update_settings(
    data: schemas.SettingsSchema,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    settings = db.query(models.Settings).filter(
        models.Settings.user_id == current_user.id
    ).first()

    if not settings:
        settings = models.Settings(user_id=current_user.id, **data.dict())
        db.add(settings)
    else:
        for key, value in data.dict().items():
            setattr(settings, key, value)

    db.commit()
    db.refresh(settings)
    return settings