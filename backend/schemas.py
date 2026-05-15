from pydantic import BaseModel
from typing import Optional

# User schemas
class UserCreate(BaseModel):
    username: str
    email: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str
    email: str
    is_active: int
    class Config:
        from_attributes = True

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None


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