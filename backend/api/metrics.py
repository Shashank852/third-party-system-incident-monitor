from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta
from ..database import get_db
from ..models import Incident
from ..schemas import MetricsResponse, VendorScoreResponse

router = APIRouter(prefix="", tags=["metrics"])

@router.get("/systems")
def get_systems(db: Session = Depends(get_db)):
    from ..config import settings
    # Get unique systems from database
    db_systems = db.query(Incident.system_name).distinct().all()
    systems_set = {s[0] for s in db_systems}
    
    # Add systems from configuration
    for feed in settings.RSS_FEEDS:
        systems_set.add(feed["system_name"])
        
    return sorted(list(systems_set))

@router.get("/metrics", response_model=MetricsResponse)
def get_metrics(hours: int = 24, db: Session = Depends(get_db)):
    cutoff = datetime.utcnow() - timedelta(hours=hours)
    
    incident_count = db.query(Incident).filter(
        Incident.published_time >= cutoff,
        Incident.incident_type == "incident"
    ).count()
    
    maintenance_count = db.query(Incident).filter(
        Incident.published_time >= cutoff,
        Incident.incident_type == "maintenance"
    ).count()
    
    # Most unstable vendor in last duration
    most_unstable = db.query(Incident.system_name, func.count(Incident.id).label('count'))\
        .filter(Incident.published_time >= cutoff, Incident.incident_type == "incident")\
        .group_by(Incident.system_name)\
        .order_by(func.count(Incident.id).desc())\
        .first()
        
    return MetricsResponse(
        incident_count=incident_count,
        maintenance_count=maintenance_count,
        most_unstable_vendor=most_unstable[0] if most_unstable else None
    )

@router.get("/vendor-score/{system_name}", response_model=VendorScoreResponse)
def get_vendor_score(system_name: str, db: Session = Depends(get_db)):
    cutoff = datetime.utcnow() - timedelta(days=30)
    incident_count = db.query(Incident).filter(
        Incident.system_name.ilike(system_name),
        Incident.incident_type == "incident",
        Incident.published_time >= cutoff
    ).count()
    
    score = 100 - (incident_count * 5)
    if score < 0:
        score = 0
        
    return VendorScoreResponse(system_name=system_name, score=score)
