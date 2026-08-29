/* ═══════════════════════════════════════════════════════════════
   LIFE DASHBOARD & FOCUS HUB — app.js
   Vanilla JavaScript — Modular Architecture
   LocalStorage persistence, Live Clock, Pomodoro Timer,
   Tasks CRUD with Duplicate Prevention, Inline Quick Links, Theme
   ═══════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// 1. CONSTANTS & STORAGE KEYS
// ─────────────────────────────────────────────

const STORAGE_KEYS = {
  TASKS: 'dashboard_tasks',
  LINKS: 'dashboard_links',
  USERNAME: 'dashboard_username',
  THEME: 'dashboard_theme',
  TIMER_DURATION: 'dashboard_timer_duration',
};

/** Default links matching expected output screenshot */
const DEFAULT_LINKS = [
  { name: 'Google', url: 'https://google.com' },
  { name: 'Gmail', url: 'https://mail.google.com' },
  { name: 'Calendar', url: 'https://calendar.google.com' },
];

/** Default tasks on first visit */
const DEFAULT_TASKS = [
  { id: '1', text: 'belanja', completed: false },
  { id: '2', text: 'belajar', completed: false },
];

const DEFAULT_TIMER_MINUTES = 25;


// ─────────────────────────────────────────────
// 2. STORAGE HELPERS
// ─────────────────────────────────────────────

function storageGet(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('LocalStorage write error:', err);
  }
}


// ─────────────────────────────────────────────
// 3. THEME MANAGER (Light / Dark Mode)
// ─────────────────────────────────────────────

const ThemeManager = (() => {
  const toggleBtn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    storageSet(STORAGE_KEYS.THEME, theme);
  }

  function detectTheme() {
    const saved = storageGet(STORAGE_KEYS.THEME);
    if (saved) return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function toggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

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

  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  function getGreeting(hour) {
    if (hour >= 5 && hour < 12) return 'Good Morning';
    if (hour >= 12 && hour < 15) return 'Good Afternoon';
    if (hour >= 15 && hour < 19) return 'Good Evening';
    return 'Good Night';
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    const now = new Date();
    timeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    dateEl.textContent = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    greetingEl.textContent = getGreeting(now.getHours());
  }

  function loadName() {
    const name = storageGet(STORAGE_KEYS.USERNAME, 'Sahabat');
    nameEl.textContent = name;
  }

  function openNameModal() {
    nameInput.value = storageGet(STORAGE_KEYS.USERNAME, '');
    nameModalOverlay.classList.add('active');
    setTimeout(() => nameInput.focus(), 150);
  }

  function closeNameModal() {
    nameModalOverlay.classList.remove('active');
  }

  function saveName() {
    const val = nameInput.value.trim();
    const name = val || 'Sahabat';
    storageSet(STORAGE_KEYS.USERNAME, name);
    nameEl.textContent = name;
    closeNameModal();
    showToast(`Name updated to "${name}"`);
  }

  function init() {
    loadName();
    tick();
    setInterval(tick, 1000);

    nameEl.addEventListener('click', openNameModal);
    editNameBtn.addEventListener('click', openNameModal);
    nameSaveBtn.addEventListener('click', saveName);
    nameCancelBtn.addEventListener('click', closeNameModal);

    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveName();
      if (e.key === 'Escape') closeNameModal();
    });

    nameModalOverlay.addEventListener('click', (e) => {
      if (e.target === nameModalOverlay) closeNameModal();
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 5. FOCUS TIMER (Pomodoro)
// ─────────────────────────────────────────────

const FocusTimer = (() => {
  const countdownEl = document.getElementById('timer-countdown');
  const startBtn = document.getElementById('timer-start-btn');
  const pauseBtn = document.getElementById('timer-pause-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const customInput = document.getElementById('custom-minutes');
  const customSetBtn = document.getElementById('custom-set-btn');

  let totalSeconds = 0;
  let remainingSeconds = 0;
  let intervalId = null;
  let isRunning = false;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function setDuration(minutes) {
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;

    totalSeconds = minutes * 60;
    remainingSeconds = totalSeconds;
    storageSet(STORAGE_KEYS.TIMER_DURATION, minutes);

    countdownEl.textContent = formatTime(remainingSeconds);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    startBtn.textContent = 'Start';
  }

  function start() {
    if (isRunning) return;
    if (remainingSeconds <= 0) {
      setDuration(totalSeconds / 60);
    }

    isRunning = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;

    intervalId = setInterval(() => {
      remainingSeconds--;
      countdownEl.textContent = formatTime(remainingSeconds);

      if (remainingSeconds <= 0) {
        clearInterval(intervalId);
        intervalId = null;
        isRunning = false;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        startBtn.textContent = 'Start';
        playChime();
        showToast('Focus session complete!');
      }
    }, 1000);
  }

  function pause() {
    if (!isRunning) return;
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    startBtn.textContent = 'Resume';
  }

  function reset() {
    const savedMinutes = storageGet(STORAGE_KEYS.TIMER_DURATION, DEFAULT_TIMER_MINUTES);
    setDuration(savedMinutes);
  }

  function highlightPreset(minutes) {
    presetBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.minutes) === minutes);
    });
  }

  function playChime() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.2, 0.4].forEach((delay) => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(880, audioCtx.currentTime + delay);
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime + delay);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + 0.15);

        oscillator.start(audioCtx.currentTime + delay);
        oscillator.stop(audioCtx.currentTime + delay + 0.15);
      });
    } catch {
      // Audio context unavailable
    }
  }

  function init() {
    const savedMinutes = storageGet(STORAGE_KEYS.TIMER_DURATION, DEFAULT_TIMER_MINUTES);
    setDuration(savedMinutes);
    highlightPreset(savedMinutes);

    startBtn.addEventListener('click', start);
    pauseBtn.addEventListener('click', pause);
    resetBtn.addEventListener('click', reset);

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const minutes = Number(btn.dataset.minutes);
        setDuration(minutes);
        highlightPreset(minutes);
        customInput.value = '';
      });
    });

    customSetBtn.addEventListener('click', () => {
      const val = parseInt(customInput.value, 10);
      if (val > 0 && val <= 120) {
        setDuration(val);
        highlightPreset(-1);
        showToast(`Timer set to ${val} min`);
      } else {
        showToast('Enter 1-120 minutes');
      }
    });

    customInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') customSetBtn.click();
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 6. TO-DO LIST (CRUD, Duplicate Validation)
// ─────────────────────────────────────────────

const TodoList = (() => {
  const inputEl = document.getElementById('todo-input');
  const addBtn = document.getElementById('todo-add-btn');
  const listEl = document.getElementById('todo-list');
  const warningEl = document.getElementById('todo-warning');
  const emptyEl = document.getElementById('todo-empty');
  const counterEl = document.getElementById('task-counter');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let tasks = [];
  let currentFilter = 'all';

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }

  function saveTasks() {
    storageSet(STORAGE_KEYS.TASKS, tasks);
  }

  function loadTasks() {
    tasks = storageGet(STORAGE_KEYS.TASKS, null);
    if (tasks === null) {
      tasks = [...DEFAULT_TASKS];
      saveTasks();
    }
  }

  function updateCounter() {
    const count = tasks.filter((t) => !t.completed).length;
    counterEl.textContent = count === 1 ? '1 task left' : `${count} tasks left`;
  }

  function flashWarning() {
    warningEl.classList.add('visible');
    setTimeout(() => warningEl.classList.remove('visible'), 2500);
  }

  function isDuplicate(text, excludeId = null) {
    return tasks.some(
      (t) => t.id !== excludeId && t.text.toLowerCase() === text.toLowerCase()
    );
  }

  function getFilteredTasks() {
    if (currentFilter === 'active') return tasks.filter((t) => !t.completed);
    if (currentFilter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }

  function render() {
    const filtered = getFilteredTasks();
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      emptyEl.classList.add('visible');
    } else {
      emptyEl.classList.remove('visible');
      filtered.forEach((task) => {
        listEl.appendChild(createTaskElement(task));
      });
    }

    updateCounter();
  }

  function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `todo-item${task.completed ? ' completed' : ''}`;
    li.dataset.id = task.id;

    // Left content (checkbox + label)
    const leftDiv = document.createElement('div');
    leftDiv.className = 'todo-item-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = task.text;
    span.title = 'Click to edit task';
    span.addEventListener('click', () => startEdit(task.id, leftDiv));

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    // Right actions (Delete button)
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'todo-item-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-delete todo-delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    actionsDiv.appendChild(deleteBtn);

    li.appendChild(leftDiv);
    li.appendChild(actionsDiv);

    return li;
  }

  function addTask() {
    const text = inputEl.value.trim();
    if (!text) return;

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

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      render();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    render();
  }

  function startEdit(id, leftDiv) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const span = leftDiv.querySelector('.todo-text');
    if (!span) return;

    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'todo-edit-input';
    editInput.value = task.text;
    editInput.maxLength = 100;
    span.replaceWith(editInput);
    editInput.focus();
    editInput.select();

    function confirmEdit() {
      const newText = editInput.value.trim();
      if (!newText) {
        render();
        return;
      }
      if (isDuplicate(newText, task.id)) {
        flashWarning();
        editInput.focus();
        return;
      }
      task.text = newText;
      saveTasks();
      render();
    }

    editInput.addEventListener('blur', confirmEdit);
    editInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmEdit();
      if (e.key === 'Escape') render();
    });
  }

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
// 7. QUICK LINKS (Inline Form & Pill Buttons)
// ─────────────────────────────────────────────

const QuickLinks = (() => {
  const gridEl = document.getElementById('links-grid');
  const addBtn = document.getElementById('link-add-btn');
  const nameInput = document.getElementById('link-name-input');
  const urlInput = document.getElementById('link-url-input');

  let links = [];

  function saveLinks() {
    storageSet(STORAGE_KEYS.LINKS, links);
  }

  function loadLinks() {
    links = storageGet(STORAGE_KEYS.LINKS, null);
    if (links === null) {
      links = [...DEFAULT_LINKS];
      saveLinks();
    }
  }

  function normalizeUrl(url) {
    url = url.trim();
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    return url;
  }

  function render() {
    gridEl.innerHTML = '';
    links.forEach((link, index) => {
      const pill = document.createElement('div');
      pill.className = 'link-pill';
      pill.title = link.url;

      pill.addEventListener('click', (e) => {
        if (e.target.closest('.link-pill-delete')) return;
        window.open(link.url, '_blank', 'noopener,noreferrer');
      });

      const label = document.createElement('span');
      label.textContent = link.name;

      const deleteBadge = document.createElement('span');
      deleteBadge.className = 'link-pill-delete';
      deleteBadge.innerHTML = '&times;';
      deleteBadge.title = 'Delete link';
      deleteBadge.addEventListener('click', (e) => {
        e.stopPropagation();
        links.splice(index, 1);
        saveLinks();
        render();
        showToast(`Removed "${link.name}"`);
      });

      pill.appendChild(label);
      pill.appendChild(deleteBadge);
      gridEl.appendChild(pill);
    });
  }

  function addLink() {
    const name = nameInput.value.trim();
    const url = normalizeUrl(urlInput.value);

    if (!name) {
      showToast('Please enter link name');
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

    nameInput.value = '';
    urlInput.value = '';
    showToast(`Added "${name}" link`);
  }

  function init() {
    loadLinks();
    render();

    addBtn.addEventListener('click', addLink);
    urlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addLink();
    });
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') urlInput.focus();
    });
  }

  return { init };
})();


// ─────────────────────────────────────────────
// 8. TOAST NOTIFICATION UTILITY
// ─────────────────────────────────────────────

let toastTimeout = null;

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
