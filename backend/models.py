from sqlalchemy import Column, Integer, String, DateTime
from database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Integer, default=1)  # 1 = active, 0 = disabled
    
class Inventory(Base):
    __tablename__ = "inventory"
    id = Column(Integer, primary_key=True, index=True)
    bloodGroup = Column(String)
    component = Column(String)
    quantity = Column(Integer)
    collectionDate = Column(String)
    expiryDate = Column(String)
    status = Column(String)

class Donation(Base):
    __tablename__ = "donations"
    id = Column(Integer, primary_key=True, index=True)
    donorId = Column(String)
    bloodGroup = Column(String)
    volume = Column(Integer)
    donationDate = Column(String)
    screeningStatus = Column(String)

class Transfusion(Base):
    __tablename__ = "transfusions"
    id = Column(Integer, primary_key=True, index=True)
    patientId = Column(String)
    patientName = Column(String)
    patientAge = Column(String)
    patientGender = Column(String)
    bloodGroup = Column(String)
    component = Column(String, nullable=True)
    unitsRequested = Column(Integer, default=0)
    unitsUsed = Column(Integer, default=0)
    dateTime = Column(String)
    ward = Column(String)
    doctor = Column(String, nullable=True)
    clinicalIndication = Column(String)
    urgencyLevel = Column(String)
    status = Column(String, default="Pending")
    loggedBy = Column(String, nullable=True)

class Settings(Base):
    __tablename__ = "settings"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, unique=True, index=True)
    a_pos = Column(Integer, default=0)
    a_neg = Column(Integer, default=0)
    b_pos = Column(Integer, default=0)
    b_neg = Column(Integer, default=0)
    o_pos = Column(Integer, default=0)
    o_neg = Column(Integer, default=0)
    ab_pos = Column(Integer, default=0)
    ab_neg = Column(Integer, default=0)

class PasswordResetToken(Base):
    __tablename__ = "password_reset_tokens"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    token = Column(String, unique=True, index=True)
    expires_at = Column(DateTime)  # ISO format string
    used = Column(Integer, default=0)  # 0 = unused, 1 = used