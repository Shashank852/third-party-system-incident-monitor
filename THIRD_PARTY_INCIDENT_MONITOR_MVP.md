# 📋 Third Party Incident Monitor – MVP Specification

## 1. Project Overview

Build a lightweight Third-Party System Incident Monitor that:
- **Polls RSS Feeds**: Periodically checks external vendor status pages.
- **Classifies Entries**: Distinguishes between **Incidents** and **Maintenance**.
- **Historical Tracking**: Stores incident history for cross-filter analysis.
- **REST API**: Exposes metrics and incident data for dashboard consumption.
- **Alerting**: Sends real-time Slack notifications for new incidents.

---

## 2. Technology Stack

### 🖥️ Backend
- **Python 3.11+** / **FastAPI**
- **SQLAlchemy** / **PostgreSQL**
- **Feedparser** (RSS) / **APScheduler** (Polling)
- **Slack Webhook Integration**

### 🎨 Frontend
- **React 18** / **Vite**
- **Tailwind CSS** / **Lucide Icons**

### 🏗️ Deployment
- **Docker** / **Docker Compose**

---

## 3. Functional Requirements

### 3.1 RSS Polling
- Poll feeds every **2 minutes** (configurable).
- Extract: `system_name`, `title`, `description`, `published_time`, `link`.
- Deduplicate based on `title` + `published_time`.

### 3.2 Incident Classification
- **Incident Keywords**: `outage`, `down`, `degraded`, `disruption`, `unavailable`.
- **Maintenance Keywords**: `maintenance`, `scheduled`, `upgrade`, `planned`, `scheduled event`.
- **Logic**: prioritize maintenance keywords; if none, check for incident keywords.

### 3.3 Status Logic
- **Resolved Keywords**: `resolved`, `fixed`, `restored`.
- **Default**: `ongoing`.

---

## 4. REST API Endpoints

- `GET /health`: System health check.
- `GET /systems`: List of monitored vendors.
- `GET /incidents?hours=X`: Filtered incident list.
- `GET /metrics?hours=X`: Dynamic global statistics.
- `GET /vendor-score/{name}`: Simple reliability scoring.

---

## 5. Acceptance Criteria

MVP is complete when:
1. RSS feeds are polled automatically and stored in PostgreSQL.
2. API returns correctly filtered JSON data.
3. Slack alerts trigger for incidents but not for maintenance.
4. The dashboard is fully functional with dynamic time ranges.
