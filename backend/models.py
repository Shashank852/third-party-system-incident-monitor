import uuid
from sqlalchemy import Column, String, Text, DateTime, Index
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from .database import Base

class Incident(Base):
    __tablename__ = "incidents"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    system_name = Column(String, nullable=False)
    title = Column(Text, nullable=False)
    description = Column(Text)
    link = Column(Text)
    published_time = Column(DateTime(timezone=True), nullable=False)
    incident_type = Column(String, nullable=False)  # incident, maintenance, unknown
    status = Column(String, nullable=False)        # ongoing, resolved
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    __table_args__ = (
        Index("ix_incidents_published_time", "published_time"),
        Index("ix_incidents_system_name", "system_name"),
    )
