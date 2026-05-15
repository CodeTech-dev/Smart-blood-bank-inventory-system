from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_user
import models, schemas
import models as user_models

router = APIRouter()

@router.get("/", response_model=list[schemas.InventoryOut])
def get_all(db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    return db.query(models.Inventory).all()

@router.post("/", response_model=schemas.InventoryOut)
def create(item: schemas.InventoryCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = models.Inventory(**item.dict())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

@router.put("/{id}", response_model=schemas.InventoryOut)
def update(id: int, item: schemas.InventoryCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = db.query(models.Inventory).filter(models.Inventory.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    for key, value in item.dict().items():
        setattr(record, key, value)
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