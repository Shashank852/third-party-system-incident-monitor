THIRD PARTY INCIDENT MONITOR – UI REQUIREMENTS (MVP)
1. Objective

Build a responsive web dashboard UI for the Third-Party Incident Monitor that:

Displays status of all third-party systems

Highlights ongoing incidents

Differentiates incident vs maintenance

Shows last 24 hours of activity

Allows expandable system-level drill-down

Is clean, professional, and demo-ready

UI must look production-grade, not hackathon-style.

2. Technology Requirements

Preferred:

React (Vite or Next.js)

TailwindCSS

Axios (API calls)

Optional:

Zustand or Context API (state management)

Framer Motion (for smooth expand animations)

The UI must consume backend APIs only.
No hardcoded incident data.

3. Layout Overview
Main Layout Structure
-------------------------------------------------
| Header                                        |
-------------------------------------------------
| Filters + Metrics Bar                         |
-------------------------------------------------
| Grid of System Cards                          |
|                                               |
|                                               |
-------------------------------------------------

4. Header Section
Requirements:

Title: "Third-Party Incident Monitor"

Subtitle: "Last 24 Hours Overview"

Right side:

Refresh button

Last updated timestamp

Style:

Clean dark theme

Professional (SRE dashboard style)

5. Filters & Metrics Bar
Display:

Total Incidents (24h)

Total Maintenance (24h)

Most Unstable Vendor

Time filter dropdown:

24h (default)

7d

30d

Behavior:

Changing filter reloads API:

GET /incidents?hours=X

6. System Grid View

Display systems as cards in responsive grid.

Responsive Rules:

Desktop: 4 columns

Tablet: 2 columns

Mobile: 1 column

7. System Card Requirements

Each card must display:

System Name

Current Status Badge

Incident Count (selected time window)

Vendor Reliability Score

Last Incident Time

Status Color Rules:
Status	Color
Ongoing Incident	Red
Degraded	Yellow
Maintenance	Blue
Healthy	Green

Status calculation logic:

If any ongoing incident → Red

Else if maintenance ongoing → Blue

Else → Green

8. Card Interaction

When user clicks a system card:

Expandable Drawer / Modal Must Open

Display:

Latest ongoing issue at top (if exists)

Timeline list of incidents

Incident details:

Title

Description

Status

Published time

Link (open in new tab)

Badge showing:

Incident or Maintenance

Ongoing incidents must appear first.

Resolved incidents below.

9. Incident Timeline View

Inside expanded view:

Display chronological order:

[RED DOT] Major Outage
Time
Description
Status

[BLUE DOT] Scheduled Maintenance
Time
Description


Most recent on top.

10. Real-Time Behavior

UI must:

Auto-refresh every 60 seconds

Show loading spinner while fetching

Handle API errors gracefully

If API fails:
Show banner:
"Unable to fetch incident data."

11. Empty State

If no incidents found:

Display:
"All systems operational."

Green check icon.

12. Metrics API Integration

UI must call:

GET /metrics


Display:

Incident Count

Maintenance Count

Most Unstable Vendor

13. Vendor Score Display

On each card:

Display:

Reliability Score: 85/100


If score < 60:
Show warning icon.

14. Performance Requirements

Must load within 2 seconds

Lazy load expanded details

Avoid unnecessary API calls

Cache selected time filter

15. Accessibility Requirements

Buttons must be keyboard accessible

Use semantic HTML

Sufficient color contrast

Tooltip for color meanings

16. Dark Theme Design Guidelines

Theme:

Background: Dark gray (#0f172a or similar)

Cards: Slightly lighter

Text: Light gray/white

Accent: Cyan/Blue

Design should resemble:

Modern SRE dashboard

Clean observability tool

Avoid:

Overuse of gradients

Flashy animations

Clutter

17. Error Handling

Handle:

Backend unavailable

Empty response

Slow API

Invalid system name

Show user-friendly messages.

18. Future UI Extension Hooks (Add TODO Comments)

WebSocket support for real-time updates

Dependency graph visualization

SLA breach indicators

Vendor comparison page

Incident export to PDF

Admin settings page

Slack notification toggle

19. Acceptance Criteria

UI is complete when:

All systems displayed in grid

Cards reflect real backend data

Expandable view works

Filters update data

Metrics visible

Auto-refresh works

No console errors

Fully responsive

20. Demo Script

To demonstrate:

Open dashboard

Show green healthy systems

Trigger mock incident

Show card turns red

Expand system

Show timeline

Show metrics update

Show Slack notification (from backend)