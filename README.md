# 🏥 Third-Party Incident Monitor

A high-performance, consolidated status dashboard for SRE and DevOps teams to track the health of critical third-party infrastructure providers in real-time.

## 🚀 Overview

The **Third-Party Incident Monitor** is a production-hardened status aggregator that polls official status feeds (RSS/Atom) from major vendors. It presents high-signal data in a unified dashboard, featuring dynamic time filtering and intelligent maintenance classification.

### ✨ Key Features
- **Real-Time Polling**: Automatic updates every 5 minutes from official vendor feeds.
- **Dynamic Time Filtering**: Toggle between **24h, 7d, and 30d** views to analyze incident history.
- **Maintenance Classification**: Automatically identifies and prioritizes scheduled events, separating them from active incidents.
- **Security Hardened**: Built-in XSS protection (**DOMPurify**) and standard security headers.
- **Global Metrics**: Instant visibility into total incidents, ongoing maintenance, and the most unstable vendors.

### 🌐 Monitored Systems
- **AWS** (Global Services)
- **Azure** (Official Regional Status)
- **Cloudflare** (Performance & Reliability)
- **Supabase** (Database & Auth Services)
- **PagerDuty** (Incident Automation)

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, DOMPurify, Lucide Icons.
- **Backend**: Python 3.11, FastAPI, SQLAlchemy, APScheduler, Feedparser.
- **Database**: PostgreSQL 15.
- **Containerization**: Docker & Docker Compose.

---

## 🏁 Getting Started

### 📋 Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### ⚙️ Installation & Setup

1. **Clone the repository** and navigate to the project directory:
   ```bash
   cd third-party-system-incident-monitor
   ```

2. **Run the application** using Docker Compose:
   ```bash
   docker-compose up -d --build
   ```

3. **Access the Dashboard**:
   - **UI**: [http://localhost:3000](http://localhost:3000)
   - **API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🔧 Configuration

- **Feeds**: Update `backend/config.py` to add or modify monitored vendors.
- **Interval**: Adjust `POLL_INTERVAL_SECONDS` in `.env` or `docker-compose.yml` to change polling frequency.

---

## 📄 License
MIT License.
