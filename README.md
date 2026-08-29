# 🌟 Life Dashboard & Focus Hub

A clean, modern, and aesthetic personal productivity dashboard designed to help you organize your daily tasks, maintain focus with a Pomodoro timer, keep track of favorite web links, and manage your day with ease.

Built for the **Coding Camp Project** using Vanilla Web Technologies (HTML5, CSS3, ES6+ JavaScript) without external JS frameworks or backend servers.

---

## 📸 Features & Overview

### 1. ⏰ Live Clock & Dynamic Greeting
- **Realtime Digital Clock:** Live updates every second (HH:MM:SS format).
- **Date Display:** Displays localized day, date, month, and year.
- **Dynamic Time-based Greeting:** Greets you with *Good Morning*, *Good Afternoon*, *Good Evening*, or *Good Night* according to the system time.
- **Custom Name (Challenge 1):** Click your name or the edit icon to customize your display name. Automatically saved to `localStorage`.

### 2. 🍅 Pomodoro Focus Timer
- **Circular Progress Ring:** Visual countdown display and percentage ring.
- **Full Control:** Start, Pause/Resume, and Reset controls.
- **Flexible Presets (Challenge 2):** Quick buttons for **5m**, **15m**, **25m**, and **50m**.
- **Custom Duration Input:** Set any custom duration from 1 to 120 minutes.
- **Audio Chime Notification:** Gentle synthesizer chime powered by the Web Audio API when the timer reaches 00:00.

### 3. 📝 Smart To-Do List
- **Task Management (CRUD):** Add, inline edit, toggle completed, and delete tasks.
- **Filter Tabs:** Easily switch between **All**, **Active**, and **Completed** views.
- **Active Task Counter:** Displays the remaining unfinished tasks in real time.
- **Duplicate Prevention (Bonus Challenge):** Prevents adding tasks with duplicate names and displays an alert warning.
- **Persistent Storage:** Synchronized automatically to browser `localStorage`.

### 4. 🔗 Quick Links Hub
- **Custom Bookmarks:** Add favorite websites with custom titles and URLs.
- **Auto-Favicon Fetching:** Automatically displays high-resolution website icons via Google Favicon API.
- **One-Click Launch:** Opens external links safely in a new browser tab (`target="_blank"`).
- **Delete Management:** Easily remove links with a hover-and-click delete button.

### 5. 🌓 Light / Dark Mode (Challenge 3)
- **Theme Switcher:** Toggle between sleek Dark Mode and clean Light Mode.
- **System Preference Detection:** Automatically detects OS color scheme (`prefers-color-scheme`) on initial launch.
- **Persistence:** Remembers your chosen theme via `localStorage`.

---

## 🛠️ Technology Stack & Constraints

- **Structure:** HTML5 (Semantic elements)
- **Styling:** CSS3 (CSS Variables, Flexbox, CSS Grid, Glassmorphism, Responsive)
- **Logic:** Vanilla JavaScript (ES6+ Modular Pattern, Web Audio API, LocalStorage API)
- **Icons & Fonts:** Font Awesome 6.5.1 CDN & Google Fonts (*Inter*)
- **Storage:** Browser `localStorage` (100% client-side, zero backend required)

---

## 📂 Project Structure

```
CodingCamp-24August26-muhammad-deryl-fabiensyah/
│
├── .kiro/                        # Kiro IDE Project Specifications & Rules
│   ├── prompt.md                 # Project assignment brief and prompt
│   ├── rules.md                  # Technical constraints & non-functional requirements
│   └── spec.md                   # Detailed feature acceptance criteria
│
├── css/
│   └── style.css                 # Single stylesheet (Themes, layout, components)
│
├── js/
│   └── app.js                    # Single JavaScript file (Modular logic & state)
│
├── index.html                    # Main dashboard application page
└── README.md                     # Documentation & setup guide
```

---

## 🚀 How to Run Locally

1. **Clone or Download the Repository:**
   ```bash
   git clone https://github.com/Derylfabiensyah/CodingCamp-24August26-muhammad-deryl-fabiensyah.git
   ```
2. **Open the Project:**
   - Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, Safari).
   - Or open using VS Code / Kiro IDE with the *Live Server* extension.

---

## 🌐 Deployment to GitHub Pages

This project is 100% static and ready to be hosted on **GitHub Pages**:
1. Open repository on GitHub.
2. Go to **Settings** > **Pages** (in the left sidebar).
3. Under **Branch**, select `main` and `/ (root)` folder.
4. Click **Save**. The live URL will be ready in 1–2 minutes!

---

## 👤 Author

**Muhammad Deryl Fabiensyah**  
Coding Camp 2026
