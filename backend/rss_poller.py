import feedparser
import logging
from datetime import datetime, timezone
from time import mktime
from sqlalchemy.orm import Session
from .database import SessionLocal
from .models import Incident
from .classifier import classify_incident
from .config import settings
from .slack import send_slack_alert  # Will create this next

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def fetch_and_process_feeds():
    logger.info("Starting RSS polling...")
    db = SessionLocal()
    try:
        for feed_config in settings.RSS_FEEDS:
            process_feed(db, feed_config)
    except Exception as e:
        logger.error(f"Error during RSS polling: {e}")
    finally:
        db.close()

def process_feed(db: Session, feed_config: dict):
    system_name = feed_config["system_name"]
    url = feed_config["url"]
    
    logger.info(f"Polling feed for {system_name}: {url}")
    feed = feedparser.parse(url)
    
    for entry in feed.entries:
        title = entry.get("title", "")
        description = entry.get("description", entry.get("summary", ""))
        link = entry.get("link", "")
        
        # Parse publication time
        published_struct = entry.get("published_parsed")
        if published_struct:
            published_time = datetime.fromtimestamp(mktime(published_struct), tz=timezone.utc)
        else:
            published_time = datetime.now(timezone.utc)
            
        # Deduplication check
        existing = db.query(Incident).filter(
            Incident.system_name == system_name,
            Incident.title == title,
            Incident.published_time == published_time
        ).first()
        
        if existing:
            continue
            
        # Classification
        incident_type, status = classify_incident(title, description)
        
        new_incident = Incident(
            system_name=system_name,
            title=title,
            description=description,
            link=link,
            published_time=published_time,
            incident_type=incident_type,
            status=status
        )
        
        db.add(new_incident)
        db.commit()
        db.refresh(new_incident)
        
        logger.info(f"New entry recorded for {system_name}: {title}")
        
        # Slack Alert for Incidents
        if incident_type == "incident":
            # Check for resolution transitions if needed, but for MVP simple alert for new is enough
            send_slack_alert(new_incident)
        elif status == "resolved":
            # Send alert for resolved status even if it's maintenance/unknown?
            # Requirement says Slack alert for NEW incident, and for Status change to Resolved.
            send_slack_alert(new_incident)

def start_polling():
    from apscheduler.schedulers.background import BackgroundScheduler
    scheduler = BackgroundScheduler()
    scheduler.add_job(fetch_and_process_feeds, 'interval', seconds=settings.POLL_INTERVAL_SECONDS)
    # Trigger initial poll
    fetch_and_process_feeds()
    scheduler.start()
    logger.info("Scheduler started.")
