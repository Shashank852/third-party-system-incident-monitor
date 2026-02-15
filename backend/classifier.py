from typing import Tuple

INCIDENT_KEYWORDS = ["outage", "down", "degraded", "disruption", "unavailable", "investigating", "identified", "monitoring"]
MAINTENANCE_KEYWORDS = ["maintenance", "scheduled", "upgrade", "planned", "scheduled event"]
RESOLVED_KEYWORDS = ["resolved", "fixed", "restored", "operational", "completed"]

def classify_incident(title: str, description: str) -> Tuple[str, str]:
    """
    Classifies an incident based on keywords in title and description.
    Returns: (incident_type, status)
    """
    text = (title + " " + (description or "")).lower()
    
    # 1. Classify Type
    incident_type = "unknown"
    if any(keyword in text for keyword in MAINTENANCE_KEYWORDS):
        incident_type = "maintenance"
    elif any(keyword in text for keyword in INCIDENT_KEYWORDS):
        incident_type = "incident"
        
    # 2. Classify Status
    status = "ongoing"
    if any(keyword in text for keyword in RESOLVED_KEYWORDS):
        status = "resolved"
        
    return incident_type, status
