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

class SettingsSchema(BaseModel):
    a_pos: int = 50
    a_neg: int = 25
    b_pos: int = 40
    b_neg: int = 20
    o_pos: int = 60
    o_neg: int = 30
    ab_pos: int = 35
    ab_neg: int = 15

class SettingsOut(SettingsSchema):
    class Config:
        from_attributes = True