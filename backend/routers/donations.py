from datetime import date, timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_user
import models, schemas
import models as user_models

router = APIRouter()


def calculate_expiry_date(collection_date: str) -> str:
    collected = date.fromisoformat(collection_date)
    expiry = collected + timedelta(days=42)
    return expiry.isoformat()


def add_cleared_donation_to_inventory(item: schemas.DonationCreate, db: Session):
    inventory_record = db.query(models.Inventory).filter(
        models.Inventory.bloodGroup == item.bloodGroup,
        models.Inventory.component == "Whole Blood"
    ).first()

    if inventory_record:
        inventory_record.quantity += item.quantity
    else:
        new_inventory = models.Inventory(
            bloodGroup=item.bloodGroup,
            component="Whole Blood",
            quantity=item.quantity,
            collectionDate=item.donationDate,
            expiryDate=calculate_expiry_date(item.donationDate),
            status="Available"
        )
        db.add(new_inventory)

@router.get("/", response_model=list[schemas.DonationOut])
def get_all(db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    return db.query(models.Donation).all()

@router.post("/", response_model=schemas.DonationOut)
def create(item: schemas.DonationCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = models.Donation(**item.dict())
    db.add(record)
    db.commit()
    db.refresh(record)

    if item.screeningStatus == "Cleared":
        add_cleared_donation_to_inventory(item, db)
        db.commit()

    return record

@router.put("/{id}", response_model=schemas.DonationOut)
def update(id: int, item: schemas.DonationCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = db.query(models.Donation).filter(models.Donation.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    was_cleared = record.screeningStatus == "Cleared"
    for key, value in item.dict().items():
        setattr(record, key, value)
    db.commit()
    db.refresh(record)

    if item.screeningStatus == "Cleared" and not was_cleared:
        add_cleared_donation_to_inventory(item, db)
        db.commit()

    return record

@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    record = db.query(models.Donation).filter(models.Donation.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    db.delete(record)
    db.commit()
    return {"message": "Deleted successfully"}