from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_user
import models, schemas
import models as user_models

router = APIRouter()

@router.get("/", response_model=list[schemas.TransfusionOut])
def get_all(db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    return db.query(models.Transfusion).all()

@router.post("/", response_model=schemas.TransfusionOut)
def create(item: schemas.TransfusionCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    inventory_record = db.query(models.Inventory).filter(
        models.Inventory.bloodGroup == item.bloodGroup,
        models.Inventory.component == item.component
    ).first()

    if not inventory_record or inventory_record.quantity < item.unitsUsed:
        available = inventory_record.quantity if inventory_record else 0
        raise HTTPException(
            status_code=400,
            detail=f"Insufficient stock. Only {available} units of {item.bloodGroup} {item.component} available."
        )

    inventory_record.quantity -= item.unitsUsed
    record = models.Transfusion(**item.dict())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

@router.put("/{id}", response_model=schemas.TransfusionOut)
def update(id: int, item: schemas.TransfusionCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = db.query(models.Transfusion).filter(models.Transfusion.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    for key, value in item.dict().items():
        setattr(record, key, value)
    db.commit()
    db.refresh(record)
    return record

@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = db.query(models.Transfusion).filter(models.Transfusion.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    db.delete(record)
    db.commit()
    return {"message": "Deleted successfully"}