# Project Rules & Constraints

## Technical Constraints

### TC-1: Technology Stack
- HTML5 for semantic structure
- CSS3 for styling (Flexbox, Grid, CSS Custom Properties)
- Vanilla JavaScript ES6+ (no frameworks like React, Vue, Angular, etc.)
- No backend server required
- External CDN allowed only for: Google Fonts, Font Awesome Icons

### TC-2: Data Storage
- Use browser LocalStorage API for all persistent data
- All data stored client-side only
- Data keys: `dashboard_tasks`, `dashboard_links`, `dashboard_username`, `dashboard_theme`, `dashboard_timer_duration`

### TC-3: Browser Compatibility
- Must work in modern browsers: Chrome, Firefox, Edge, Safari
- Can be used as standalone web app or browser new tab page
- Must be fully responsive (mobile, tablet, desktop)

---

## Non-Functional Requirements

### NFR-1: Simplicity
- Clean, minimal interface with card-based layout
- Easy to understand and use without documentation
- No complex setup required — just open `index.html`
- No test setup required

### NFR-2: Performance
- Fast load time (< 1 second on modern hardware)
- Responsive UI interactions with no noticeable lag
- Efficient LocalStorage read/write operations
- Smooth CSS transitions (max 300ms)

### NFR-3: Visual Design
- User-friendly aesthetic with modern minimalist design
- Clear visual hierarchy (headings, cards, spacing)
- Readable typography using Google Fonts (Inter)
- Consistent color palette with CSS Variables
- Support for Light and Dark themes

---

## Folder Rules (STRICT)
- Only **1 CSS file** inside `css/` folder → `css/style.css`
- Only **1 JavaScript file** inside `js/` folder → `js/app.js`
- Only **1 HTML file** in root → `index.html`
- Keep code clean, readable, and well-commented
- Use descriptive variable and function names

---

## Challenges Implemented (3 of 5)
1. ✅ Light / Dark Mode Toggle
2. ✅ Custom Name in Greeting
3. ✅ Change Pomodoro Timer Duration
4. ✅ Prevent Duplicate Tasks (bonus)
5. ❌ Sort Tasks (not implemented)
