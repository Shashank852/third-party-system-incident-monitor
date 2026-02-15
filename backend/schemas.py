from pydantic import BaseModel
from datetime import datetime
from uuid import UUID
from typing import Optional

class IncidentBase(BaseModel):
    system_name: str
    title: str
    description: Optional[str] = None
    link: Optional[str] = None
    published_time: datetime
    incident_type: str
    status: str

class IncidentCreate(IncidentBase):
    pass

class Incident(IncidentBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class HealthResponse(BaseModel):
    status: str

class MetricsResponse(BaseModel):
    incident_count_24h: int
    maintenance_count_24h: int
    most_unstable_vendor: Optional[str] = None

class VendorScoreResponse(BaseModel):
    system_name: str
    score: int
