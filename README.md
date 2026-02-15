# Third-Party System Incident Monitor

A modern, consolidated status dashboard for SRE and DevOps teams to track the health of critical third-party infrastructure providers in one place.

## 🚀 Overview

The **Third-Party Incident Monitor** is a full-stack application that polls official status feeds (RSS/Atom) from major vendors and presents them in a unified, high-signal dashboard. It eliminates the need to check multiple vendor status pages as a result of proactively monitoring for service disruptions.

### Monitored Systems
- **AWS** (Global Services)
- **Azure** (Official Regional Status)
- **Cloudflare** (Performance & Reliability)
- **Supabase** (Database & Auth Services)
- **PagerDuty** (Incident Automation)

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons.
- **Backend**: Python 3.9, FastAPI, SQLAlchemy, APScheduler, Feedparser.
- **Database**: PostgreSQL 15.
- **Containerization**: Docker & Docker Compose.

## 🏁 Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd third-party-system-incident-monitor
   ```

2. **Run the application** using Docker Compose:
   ```bash
   docker-compose up -d --build
   ```

3. **Access the Dashboard**:
   Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.

4. **Access API Documentation**:
   Interactive API docs are available at **[http://localhost:8000/docs](http://localhost:8000/docs)**.

## 🏗️ Project Structure

```text
third-party-system-incident-monitor/
├── backend/            # FastAPI Backend & RSS Engine
│   ├── api/            # REST Endpoints
│   ├── config.py       # Vendor Feed Configurations
│   ├── rss_poller.py   # Background Polling Logic
│   └── ...
├── frontend/           # React Dashboard
│   ├── src/            # Components & Logic
│   └── ...
├── docker-compose.yml  # Multi-container Orchestration
└── README.md           # Project Documentation
```

## ⚙️ Configuration

You can customize the monitored vendors by modifying `backend/config.py`. Add or update RSS feed URLs in the `RSS_FEEDS` list to onboard new services.

## 📄 License
MIT License - see LICENSE for details.
