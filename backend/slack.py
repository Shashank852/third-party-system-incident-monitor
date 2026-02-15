import requests
import logging
from .config import settings

logger = logging.getLogger(__name__)

def send_slack_alert(incident):
    """
    Sends a message to Slack via Webhook.
    """
    if not settings.SLACK_WEBHOOK_URL:
        logger.warning("SLACK_WEBHOOK_URL not set. Skipping alert.")
        return

    icon = "🚨" if incident.status == "ongoing" else "✅"
    status_label = "Resolved" if incident.status == "resolved" else incident.status.capitalize()
    
    payload = {
        "text": f"{icon} {incident.system_name} - {incident.title}\nStatus: {status_label}\nPublished: {incident.published_time}\nLink: {incident.link}"
    }

    try:
        response = requests.post(settings.SLACK_WEBHOOK_URL, json=payload)
        response.raise_for_status()
    except Exception as e:
        logger.error(f"Failed to send Slack alert: {e}")
