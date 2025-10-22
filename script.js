const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('#filters button');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = '';
  
  let filtered = todos;
  if (currentFilter === 'pending') {
    filtered = todos.filter(todo => !todo.completed);
  } else if (currentFilter === 'completed') {
    filtered = todos.filter(todo => todo.completed);
  }

  filtered.forEach((todo, index) => {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => {
      todos[index].completed = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    const span = document.createElement('span');
    span.textContent = todo.text;
    span.className = todo.completed ? 'completed' : '';
    span.title = 'Double-click to edit';
    span.addEventListener('dblclick', () => {
      const newText = prompt('Edit todo:', todo.text);
      if (newText !== null && newText.trim() !== '') {
        todos[index].text = newText.trim();
        saveTodos();
        renderTodos();
      }
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    todoList.appendChild(li);
  });

  updateProgressBar(); // ✅ Update progress bar after rendering
}

function updateProgressBar() {
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const bar = document.getElementById('progress-bar');
  const text = document.getElementById('progress-text');

  if (!bar || !text) return; // In case progress bar elements are missing

  bar.style.width = `${percent}%`;
  text.textContent = `${percent}% Completed`;

  // Optional: change color based on progress
  if (percent < 50) {
    bar.style.backgroundColor = '#f59e0b'; // amber
  } else if (percent < 100) {
    bar.style.backgroundColor = '#3b82f6'; // blue
  } else {
    bar.style.backgroundColor = '#10b981'; // green
  }
}

addBtn.addEventListener('click', () => {
  const value = input.value.trim();
  if (value) {
    todos.push({ text: value, completed: false });
    input.value = '';
    saveTodos();
    renderTodos();
  }
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderTodos();
  });
});

renderTodos();
