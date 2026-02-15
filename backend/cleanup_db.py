from database import SessionLocal
from models import Incident

def cleanup():
    db = SessionLocal()
    try:
        deleted = db.query(Incident).filter(Incident.system_name == 'MockVendor').delete()
        db.commit()
        print(f"Deleted {deleted} records for MockVendor.")
    except Exception as e:
        print(f"Error during cleanup: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    cleanup()
