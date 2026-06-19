from datetime import date
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_user
import models, schemas
import models as user_models

router = APIRouter()

def calculate_status(quantity: int, expiry_date: str, threshold: int) -> str:
    """
    Automatically determines inventory status.
    Never trust the client to send this value.
    """
    try:
        expiry = date.fromisoformat(expiry_date)
        if date.today() > expiry:
            return "Expired"
    except ValueError:
        pass
    
    if threshold > 0 and quantity <= int(threshold * 0.5):
        return "Low"
    
    return "Available"


def get_threshold_for_group(blood_group: str, settings) -> int:
    """Maps blood group string to the correct settings column value."""
    mapping = {
        "A+": settings.a_pos, "A-": settings.a_neg,
        "B+": settings.b_pos, "B-": settings.b_neg,
        "O+": settings.o_pos, "O-": settings.o_neg,
        "AB+": settings.ab_pos, "AB-": settings.ab_neg,
    }
    return mapping.get(blood_group, 0)

@router.get("/", response_model=list[schemas.InventoryOut])
def get_all(db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    return db.query(models.Inventory).all()

@router.post("/", response_model=schemas.InventoryOut)
def create(
    item: schemas.InventoryCreate,
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    # Fetch user's threshold settings
    settings = db.query(models.Settings).filter(
        models.Settings.user_id == current_user.id
    ).first()
    threshold = get_threshold_for_group(item.bloodGroup, settings) if settings else 0
    
    # Calculate status automatically — ignore whatever client sent
    auto_status = calculate_status(item.quantity, item.expiryDate, threshold)
    
    record = models.Inventory(
        bloodGroup=item.bloodGroup,
        component=item.component,
        quantity=item.quantity,
        collectionDate=item.collectionDate,
        expiryDate=item.expiryDate,
        status=auto_status,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

@router.put("/{id}", response_model=schemas.InventoryOut)
def update(
    id: int,
    item: schemas.InventoryCreate,
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    record = db.query(models.Inventory).filter(
        models.Inventory.id == id
    ).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    
    # Recalculate status on every update
    settings = db.query(models.Settings).filter(
        models.Settings.user_id == current_user.id
    ).first()
    threshold = get_threshold_for_group(item.bloodGroup, settings) if settings else 0
    auto_status = calculate_status(item.quantity, item.expiryDate, threshold)
    
    record.bloodGroup = item.bloodGroup
    record.component = item.component
    record.quantity = item.quantity
    record.collectionDate = item.collectionDate
    record.expiryDate = item.expiryDate
    record.status = auto_status
    
    db.commit()
    db.refresh(record)
    return record

@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = db.query(models.Inventory).filter(models.Inventory.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    db.delete(record)
    db.commit()
    return {"message": "Deleted successfully"}