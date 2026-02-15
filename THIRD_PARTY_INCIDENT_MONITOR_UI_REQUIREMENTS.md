# 🎨 Third Party Incident Monitor – UI Requirements

## 1. Objective

Build a responsive, production-grade web dashboard for the **Third-Party Incident Monitor** that:
- **Visibility**: Displays health status of all critical systems in a single glance.
- **Signal**: Highlights ongoing incidents with clear visual indicators.
- **Categorization**: Boldly differentiates between **Incidents** and **Maintenance**.
- **Context**: Provides a system-level drill-down for detailed incident timelines.
- **Real-Time**: Features auto-refresh and dynamic time filtering (24h/7d/30d).

---

## 2. Layout & Design

### 🏗️ Layout Structure
1. **Header**: Title, dynamic subtitle, and refresh/sync controls.
2. **Global Metrics**: Summary counts for incidents/maintenance and stability leaders.
3. **Card Grid**: Responsive grid layout (4 columns desktop, 2 tablet, 1 mobile).

### 🌑 Theme Guidelines
- **Background**: Dark slate hierarchy (`#0f172a` primary).
- **Cards**: Surface elevation with slightly lighter slate and subtle borders.
- **Typography**: Clean sans-serif with high contrast for metrics.
- **Accents**: 
  - 🔴 **Red**: Critical Incidents
  - 🔵 **Blue**: Scheduled Maintenance
  - 🟢 **Green**: Healthy Systems
  - 🟡 **Yellow**: Degraded/Ongoing resolution

---

## 3. Component Details

### 📇 System Cards
- **Header**: System name and real-time status badge.
- **Body**: Time-relative incident/maintenance counts and reliability score.
- **Interaction**: Clicking "View Timeline" opens a detailed history drawer.

### 📜 Incident Timeline
- **Chronological List**: Most recent updates at the top.
- **Signal Indicators**: Color-coded dots corresponding to the update type.
- **Data Points**: Title, sanitized HTML description, status, and official link.

---

## 4. Real-Time Behavior
- **Auto-Sync**: Background refresh every **60 seconds** (metrics) and **300 seconds** (full data).
- **State Management**: Dynamic URL parameter handling for time ranges.
- **Resilience**: Graceful error banners if the API is unreachable.