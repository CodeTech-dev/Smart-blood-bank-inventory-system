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
    bloodGroup = Column(String)
    unitsUsed = Column(Integer)
    dateTime = Column(String)
    ward = Column(String)
    doctor = Column(String, nullable=True)

class Settings(Base):
    __tablename__ = "settings"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, unique=True, index=True)
    a_pos = Column(Integer, default=50)
    a_neg = Column(Integer, default=25)
    b_pos = Column(Integer, default=40)
    b_neg = Column(Integer, default=20)
    o_pos = Column(Integer, default=60)
    o_neg = Column(Integer, default=30)
    ab_pos = Column(Integer, default=35)
    ab_neg = Column(Integer, default=15)