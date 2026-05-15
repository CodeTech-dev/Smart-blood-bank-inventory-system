from pydantic import BaseModel
from typing import Optional

# Inventory
class InventoryCreate(BaseModel):
    bloodGroup: str
    component: str
    quantity: int
    collectionDate: str
    expiryDate: str
    status: str

class InventoryOut(InventoryCreate):
    id: int
    class Config:
        from_attributes = True

# Donation
class DonationCreate(BaseModel):
    donorId: str
    bloodGroup: str
    volume: int
    donationDate: str
    screeningStatus: str

class DonationOut(DonationCreate):
    id: int
    class Config:
        from_attributes = True

# Transfusion
class TransfusionCreate(BaseModel):
    patientId: str
    bloodGroup: str
    unitsUsed: int
    dateTime: str
    ward: str
    doctor: Optional[str] = None

class TransfusionOut(TransfusionCreate):
    id: int
    class Config:
        from_attributes = True