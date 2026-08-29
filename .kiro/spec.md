# Feature Specifications

## Feature 1: Greeting & Live Clock

### User Stories
- As a user, I want to see the current time so I know what time it is
- As a user, I want to see a greeting based on the time of day so the dashboard feels personal
- As a user, I want to set my name so the greeting addresses me personally

### Acceptance Criteria
- [ ] Digital clock displays in HH:MM:SS format, updated every second
- [ ] Date displays in format: "Sabtu, 29 Agustus 2026"
- [ ] Greeting changes based on current hour (Morning/Afternoon/Evening/Night)
- [ ] User can click on name to edit it inline
- [ ] Name is saved to LocalStorage and persists across sessions
- [ ] Default name is "Sahabat" if no name has been set

---

## Feature 2: Focus Pomodoro Timer

### User Stories
- As a user, I want a countdown timer to help me focus during work sessions
- As a user, I want to choose different timer durations for flexibility
- As a user, I want audio feedback when the timer ends

### Acceptance Criteria
- [ ] Timer displays countdown in MM:SS format
- [ ] Start button begins the countdown
- [ ] Pause button pauses the countdown (preserving remaining time)
- [ ] Reset button stops and resets timer to selected duration
- [ ] Preset buttons available: 5 min, 15 min, 25 min, 50 min
- [ ] Custom duration input (in minutes) available
- [ ] Timer plays a chime sound (Web Audio API) when it reaches 00:00
- [ ] Timer duration preference saved to LocalStorage
- [ ] Visual indication of timer state (running / paused / stopped)

---

## Feature 3: To-Do List

### User Stories
- As a user, I want to add tasks to track what I need to do
- As a user, I want to mark tasks as done to track my progress
- As a user, I want to edit tasks if I made a mistake
- As a user, I want to delete tasks I no longer need
- As a user, I want to filter tasks by status to focus on what matters

### Acceptance Criteria
- [ ] Input field with Add button to create new tasks
- [ ] Pressing Enter in input field also adds the task
- [ ] Empty input is rejected (no empty tasks allowed)
- [ ] Duplicate task names are rejected with a warning message
- [ ] Each task has a checkbox to toggle completed status
- [ ] Completed tasks show strikethrough text and reduced opacity
- [ ] Each task has an Edit button that enables inline editing
- [ ] Each task has a Delete button to remove it
- [ ] Filter tabs: All, Active, Completed
- [ ] Task counter shows number of remaining active tasks
- [ ] All tasks saved to and loaded from LocalStorage
- [ ] Tasks persist across page refreshes

---

## Feature 4: Quick Links

### User Stories
- As a user, I want quick access buttons to my favorite websites
- As a user, I want to add and remove links as needed

### Acceptance Criteria
- [ ] Links displayed as clickable cards/buttons with icon and name
- [ ] "+ Add Link" button opens a modal/form
- [ ] Modal has inputs for: Website Name, Website URL
- [ ] URL validation ensures proper format
- [ ] Favicon auto-loaded from Google Favicon API
- [ ] Each link has a delete/remove button
- [ ] Links open in a new browser tab
- [ ] All links saved to and loaded from LocalStorage
- [ ] Default links provided on first visit: Google, GitHub, YouTube

---

## Feature 5: Light / Dark Mode

### User Stories
- As a user, I want to toggle between light and dark themes for comfort
- As a user, I want my theme preference to be remembered

### Acceptance Criteria
- [ ] Toggle button in header with sun/moon icon
- [ ] Light mode: bright backgrounds, dark text
- [ ] Dark mode: dark backgrounds, light text
- [ ] Smooth transition animation between themes
- [ ] Theme preference saved to LocalStorage
- [ ] On first visit, detect OS/browser color scheme preference
- [ ] All UI elements properly themed in both modes
