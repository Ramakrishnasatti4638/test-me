const KEY = 'todos';
let todos = load();
let filter = 'all';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('[data-filter]');

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(todos));
  } catch (e) { /* storage unavailable: keep in memory */ }
}

function addTodo(title) {
  title = title.trim();
  if (!title) return;
  todos.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), title, completed: false });
  save();
  render();
}

function toggleTodo(id) {
  const t = todos.find(t => t.id === id);
  if (t) t.completed = !t.completed;
  save();
  render();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  save();
  render();
}

function setFilter(f) {
  filter = f;
  render();
}

function render() {
  list.textContent = '';
  const visible = todos.filter(t => filter === 'all' || (filter === 'active' ? !t.completed : t.completed));
  for (const t of visible) {
    const li = document.createElement('li');
    if (t.completed) li.className = 'completed';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.completed;
    cb.setAttribute('aria-label', 'Complete ' + t.title);
    cb.addEventListener('change', () => toggleTodo(t.id));
    const span = document.createElement('span');
    span.textContent = t.title;
    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = 'Delete';
    del.setAttribute('aria-label', 'Delete ' + t.title);
    del.addEventListener('click', () => deleteTodo(t.id));
    li.append(cb, span, del);
    list.append(li);
  }
  const left = todos.filter(t => !t.completed).length;
  count.textContent = left + (left === 1 ? ' item left' : ' items left');
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
}

form.addEventListener('submit', e => {
  e.preventDefault();
  addTodo(input.value);
  input.value = '';
  input.focus();
});
filterButtons.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));

render();
