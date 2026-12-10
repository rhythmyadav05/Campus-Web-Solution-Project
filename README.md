# CampusHub — IIIT Lucknow Student Utility Portal

An all-in-one, responsive student life and productivity web portal built for IIIT Lucknow (Semester 1 WDA Project). CampusHub brings together daily campus utilities, academic trackers, and community portals into a single offline-capable web application powered by pure HTML5, CSS3, and Vanilla JavaScript.

## Key Features

### Authentication & Personalization
- Sign In & Student Registration: Create a student profile with name, enrollment/roll number, branch (`CSB`, `CSE`, `IT`, `CSAI`), and            institute email.
- Quick Demo Login: One-click auto-fill for demo evaluation.
- Light / Dark Theme Switcher: Seamless toggle between the default Sage & Umber light palette and dark mode using CSS custom properties.
- Persistent Browser Storage: All user accounts, sessions, and module updates sync automatically via `localStorage`, with a one-click **Reset     Demo Data button in the sidebar.

### Integrated Campus Modules

1. Dashboard Overview
2. College Event Portal & Hub
3. Student Resource Sharing (PYQ Vault)
4. Smart Mess & Canteen
5. Timetable & Bunk Manager
6. Hostel Expense Tracker
7. Assignment & Task Kanban Board
8. Campus Tour & Interactive Map + Club Recruitment

## Tech Stack

- HTML5: Semantic structure, accessible forms, and inline SVG campus map.
- CSS3: Custom CSS variables, Flexbox, CSS Grid, keyframe transitions, and responsive media queries (zero external CSS frameworks).
- Vanilla JavaScript (ES6+): Modular DOM manipulation, event handling, state management, and `localStorage` persistence (zero external            libraries or CDNs).

## Project Structure

```text
campushub/
├── index.html      # Main markup for auth screen, sidebar shell, and all 8 modules
├── style.css       # Theme variables, responsive grid layouts, cards, and dark mode
├── script.js       # Authentication, state management, calculations, and DOM rendering
└── README.md       # Project documentation
