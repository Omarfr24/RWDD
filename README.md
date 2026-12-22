# Northwind Studio Dashboard (Frontend Demo)

A polished, responsive web dashboard demonstration built with **HTML, CSS, vanilla JavaScript, and Bootstrap 5**. It showcases a realistic business-management interface for a fictional creative studio, using sample data only.

## Overview

This project is a frontend-only portfolio demo. It demonstrates:

- A professional admin/dashboard layout
- Responsive sidebar navigation (off-canvas on mobile)
- KPI summary cards
- A searchable, filterable project table with actions
- An "Add customer" form with client-side validation
- Dynamic in-memory updates (new customers, status changes, removals)
- Activity and project progress panels
- Clear demo/placeholder states for secondary navigation pages

**Fictional business context:** Northwind Studio, a small creative studio managing clients and projects.

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom styling + CSS variables)
- Vanilla JavaScript (no frameworks)
- [Bootstrap 5.3.3](https://getbootstrap.com/) (CDN)
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) (CDN)
- [Manrope](https://fonts.google.com/specimen/Manrope) (Google Fonts)

No build tools or package installation required.

## Project Structure

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── AGENTS.md
├── Project_Execution_Plan.md
└── README.md
```

## How to Run / Open

### Option 1: Open directly (simplest)
1. Download or clone the project files.
2. Open `index.html` in a modern web browser (Chrome, Edge, Firefox, or Safari).

> Note: An internet connection is required to load Bootstrap, Bootstrap Icons, and the Google Font from their CDNs.

### Option 2: Serve locally (recommended)
Serving locally avoids any browser restrictions on local files and better reflects real usage.

Using Python (if installed):
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

Using Node.js (if installed):
```bash
npx serve .
```
Then open the URL shown in the terminal.

## Included Interactions

- **Sidebar navigation:** Switch between Dashboard, Customers, Projects, Reports, and Settings views. Active state updates and the page title/description changes.
- **Mobile menu:** On smaller screens, the sidebar becomes an off-canvas menu with open/close toggle, overlay click-to-close, and Escape-to-close support.
- **Project search:** The top search bar filters the projects table by project name, client, category, or status (with debounce).
- **Status filter:** Dropdown filters the project table by status.
- **Clear filters:** Resets search and status filter and restores the full table.
- **Project actions:**
  - **View** opens a details modal with project information.
  - **Advance status** moves a project forward (Planning → In Progress → Review → Completed) and updates KPIs/progress.
  - **Remove** deletes the project from the current demo list (in-memory only).
- **Add customer form:** Validates required fields (name, email format, company) with inline errors and a success state. Valid submissions add the customer to the "Recent customers" table and update the client KPI.
- **Notifications button:** Shows a sample notification toast.
- **Toast feedback:** Actions provide visible confirmation messages.

## Scope & Limitations

This is a **frontend demonstration only**:

- **No backend / no database:** All data is hardcoded sample data in `assets/js/app.js`.
- **No persistence:** Any changes (added customers, status updates, deletions) exist only in memory and **reset on page refresh**.
- **No authentication:** The profile/avatar is a static placeholder. There are no real user accounts or permissions.
- **No real API integrations:** No external data is fetched or submitted.
- **No real business data:** All names, companies, metrics, and figures are fictional.
- **Secondary pages are previews:** Customers, Projects, Reports, and Settings navigation items demonstrate navigation behavior; the full dashboard functionality is showcased on the main Dashboard view.

## Browser Support

Designed for modern browsers:
- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)

## Notes for Customization

- Colors, spacing, and typography are defined as CSS variables at the top of `assets/css/style.css`.
- Sample data (projects, customers, activity items) is defined near the top of `assets/js/app.js`.
- To connect real data in a future phase, replace the in-memory arrays and wire the render functions to API responses (out of scope for this demo).
