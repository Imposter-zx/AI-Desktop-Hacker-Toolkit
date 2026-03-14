from sqlalchemy import create_client, Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
import datetime

# Database setup
DB_URL = "sqlite:///./toolkit.db"
Base = declarative_base()

class Target(Base):
    __tablename__ = "targets"
    id = Column(Integer, primary_key=True, index=True)
    url = Column(String, unique=True, index=True)
    ip = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    scans = relationship("Scan", back_populates="target")

class Scan(Base):
    __tablename__ = "scans"
    id = Column(Integer, primary_key=True, index=True)
    target_id = Column(Integer, ForeignKey("targets.id"))
    type = Column(String)  # 'headers', 'ssl', 'tech', 'recon', etc.
    status = Column(String) # 'running', 'completed', 'failed'
    start_time = Column(DateTime, default=datetime.datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    
    target = relationship("Target", back_populates="scans")
    findings = relationship("Finding", back_populates="scan")

class Finding(Base):
    __tablename__ = "findings"
    id = Column(Integer, primary_key=True, index=True)
    scan_id = Column(Integer, ForeignKey("scans.id"))
    severity = Column(String) # 'critical', 'high', 'medium', 'low', 'info'
    title = Column(String)
    description = Column(Text)
    category = Column(String)
    fix = Column(Text, nullable=True)
    
    scan = relationship("Scan", back_populates="findings")

# Create engine and session
from sqlalchemy import create_engine
engine = create_engine(DB_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    Base.metadata.create_all(bind=engine)
