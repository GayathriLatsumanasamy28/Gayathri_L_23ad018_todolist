// 🌟 DOM Elements
const sections = document.querySelectorAll(".section");
const navItems = document.querySelectorAll(".nav-item");
const taskForm = document.getElementById("taskForm");
const activityPending = document.getElementById("activityPending");
const activityCompleted = document.getElementById("activityCompleted");
const lateList = document.getElementById("lateList");
const lateCount = document.getElementById("lateCount");
const goToAddTaskBtn = document.getElementById("goToAddTaskBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 🧭 Navigation
navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    const sectionId = item.dataset.section;
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById(sectionId).classList.add("active");
  });
});

goToAddTaskBtn.addEventListener("click", () => {
  sections.forEach(sec => sec.classList.remove("active"));
  document.getElementById("add").classList.add("active");
});

// 📝 Add Task
taskForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("taskName").value.trim();
  const date = document.getElementById("dateInput").value;
  const time = document.getElementById("timeInput").value;
  const priority = document.getElementById("priority").value;

  if (!name || !date || !time) return;

  const newTask = {
    id: Date.now(),
    name,
    deadline: `${date} ${time}`,
    priority,
    completed: false,
  };

  tasks.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskForm.reset();
  renderTasks();
  alert("Task added successfully!");
});

// 🧩 Render Tasks
function renderTasks() {
  const now = new Date();
  activityPending.innerHTML = "";
  activityCompleted.innerHTML = "";
  lateList.innerHTML = "";

  let lateCounter = 0;

  tasks.forEach(task => {
    const deadline = new Date(task.deadline);
    const isLate = deadline < now && !task.completed;

    const li = document.createElement("li");
    li.classList.add("task-item");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <strong>${task.name}</strong><br>
      ⏰ ${task.deadline}<br>
      🏷️ Priority: ${task.priority}
    `;

    if (task.completed) {
      activityCompleted.appendChild(li);
    } else if (isLate) {
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit ✏️";
      editBtn.className = "edit-btn";
      editBtn.onclick = () => editTask(task.id);

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete ❌";
      delBtn.className = "delete-btn";
      delBtn.onclick = () => deleteTask(task.id);

      li.append(editBtn, delBtn);
      lateList.appendChild(li);
      lateCounter++;
    } else {
      const btn = document.createElement("button");
      btn.textContent = "Mark Done ✅";
      btn.className = "complete-btn";
      btn.onclick = () => completeTask(task.id);
      li.appendChild(btn);
      activityPending.appendChild(li);
    }
  });

  lateCount.textContent = lateCounter;
}

// ✅ Mark task completed
function completeTask(id) {
  tasks = tasks.map(t => (t.id === id ? { ...t, completed: true } : t));
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// ✏️ Edit Missed Task
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const newDate = prompt("Enter new date (YYYY-MM-DD):", task.deadline.split(" ")[0]);
  const newTime = prompt("Enter new time (HH:MM):", task.deadline.split(" ")[1]);

  if (newDate && newTime) {
    task.deadline = `${newDate} ${newTime}`;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    alert("Task rescheduled successfully!");
    renderTasks();
  }
}

// ❌ Delete Task
function deleteTask(id) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  }
}

// Initial Render
renderTasks();
