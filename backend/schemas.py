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
    # status is intentionally removed — backend calculates this automatically

class InventoryOut(BaseModel):
    id: int
    bloodGroup: str
    component: str
    quantity: int
    collectionDate: str
    expiryDate: str
    status: str  # computed by backend, read-only on frontend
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
    patientName: str
    patientAge: str
    patientGender: str
    bloodGroup: str
    component: Optional[str] = None
    unitsRequested: int = 0
    unitsUsed: int = 0
    dateTime: str
    ward: str
    doctor: Optional[str] = None
    clinicalIndication: str
    urgencyLevel: str
    status: str = "Pending"
    loggedBy: Optional[str] = None

class TransfusionOut(TransfusionCreate):
    id: int
    class Config:
        from_attributes = True

class SettingsSchema(BaseModel):
    a_pos: int = 0
    a_neg: int = 0
    b_pos: int = 0
    b_neg: int = 0
    o_pos: int = 0
    o_neg: int = 0
    ab_pos: int = 0
    ab_neg: int = 0

class SettingsOut(SettingsSchema):
    class Config:
        from_attributes = True

class ForgotPasswordRequest(BaseModel):
    email: str

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str