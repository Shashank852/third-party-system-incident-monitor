from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import datetime, timedelta
from ..database import get_db
from ..models import Incident
from ..schemas import Incident as IncidentSchema

router = APIRouter(prefix="/incidents", tags=["incidents"])

@router.get("/", response_model=List[IncidentSchema])
def get_incidents(hours: int = Query(24), db: Session = Depends(get_db)):
    cutoff = datetime.utcnow() - timedelta(hours=hours)
    return db.query(Incident).filter(Incident.published_time >= cutoff).order_by(Incident.published_time.desc()).all()

@router.get("/{system_name}", response_model=List[IncidentSchema])
def get_system_incidents(system_name: str, db: Session = Depends(get_db)):
    return db.query(Incident).filter(Incident.system_name.ilike(system_name)).order_by(Incident.published_time.desc()).all()
