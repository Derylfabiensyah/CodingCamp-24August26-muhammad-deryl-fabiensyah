/* ═══════════════════════════════════════════════════════════════
   LIFE DASHBOARD & FOCUS HUB — app.js
   Vanilla JavaScript — All logic: Clock, Greeting, Timer,
   To-Do List, Quick Links, Theme, LocalStorage
   ═══════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// 1. CONSTANTS & LOCALSTORAGE KEYS
// ─────────────────────────────────────────────

const STORAGE_KEYS = {
  TASKS: 'dashboard_tasks',
  LINKS: 'dashboard_links',
  USERNAME: 'dashboard_username',
  THEME: 'dashboard_theme',
  TIMER_DURATION: 'dashboard_timer_duration',
};

/** Default quick links shown on first visit */
const DEFAULT_LINKS = [
  { name: 'Google', url: 'https://google.com' },
  { name: 'GitHub', url: 'https://github.com' },
  { name: 'YouTube', url: 'https://youtube.com' },
];

/** Default timer duration in minutes */
const DEFAULT_TIMER_MINUTES = 25;

/** SVG circle circumference for the timer ring (2 * PI * 90) */
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 90; // ≈ 565.48


// ─────────────────────────────────────────────
// 2. LOCALSTORAGE HELPERS
// ─────────────────────────────────────────────

/**
 * Reads a JSON value from localStorage.
 * Returns fallback if key doesn't exist or parsing fails.
 */
function storageGet(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Writes a JSON value to localStorage.
 */
function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('LocalStorage write failed:', err);
  }
}


// ─────────────────────────────────────────────
// 3. THEME MANAGER (Light / Dark Mode)
// ─────────────────────────────────────────────

const ThemeManager = (() => {
  const toggleBtn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');

  /** Apply theme to DOM and update icon */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    icon.className = theme === 'dark'
      ? 'fa-solid fa-sun'   // show sun icon when in dark mode (click to go light)
      : 'fa-solid fa-moon'; // show moon icon when in light mode (click to go dark)
    storageSet(STORAGE_KEYS.THEME, theme);
  }

  /** Detect preferred theme: saved > OS preference > light */
  function detectTheme() {
    const saved = storageGet(STORAGE_KEYS.THEME);
    if (saved) return saved;
    // Check OS-level preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  /** Toggle between light and dark */
  function toggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  /** Initialize theme on page load */
  function init() {
    applyTheme(detectTheme());
    toggleBtn.addEventListener('click', toggle);
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 4. CLOCK & GREETING (with Custom Name)
// ─────────────────────────────────────────────

const ClockGreeting = (() => {
  const timeEl = document.getElementById('current-time');
  const dateEl = document.getElementById('current-date');
  const greetingEl = document.getElementById('greeting-text');
  const nameEl = document.getElementById('greeting-name');
  const editNameBtn = document.getElementById('edit-name-btn');
  const nameModalOverlay = document.getElementById('name-modal-overlay');
  const nameInput = document.getElementById('name-input');
  const nameSaveBtn = document.getElementById('name-save-btn');
  const nameCancelBtn = document.getElementById('name-cancel-btn');

  const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const MONTHS = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  /** Returns greeting string based on current hour */
  function getGreeting(hour) {
    if (hour >= 5 && hour < 12) return 'Good Morning,';
    if (hour >= 12 && hour < 15) return 'Good Afternoon,';
    if (hour >= 15 && hour < 19) return 'Good Evening,';
    return 'Good Night,';
  }

  /** Pad a number to 2 digits */
  function pad(n) {
    return String(n).padStart(2, '0');
  }

  /** Update the clock, date, and greeting every second */
  function tick() {
    const now = new Date();
    timeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    dateEl.textContent = `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
    greetingEl.textContent = getGreeting(now.getHours());
  }

  /** Load the saved username */
  function loadName() {
    const name = storageGet(STORAGE_KEYS.USERNAME, 'Sahabat');
    nameEl.textContent = name;
  }

  /** Open the name-edit modal */
  function openNameModal() {
    nameInput.value = storageGet(STORAGE_KEYS.USERNAME, '');
    nameModalOverlay.classList.add('active');
    setTimeout(() => nameInput.focus(), 200);
  }

  /** Close the name-edit modal */
  function closeNameModal() {
    nameModalOverlay.classList.remove('active');
  }

  /** Save the edited name */
  function saveName() {
    const val = nameInput.value.trim();
    const name = val || 'Sahabat';
    storageSet(STORAGE_KEYS.USERNAME, name);
    nameEl.textContent = name;
    closeNameModal();
    showToast(`Hello, ${name}! 👋`);
  }

  function init() {
    loadName();
    tick();
    setInterval(tick, 1000);

    // Open modal when clicking name or edit button
    nameEl.addEventListener('click', openNameModal);
    editNameBtn.addEventListener('click', openNameModal);

    // Modal actions
    nameSaveBtn.addEventListener('click', saveName);
    nameCancelBtn.addEventListener('click', closeNameModal);
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveName();
      if (e.key === 'Escape') closeNameModal();
    });

    // Close modal when clicking overlay background
    nameModalOverlay.addEventListener('click', (e) => {
      if (e.target === nameModalOverlay) closeNameModal();
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 5. POMODORO FOCUS TIMER
// ─────────────────────────────────────────────

const FocusTimer = (() => {
  const countdownEl = document.getElementById('timer-countdown');
  const statusEl = document.getElementById('timer-status');
  const progressEl = document.getElementById('timer-ring-progress');
  const startBtn = document.getElementById('timer-start-btn');
  const pauseBtn = document.getElementById('timer-pause-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const customInput = document.getElementById('custom-minutes');
  const customSetBtn = document.getElementById('custom-set-btn');

  let totalSeconds = 0;     // Total seconds for the selected duration
  let remainingSeconds = 0; // Remaining seconds in the countdown
  let intervalId = null;     // setInterval reference
  let isRunning = false;
  let isPaused = false;

  /** Format seconds to MM:SS */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /** Update the SVG ring progress indicator */
  function updateRing() {
    const fraction = totalSeconds > 0 ? remainingSeconds / totalSeconds : 1;
    const offset = CIRCLE_CIRCUMFERENCE * (1 - fraction);
    progressEl.style.strokeDasharray = CIRCLE_CIRCUMFERENCE;
    progressEl.style.strokeDashoffset = offset;
  }

  /** Update the timer status badge */
  function updateStatus(label, className) {
    statusEl.textContent = label;
    statusEl.className = 'timer-status ' + (className || '');
  }

  /** Set timer duration (minutes) and reset state */
  function setDuration(minutes) {
    // Stop any running timer first
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    isPaused = false;

    totalSeconds = minutes * 60;
    remainingSeconds = totalSeconds;
    storageSet(STORAGE_KEYS.TIMER_DURATION, minutes);

    countdownEl.textContent = formatTime(remainingSeconds);
    updateRing();
    updateStatus('Ready', '');

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    startBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start';
  }

  /** Start (or resume) the timer */
  function start() {
    if (isRunning) return;
    if (remainingSeconds <= 0) {
      // If timer hit zero, reset before starting again
      setDuration(totalSeconds / 60);
    }

    isRunning = true;
    isPaused = false;
    updateStatus('Focusing...', 'running');
    startBtn.disabled = true;
    pauseBtn.disabled = false;

    intervalId = setInterval(() => {
      remainingSeconds--;
      countdownEl.textContent = formatTime(remainingSeconds);
      updateRing();

      if (remainingSeconds <= 0) {
        clearInterval(intervalId);
        intervalId = null;
        isRunning = false;
        updateStatus('Done! 🎉', '');
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        startBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start';
        playChime();
        showToast('⏰ Time is up! Great focus session!');
      }
    }, 1000);
  }

  /** Pause the timer */
  function pause() {
    if (!isRunning) return;
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    isPaused = true;
    updateStatus('Paused', 'paused');
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    startBtn.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
  }

  /** Reset the timer back to its selected duration */
  function reset() {
    const savedMinutes = storageGet(STORAGE_KEYS.TIMER_DURATION, DEFAULT_TIMER_MINUTES);
    setDuration(savedMinutes);
  }

  /** Highlight the matching preset button */
  function highlightPreset(minutes) {
    presetBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.minutes) === minutes);
    });
  }

  /** Play a short chime using Web Audio API (no external files) */
  function playChime() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      // Play 3 short beeps as a chime
      [0, 0.2, 0.4].forEach((delay) => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(880, audioCtx.currentTime + delay);  // A5 note
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime + delay);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + 0.15);

        oscillator.start(audioCtx.currentTime + delay);
        oscillator.stop(audioCtx.currentTime + delay + 0.15);
      });
    } catch {
      // Web Audio not supported; fail silently
    }
  }

  function init() {
    const savedMinutes = storageGet(STORAGE_KEYS.TIMER_DURATION, DEFAULT_TIMER_MINUTES);
    setDuration(savedMinutes);
    highlightPreset(savedMinutes);

    startBtn.addEventListener('click', start);
    pauseBtn.addEventListener('click', pause);
    resetBtn.addEventListener('click', reset);

    // Preset buttons
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const minutes = Number(btn.dataset.minutes);
        setDuration(minutes);
        highlightPreset(minutes);
        customInput.value = '';
      });
    });

    // Custom duration
    customSetBtn.addEventListener('click', () => {
      const val = parseInt(customInput.value, 10);
      if (val > 0 && val <= 120) {
        setDuration(val);
        highlightPreset(-1); // Deselect all presets
        showToast(`Timer set to ${val} minutes`);
      } else {
        showToast('Please enter 1–120 minutes');
      }
    });

    customInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') customSetBtn.click();
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 6. TO-DO LIST (CRUD, Filter, Prevent Duplicates)
// ─────────────────────────────────────────────

const TodoList = (() => {
  const inputEl = document.getElementById('todo-input');
  const addBtn = document.getElementById('todo-add-btn');
  const listEl = document.getElementById('todo-list');
  const warningEl = document.getElementById('todo-warning');
  const emptyEl = document.getElementById('todo-empty');
  const counterEl = document.getElementById('task-counter');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let tasks = [];           // Array of { id, text, completed }
  let currentFilter = 'all'; // 'all' | 'active' | 'completed'

  /** Generate a simple unique ID */
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }

  /** Save tasks to localStorage */
  function saveTasks() {
    storageSet(STORAGE_KEYS.TASKS, tasks);
  }

  /** Load tasks from localStorage */
  function loadTasks() {
    tasks = storageGet(STORAGE_KEYS.TASKS, []);
  }

  /** Count remaining (non-completed) tasks */
  function getActiveCount() {
    return tasks.filter((t) => !t.completed).length;
  }

  /** Update the counter text */
  function updateCounter() {
    const count = getActiveCount();
    counterEl.textContent = count === 1 ? '1 task left' : `${count} tasks left`;
  }

  /** Flash the duplicate warning briefly */
  function flashWarning() {
    warningEl.classList.add('visible');
    setTimeout(() => warningEl.classList.remove('visible'), 2500);
  }

  /** Check if a task with the same text already exists (case-insensitive) */
  function isDuplicate(text) {
    return tasks.some((t) => t.text.toLowerCase() === text.toLowerCase());
  }

  /** Get filtered tasks based on current filter */
  function getFilteredTasks() {
    if (currentFilter === 'active') return tasks.filter((t) => !t.completed);
    if (currentFilter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }

  /** Render the task list into the DOM */
  function render() {
    const filtered = getFilteredTasks();
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      emptyEl.classList.add('visible');
    } else {
      emptyEl.classList.remove('visible');
      filtered.forEach((task) => {
        const li = createTaskElement(task);
        listEl.appendChild(li);
      });
    }

    updateCounter();
  }

  /** Create a single task <li> element */
  function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `todo-item${task.completed ? ' completed' : ''}`;
    li.dataset.id = task.id;

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    // Text
    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = task.text;

    // Action buttons container
    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'todo-action-btn edit-btn';
    editBtn.title = 'Edit task';
    editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    editBtn.addEventListener('click', () => startEdit(task.id, li));

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'todo-action-btn delete-btn';
    deleteBtn.title = 'Delete task';
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);

    return li;
  }

  /** Add a new task */
  function addTask() {
    const text = inputEl.value.trim();
    if (!text) return;

    // Prevent duplicates
    if (isDuplicate(text)) {
      flashWarning();
      inputEl.focus();
      return;
    }

    tasks.push({ id: generateId(), text, completed: false });
    saveTasks();
    render();
    inputEl.value = '';
    inputEl.focus();
  }

  /** Toggle task completed status */
  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      render();
    }
  }

  /** Delete a task */
  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    render();
  }

  /** Start inline editing a task */
  function startEdit(id, li) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const textSpan = li.querySelector('.todo-text');
    const actionsDiv = li.querySelector('.todo-actions');

    // Replace text span with input
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'todo-edit-input';
    editInput.value = task.text;
    editInput.maxLength = 100;
    textSpan.replaceWith(editInput);
    editInput.focus();
    editInput.select();

    // Replace action buttons with save/cancel
    actionsDiv.innerHTML = '';

    const saveBtn = document.createElement('button');
    saveBtn.className = 'todo-action-btn save-btn';
    saveBtn.title = 'Save';
    saveBtn.innerHTML = '<i class="fa-solid fa-check"></i>';

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'todo-action-btn delete-btn';
    cancelBtn.title = 'Cancel';
    cancelBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    actionsDiv.appendChild(saveBtn);
    actionsDiv.appendChild(cancelBtn);

    /** Confirm the edit */
    function confirmEdit() {
      const newText = editInput.value.trim();
      if (!newText) {
        showToast('Task cannot be empty');
        return;
      }
      // Check duplicate (ignore self)
      if (newText.toLowerCase() !== task.text.toLowerCase() && isDuplicate(newText)) {
        flashWarning();
        editInput.focus();
        return;
      }
      task.text = newText;
      saveTasks();
      render();
    }

    /** Cancel the edit */
    function cancelEdit() {
      render();
    }

    saveBtn.addEventListener('click', confirmEdit);
    cancelBtn.addEventListener('click', cancelEdit);
    editInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmEdit();
      if (e.key === 'Escape') cancelEdit();
    });
  }

  /** Set the active filter */
  function setFilter(filter) {
    currentFilter = filter;
    filterBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    render();
  }

  function init() {
    loadTasks();
    render();

    addBtn.addEventListener('click', addTask);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addTask();
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => setFilter(btn.dataset.filter));
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 7. QUICK LINKS
// ─────────────────────────────────────────────

const QuickLinks = (() => {
  const gridEl = document.getElementById('links-grid');
  const addBtn = document.getElementById('add-link-btn');
  const modalOverlay = document.getElementById('link-modal-overlay');
  const modalCloseBtn = document.getElementById('link-modal-close');
  const nameInput = document.getElementById('link-name-input');
  const urlInput = document.getElementById('link-url-input');
  const saveBtn = document.getElementById('link-save-btn');
  const cancelBtn = document.getElementById('link-cancel-btn');

  let links = [];

  /** Get favicon URL using Google's service */
  function getFavicon(url) {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch {
      return 'https://www.google.com/s2/favicons?domain=example.com&sz=64';
    }
  }

  /** Save links to localStorage */
  function saveLinks() {
    storageSet(STORAGE_KEYS.LINKS, links);
  }

  /** Load links from localStorage (or defaults) */
  function loadLinks() {
    links = storageGet(STORAGE_KEYS.LINKS, null);
    if (links === null) {
      links = [...DEFAULT_LINKS];
      saveLinks();
    }
  }

  /** Render links into the grid */
  function render() {
    gridEl.innerHTML = '';
    links.forEach((link, index) => {
      const item = document.createElement('div');
      item.className = 'link-item';
      item.title = link.url;
      item.addEventListener('click', (e) => {
        // Don't navigate if the delete button was clicked
        if (e.target.closest('.link-delete')) return;
        window.open(link.url, '_blank', 'noopener,noreferrer');
      });

      const img = document.createElement('img');
      img.src = getFavicon(link.url);
      img.alt = link.name;
      img.loading = 'lazy';

      const span = document.createElement('span');
      span.textContent = link.name;

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'link-delete';
      deleteBtn.title = 'Remove link';
      deleteBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        links.splice(index, 1);
        saveLinks();
        render();
        showToast('Link removed');
      });

      item.appendChild(deleteBtn);
      item.appendChild(img);
      item.appendChild(span);
      gridEl.appendChild(item);
    });
  }

  /** Ensure URL starts with http(s):// */
  function normalizeUrl(url) {
    url = url.trim();
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    return url;
  }

  /** Open the "Add Link" modal */
  function openModal() {
    nameInput.value = '';
    urlInput.value = '';
    modalOverlay.classList.add('active');
    setTimeout(() => nameInput.focus(), 200);
  }

  /** Close the modal */
  function closeModal() {
    modalOverlay.classList.remove('active');
  }

  /** Save a new link from modal inputs */
  function saveNewLink() {
    const name = nameInput.value.trim();
    const url = normalizeUrl(urlInput.value);

    if (!name) {
      showToast('Please enter a website name');
      nameInput.focus();
      return;
    }
    if (!url || url === 'https://') {
      showToast('Please enter a valid URL');
      urlInput.focus();
      return;
    }

    links.push({ name, url });
    saveLinks();
    render();
    closeModal();
    showToast(`"${name}" link added!`);
  }

  function init() {
    loadLinks();
    render();

    addBtn.addEventListener('click', openModal);
    modalCloseBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    saveBtn.addEventListener('click', saveNewLink);

    // Close modal on overlay click
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    // Enter key in URL field saves the link
    urlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveNewLink();
      if (e.key === 'Escape') closeModal();
    });

    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 8. TOAST NOTIFICATION UTILITY
// ─────────────────────────────────────────────

let toastTimeout = null;

/**
 * Display a short toast message at the bottom of the screen.
 * @param {string} message - Text to show
 * @param {number} duration - Milliseconds to display (default 2500)
 */
function showToast(message, duration = 2500) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');

  clearTimeout(toastTimeout);
  msgEl.textContent = message;
  toast.classList.add('visible');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('visible');
  }, duration);
}


// ─────────────────────────────────────────────
// 9. INITIALIZATION
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  ClockGreeting.init();
  FocusTimer.init();
  TodoList.init();
  QuickLinks.init();
});
