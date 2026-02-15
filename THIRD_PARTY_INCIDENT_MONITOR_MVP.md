THIRD PARTY INCIDENT MONITOR – MVP SPECIFICATION
1. Project Overview

Build a lightweight Third-Party System Incident Monitor that:

Polls RSS feeds from external vendor status pages

Classifies entries into Incident or Maintenance

Stores last 24 hours of incidents

Exposes REST APIs

Sends Slack alerts for new incidents

Provides centralized dashboard-ready backend

This MVP must be simple, production-style, and demo-ready.

2. Technology Stack

Backend:

Python 3.11+

FastAPI

SQLAlchemy

PostgreSQL

feedparser (RSS parsing)

APScheduler (background polling)

Slack Webhook integration

Frontend (Optional for MVP Phase 1):

React

TailwindCSS

Deployment:

Docker

Docker Compose

3. Functional Requirements
3.1 RSS Polling

Poll configured RSS feeds every 2 minutes.

Parse feed entries.

Extract:

system_name

title

description

published_time

link

Deduplicate based on title + published_time.

3.2 Incident Classification

Implement keyword-based classifier.

INCIDENT_KEYWORDS:

outage

down

degraded

disruption

unavailable

MAINTENANCE_KEYWORDS:

maintenance

scheduled

upgrade

planned

Logic:

If any INCIDENT keyword found → incident_type = "incident"

If any MAINTENANCE keyword found → incident_type = "maintenance"

Else → incident_type = "unknown"

3.3 Status Logic

Status values:

ongoing

resolved

If title or description contains:

resolved

fixed

restored

→ status = resolved

Else → ongoing

3.4 Database Schema

Table: incidents

Columns:

id (UUID, primary key)

system_name (string)

title (text)

description (text)

link (text)

published_time (timestamp)

incident_type (string)

status (string)

created_at (timestamp, default now)

Add index on:

published_time

system_name

3.5 REST API Endpoints
GET /health

Returns:

{
  "status": "healthy"
}

GET /systems

Returns list of unique system names.

GET /incidents?hours=24

Returns incidents within last X hours (default 24).

Response:

[
  {
    "system_name": "Stripe",
    "title": "...",
    "incident_type": "incident",
    "status": "ongoing",
    "published_time": "..."
  }
]

GET /incidents/{system_name}

Returns incidents for specific system.

GET /metrics

Returns:

{
  "incident_count_24h": 5,
  "maintenance_count_24h": 2,
  "most_unstable_vendor": "Stripe"
}

3.6 Slack Integration

On detection of new incident:

Send webhook message:

🚨 {system_name} - {title}
Status: {status}
Published: {published_time}


Do NOT send Slack alert for maintenance entries.

When status changes to resolved:
Send:

✅ {system_name} - Resolved


Slack webhook URL must be read from environment variable:
SLACK_WEBHOOK_URL

4. Non-Functional Requirements

Deduplicate entries

Retry RSS fetch 3 times before failing

Log structured JSON logs

Expose health endpoint

Application must run via Docker Compose

Code must follow clean modular structure

5. Project Structure
third-party-monitor/
│
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── rss_poller.py
│   ├── classifier.py
│   ├── slack.py
│   ├── api/
│       ├── incidents.py
│       ├── metrics.py
│
├── docker-compose.yml
├── Dockerfile
├── requirements.txt
├── .env
└── README.md

6. Configuration

Environment Variables:

DATABASE_URL

SLACK_WEBHOOK_URL

POLL_INTERVAL_SECONDS (default 120)

RSS feeds should be defined in config as:

RSS_FEEDS = [
    {
        "system_name": "Stripe",
        "url": "https://status.stripe.com/rss"
    },
    {
        "system_name": "Cloudflare",
        "url": "https://www.cloudflarestatus.com/rss"
    }
]

7. Background Job Logic

On app startup, initialize scheduler.

Every POLL_INTERVAL_SECONDS:

Fetch all RSS feeds

Parse entries

Classify

Insert if not exists

Send Slack alert if new incident

8. Vendor Reliability Score (Basic)

Implement simple logic:

score = 100 - (incident_count_last_30_days * 5)
if score < 0:
    score = 0


Expose via:
GET /vendor-score/{system_name}

9. Future Expansion Hooks (Leave TODO Comments)

Replace keyword classifier with NLP model

Add historical analytics

Add impact mapping

Add RBAC

Add WebSocket for real-time dashboard

Replace RSS polling with webhook ingestion

10. Acceptance Criteria

MVP is complete when:

RSS feeds are polled automatically

Incidents stored in database

API endpoints working

Slack alerts working

Docker Compose runs full stack

Demo can show:

New incident appears

Slack message triggered

API returns incident list

11. Demo Scenario

Run system locally

Inject mock RSS feed

Trigger fake outage

Observe:

DB insert

Slack alert

API response

12. Code Quality Requirements

Type hints required

Modular functions

No business logic in main.py

Use dependency injection where possible

Include basic error handling

13. Deliverable

Working MVP backend that:

Runs locally

Is containerized

Is interview-demo ready

Is production-extendable
