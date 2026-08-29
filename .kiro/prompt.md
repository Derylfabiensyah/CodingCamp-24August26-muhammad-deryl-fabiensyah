# Project Prompt: To-Do List Life Dashboard

## Overview
Build a **To-Do List Life Dashboard** — a simple, modern web dashboard that helps users organize their day. It displays the current time, a to-do list, a focus timer (Pomodoro), and quick links to favorite websites.

## Technology
- Pure HTML5, CSS3, Vanilla JavaScript (ES6+)
- No frameworks, no backend
- Data persistence via browser LocalStorage

## Required Features (MVP)

### 1. Greeting Section
- Show current time (digital clock, updated every second)
- Show current date (day, date, month, year)
- Show a greeting based on the time of day:
  - 05:00–11:59 → "Good Morning"
  - 12:00–14:59 → "Good Afternoon"
  - 15:00–18:59 → "Good Evening"
  - 19:00–04:59 → "Good Night"

### 2. Focus Timer (Pomodoro)
- Default 25-minute countdown timer
- Start, Pause, and Reset buttons
- Visual countdown display (MM:SS format)
- Audio notification when timer completes

### 3. To-Do List
- Add new tasks via input field
- Edit existing tasks inline
- Mark tasks as completed (checkbox with strikethrough)
- Delete individual tasks
- Filter tabs: All / Active / Completed
- Task counter showing remaining active tasks
- All tasks saved to LocalStorage

### 4. Quick Links
- Display grid of favorite website links
- Add new links (name + URL) via modal form
- Auto-fetch favicon from Google Favicon API
- Delete individual links
- Open links in new tab
- All links saved to LocalStorage

## Challenges Chosen (3 of 5)
1. **Light / Dark Mode** — Toggle theme with sun/moon icon, detect OS preference, save to LocalStorage
2. **Custom Name in Greeting** — Editable name displayed in greeting, saved to LocalStorage
3. **Change Pomodoro Time** — Preset buttons (5/15/25/50 min) + custom input for timer duration
4. **Prevent Duplicate Tasks** — Validate and reject duplicate task names with warning message (BONUS)

## Folder Structure
```
project-root/
├── .kiro/
│   ├── rules.md
│   ├── prompt.md
│   └── spec.md
├── css/
│   └── style.css
├── js/
│   └── app.js
├── index.html
└── README.md
```

## Deployment
- Use GitHub Desktop to commit and push code
- Publish via GitHub Pages (Settings → Pages → Branch: main → Save)
