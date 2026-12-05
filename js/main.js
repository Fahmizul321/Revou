/* ═══════════════════════════════════════════════
   PERSONAL DASHBOARD — main.js
   Features:
     • Greeting + live clock + date
     • Custom name in greeting  [Challenge]
     • Light / Dark mode        [Challenge]
     • Focus timer (Pomodoro)   + custom duration [Challenge]
     • To-Do list (add/edit/done/delete) + localStorage
     • Quick Links              + localStorage
   ═══════════════════════════════════════════════ */

/* ───── Utility ───── */
const $ = (id) => document.getElementById(id);

/* ═══════════════════════════════════════════════
   1. CLOCK & GREETING
   ═══════════════════════════════════════════════ */
function getGreeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Good night';
}

function updateClock() {
  const now = new Date();

  // Time
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  $('clock').textContent = `${h}:${m}:${s}`;

  // Date
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  $('date-display').textContent = now.toLocaleDateString(undefined, opts);

  // Greeting
  const name = localStorage.getItem('userName') || '';
  const greeting = getGreeting(now.getHours());
  $('greeting-text').textContent = greeting + (name ? `, ${name}!` : '!');
  $('greeting-name-display').textContent = name ? name : 'No name set';

  // Top bar username
  $('topbar-username').textContent = name || 'Guest';
}

setInterval(updateClock, 1000);
updateClock();

/* ═══════════════════════════════════════════════
   2. CUSTOM NAME  [Challenge]
   ═══════════════════════════════════════════════ */
$('edit-name-btn').addEventListener('click', () => {
  $('name-input').value = localStorage.getItem('userName') || '';
  $('name-modal').classList.remove('hidden');
  $('name-input').focus();
});

$('name-cancel-btn').addEventListener('click', () => {
  $('name-modal').classList.add('hidden');
});

$('name-save-btn').addEventListener('click', saveName);
$('name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveName(); });

function saveName() {
  const val = $('name-input').value.trim();
  if (val) {
    localStorage.setItem('userName', val);
  } else {
    localStorage.removeItem('userName');
  }
  $('name-modal').classList.add('hidden');
  updateClock();
}

// Close modal on backdrop click
$('name-modal').addEventListener('click', (e) => {
  if (e.target === $('name-modal')) $('name-modal').classList.add('hidden');
});

/* ═══════════════════════════════════════════════
   3. LIGHT / DARK MODE  [Challenge]
   ═══════════════════════════════════════════════ */
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  $('theme-toggle').textContent = saved === 'dark' ? '☀️' : '🌙';
})();

$('theme-toggle').addEventListener('click', () => {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  $('theme-toggle').textContent = next === 'dark' ? '☀️' : '🌙';
});

/* ═══════════════════════════════════════════════
   4. FOCUS TIMER  [Challenge: custom duration]
   ═══════════════════════════════════════════════ */
let timerInterval  = null;
let timerRunning   = false;
let timerDuration  = parseInt(localStorage.getItem('timerDuration') || '25', 10);
let timerRemaining = timerDuration * 60;

function formatTime(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function renderTimer() {
  $('timer-display').textContent = formatTime(timerRemaining);
  // Highlight the active preset button
  document.querySelectorAll('.duration-preset').forEach((btn) => {
    btn.classList.toggle('btn--secondary', parseInt(btn.dataset.min) === timerDuration);
    btn.classList.toggle('btn--ghost',     parseInt(btn.dataset.min) !== timerDuration);
  });
}

function setDuration(minutes) {
  if (!minutes || minutes < 1 || minutes > 180) return;
  timerDuration = minutes;
  localStorage.setItem('timerDuration', minutes);
  stopTimer();
  timerRemaining = timerDuration * 60;
  renderTimer();
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  timerInterval = setInterval(() => {
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      $('timer-display').textContent = '00:00';
      alert('⏰ Focus session complete! Take a break.');
      return;
    }
    timerRemaining--;
    renderTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
}

function resetTimer() {
  stopTimer();
  timerRemaining = timerDuration * 60;
  renderTimer();
}

$('timer-start').addEventListener('click', startTimer);
$('timer-stop').addEventListener('click', stopTimer);
$('timer-reset').addEventListener('click', resetTimer);

// Preset buttons
document.querySelectorAll('.duration-preset').forEach((btn) => {
  btn.addEventListener('click', () => setDuration(parseInt(btn.dataset.min)));
});

// Custom input
$('set-duration-btn').addEventListener('click', () => {
  const val = parseInt($('custom-duration').value, 10);
  if (!val || val < 1 || val > 180) {
    alert('Enter a number between 1 and 180.');
    return;
  }
  $('custom-duration').value = '';
  setDuration(val);
});
$('custom-duration').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $('set-duration-btn').click();
});

renderTimer();

/* ═══════════════════════════════════════════════
   5. TO-DO LIST
   ═══════════════════════════════════════════════ */
let todos = JSON.parse(localStorage.getItem('todos') || '[]');
// Ensure IDs exist on old data
todos = todos.map((t, i) => ({ id: t.id ?? Date.now() + i, text: t.text, done: !!t.done }));

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  const list = $('todo-list');
  list.innerHTML = '';

  if (todos.length === 0) {
    list.innerHTML = '<li style="color:var(--text-muted);font-size:.9rem;padding:8px 0;">No tasks yet. Add one above!</li>';
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;

    // Checkbox
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'todo-item__check';
    check.checked = todo.done;
    check.addEventListener('change', () => toggleTodo(todo.id));

    // Text span
    const span = document.createElement('span');
    span.className = 'todo-item__text' + (todo.done ? ' done' : '');
    span.textContent = todo.text;

    // Actions
    const actions = document.createElement('div');
    actions.className = 'todo-item__actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn--ghost btn--sm';
    editBtn.textContent = '✏️';
    editBtn.title = 'Edit';
    editBtn.addEventListener('click', () => startEditTodo(todo.id, li, span));

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn--danger btn--sm';
    delBtn.textContent = '🗑️';
    delBtn.title = 'Delete';
    delBtn.addEventListener('click', () => deleteTodo(todo.id));

    actions.append(editBtn, delBtn);
    li.append(check, span, actions);
    list.appendChild(li);
  });
}

function addTodo() {
  const val = $('todo-input').value.trim();
  if (!val) return;
  todos.push({ id: Date.now(), text: val, done: false });
  saveTodos();
  renderTodos();
  $('todo-input').value = '';
}

function toggleTodo(id) {
  todos = todos.map((t) => t.id === id ? { ...t, done: !t.done } : t);
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderTodos();
}

function startEditTodo(id, li, span) {
  // Replace text span with an input
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  const input = document.createElement('input');
  input.className = 'todo-item__edit-input';
  input.value = todo.text;
  li.replaceChild(input, span);
  input.focus();

  function commitEdit() {
    const newText = input.value.trim();
    if (newText) {
      todos = todos.map((t) => t.id === id ? { ...t, text: newText } : t);
      saveTodos();
    }
    renderTodos();
  }

  input.addEventListener('blur', commitEdit);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') renderTodos(); // cancel
  });
}

$('todo-add-btn').addEventListener('click', addTodo);
$('todo-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTodo(); });

renderTodos();

/* ═══════════════════════════════════════════════
   6. QUICK LINKS
   ═══════════════════════════════════════════════ */
let links = JSON.parse(localStorage.getItem('quickLinks') || '[]');
// Ensure stable IDs on old data
links = links.map((l, i) => ({ id: l.id ?? Date.now() + i, label: l.label, url: l.url }));

function saveLinks() {
  localStorage.setItem('quickLinks', JSON.stringify(links));
}

function renderLinks() {
  const grid = $('links-grid');
  grid.innerHTML = '';

  if (links.length === 0) {
    grid.innerHTML = '<span style="color:var(--text-muted);font-size:.9rem;">No links yet. Add one above!</span>';
    return;
  }

  links.forEach((link) => {
    const chip = document.createElement('span');
    chip.className = 'link-chip';

    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = link.label;
    anchor.style.cssText = 'text-decoration:none;color:inherit;';

    const delBtn = document.createElement('button');
    delBtn.className = 'link-chip__delete';
    delBtn.title = 'Remove';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteLink(link.id);
    });

    chip.append(anchor, delBtn);
    grid.appendChild(chip);
  });
}

function addLink() {
  const label = $('link-label-input').value.trim();
  let url = $('link-url-input').value.trim();

  if (!label || !url) {
    alert('Please enter both a label and a URL.');
    return;
  }

  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;

  links.push({ id: Date.now(), label, url });
  saveLinks();
  renderLinks();
  $('link-label-input').value = '';
  $('link-url-input').value = '';
}

function deleteLink(id) {
  links = links.filter((l) => l.id !== id);
  saveLinks();
  renderLinks();
}

$('link-add-btn').addEventListener('click', addLink);
$('link-url-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') addLink(); });

renderLinks();
