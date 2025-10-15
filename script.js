// Elements
const taskInput = document.getElementById("taskInput");
const dueDate   = document.getElementById("dueDate");
const priority  = document.getElementById("priority");
const addTaskBtn= document.getElementById("addTaskBtn");
const taskList  = document.getElementById("taskList");

// Modal elements
const editModal     = document.getElementById("editModal");
const editText      = document.getElementById("editText");
const editDueDate   = document.getElementById("editDueDate");
const editPriority  = document.getElementById("editPriority");
const saveEditBtn   = document.getElementById("saveEdit");
const cancelEditBtn = document.getElementById("cancelEdit");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let theme = localStorage.getItem("theme") || "light";
let editingIndex = null;

/* ---------- Helpers ---------- */
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function displayTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <span>
        <strong>${task.text}</strong><br>
        <small>${task.dueDate ? "📅 " + task.dueDate : "📅 No due date"} | 🔑 ${task.priority}</small>
      </span>
      <div class="actions">
        <button title="Done/Undone" onclick="toggleTask(${index})">✔</button>
        <button title="Edit" onclick="openEditModal(${index})">✎</button>
        <button title="Delete" onclick="deleteTask(${index})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

/* ---------- CRUD ---------- */
addTaskBtn.addEventListener("click", () => {
  if (taskInput.value.trim() === "") return alert("Please enter a task!");
  tasks.push({
    text: taskInput.value.trim(),
    completed: false,
    dueDate: dueDate.value || null,
    priority: priority.value
  });
  taskInput.value = ""; dueDate.value = ""; priority.value = "Low";
  saveAndRender();
});

function toggleTask(i) { tasks[i].completed = !tasks[i].completed; saveAndRender(); }
function deleteTask(i) { tasks.splice(i, 1); saveAndRender(); }

/* ---------- Edit Modal ---------- */
function openEditModal(i) {
  editingIndex = i;
  const t = tasks[i];
  editText.value = t.text;
  editDueDate.value = t.dueDate || "";
  editPriority.value = t.priority;
  editModal.classList.add("show");
  editText.focus();
}
function closeEditModal() {
  editingIndex = null;
  editModal.classList.remove("show");
}
saveEditBtn.addEventListener("click", () => {
  if (editingIndex === null) return;
  const text = editText.value.trim();
  if (!text) return alert("Task cannot be empty.");
  tasks[editingIndex].text = text;
  tasks[editingIndex].dueDate = editDueDate.value || null;
  tasks[editingIndex].priority = editPriority.value;
  closeEditModal();
  saveAndRender();
});
cancelEditBtn.addEventListener("click", closeEditModal);
editModal.addEventListener("click", (e) => { if (e.target === editModal) closeEditModal(); });
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeEditModal(); });

/* ---------- Theme ---------- */
function setTheme(mode) { document.body.className = mode; localStorage.setItem("theme", mode); }
setTheme(theme);

/* ---------- Init ---------- */
displayTasks();

/* Expose for inline handlers */
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;
window.openEditModal = openEditModal;
window.setTheme = setTheme;
