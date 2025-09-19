const addBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const themeToggle = document.getElementById("theme-toggle");
const popup = document.getElementById("task-popup");
const popupTitle = document.getElementById("popup-title");
const popupDate = document.getElementById("popup-date");
const popupTime = document.getElementById("popup-time");
const popupNotes = document.getElementById("popup-notes");
const saveNotesBtn = document.getElementById("save-notes");
const closePopupBtn = document.getElementById("close-popup");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentTaskId = null;

// sorting                                                       need to add calander and sorting
function renderTasks() {
  taskList.innerHTML = "";
  let sortedTasks = [...tasks];
  const sortSelect = document.getElementById("sort-tasks");
  const sortBy = sortSelect ? sortSelect.value : "none";

  if (sortBy === "priority") {
    // high(1), medium(2), low(3)
    sortedTasks.sort((a, b) => {
      const pOrder = { high: 1, medium: 2, low: 3 };
      return pOrder[a.priority] - pOrder[b.priority];
    });
  } else if (sortBy === "date") {
    sortedTasks.sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date.localeCompare(b.date);
    });
  } else if (sortBy === "time") {
    sortedTasks.sort((a, b) => {
      if (!a.time) return 1;
      if (!b.time) return -1;
      return a.time.localeCompare(b.time);
    });
  }

  sortedTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.dataset.index = String(tasks.indexOf(task));
    li.innerHTML = `
      <span class="task-label">${task.text} (${task.priority})</span>
      <div style="display:flex; gap:0.5rem; align-items:center;">
        <button class="complete-btn">${task.completed ? 'Undo' : 'Done'}</button>
        <button class="edit-btn">Edit</button>
        <button class="remove-btn">remove</button>
      </div>
    `;
    // prevent clicking buttons from opening popup
    li.querySelector('.complete-btn').onclick = (e) => {
      e.stopPropagation();
      toggleComplete(tasks.indexOf(task));
    };
    li.querySelector('.edit-btn').onclick = (e) => {
      e.stopPropagation();
      const newText = prompt('Edit task text', task.text);
      if (newText !== null) editTask(tasks.indexOf(task), newText.trim());
    };
    li.querySelector('.remove-btn').onclick = (e) => {
      e.stopPropagation();
      deleteTask(tasks.indexOf(task));
    };
    li.onclick = () => openPopup(tasks.indexOf(task));
    taskList.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
//  sort changes ku
const sortSelect = document.getElementById("sort-tasks");
if (sortSelect) {
  sortSelect.onchange = renderTasks;
}

// wire search and clear completed
const searchInput = document.getElementById('search-tasks');
if (searchInput) {
  searchInput.oninput = () => searchTasks(searchInput.value);
}
const clearCompletedBtn = document.getElementById('clear-completed');
if (clearCompletedBtn) {
  clearCompletedBtn.onclick = clearCompleted;
}

// TOOO AAAAAAAAAAADDD TASK
addBtn.onclick = () => {
  const text = document.getElementById("task-text").value;
  const date = document.getElementById("task-date").value;
  const time = document.getElementById("task-time").value;
  const priority = document.getElementById("task-priority").value;

  if (text.trim() === "") return;

  tasks.push({ text, date, time, priority, completed: false, notes: "" });
  document.getElementById("task-text").value = "";
  renderTasks();
};

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Toggle complete state
function toggleComplete(index) {
  if (typeof index !== 'number' || index < 0 || index >= tasks.length) return;
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

// Edit task text
function editTask(index, newText) {
  if (!newText) return;
  tasks[index].text = newText;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

// Clear completed tasks
function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

// Search/filter tasks in place (keeps original tasks order)
function searchTasks(query) {
  const q = (query || '').toLowerCase();
  const items = document.querySelectorAll('#task-list .task-item');
  items.forEach(li => {
    const label = li.querySelector('.task-label').textContent.toLowerCase();
    li.style.display = label.includes(q) ? '' : 'none';
  });
}


//ykik popup type shi
function openPopup(index) {
  currentTaskId = index;
  const task = tasks[index];
  popupTitle.textContent = task.text;
  popupDate.textContent = `📅 ${task.date || "No date"}`;
  popupTime.textContent = `⏰ ${task.time || "No time"}`;
  popupNotes.value = task.notes || "";
  popup.classList.remove("hidden");
}

// notes save panurathuku lae
saveNotesBtn.onclick = function () {
  if (currentTaskId !== null) {
    tasks[currentTaskId].notes = popupNotes.value;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    popup.classList.add("hidden");
  }
};


closePopupBtn.onclick = function () {
  popup.classList.add("hidden");
};


themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("dark") ? "🌙" : "☀️";
};

// start
renderTasks();
