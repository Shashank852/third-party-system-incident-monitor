from pydantic_settings import BaseSettings
from typing import List, Dict

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://postgres:postgres@db:5432/incident_monitor"
    SLACK_WEBHOOK_URL: str = ""
    POLL_INTERVAL_SECONDS: int = 120
    
    RSS_FEEDS: List[Dict[str, str]] = [
        {
            "system_name": "AWS",
            "url": "https://status.aws.amazon.com/rss/all.rss"
        },
        {
            "system_name": "Azure",
            "url": "https://azurestatusprodsin.azurewebsites.net/en-gb/status/history/"
        },
        {
            "system_name": "Cloudflare",
            "url": "https://www.cloudflarestatus.com/history.rss"
        },
        {
            "system_name": "Supabase",
            "url": "https://status.supabase.com/history.rss"
        },
        {
            "system_name": "PagerDuty",
            "url": "https://status.pagerduty.com/history.rss"
        }
    ]

    class Config:
        env_file = ".env"

settings = Settings()
