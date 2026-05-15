from sqlalchemy import Column, Integer, String, DateTime
from database import Base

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