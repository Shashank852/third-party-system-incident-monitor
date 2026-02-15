from database import SessionLocal
from models import Incident
from classifier import classify_incident

def reclassify():
    db = SessionLocal()
    try:
        incidents = db.query(Incident).all()
        count = 0
        for incident in incidents:
            old_type = incident.incident_type
            new_type, new_status = classify_incident(incident.title, incident.description)
            if old_type != new_type:
                incident.incident_type = new_type
                count += 1
        db.commit()
        print(f"Reclassified {count} incidents.")
    except Exception as e:
        print(f"Error during reclassification: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    reclassify()
