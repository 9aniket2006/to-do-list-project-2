const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const clearCheckedBtn = document.getElementById("clear-checked");
const toggleThemeBtn = document.getElementById("toggle-theme");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.checked ? "completed" : "";
    li.innerHTML = `
      <input type="checkbox" ${task.checked ? "checked" : ""} data-index="${index}">
      <span>${task.text}</span>
      <button class="delete" data-index="${index}">❌</button>
    `;
    taskList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return alert("Task cannot be empty!");
  tasks.push({ text, checked: false });
  input.value = "";
  saveTasks();
});

taskList.addEventListener("click", (e) => {
  if (e.target.matches("input[type='checkbox']")) {
    const index = e.target.dataset.index;
    tasks[index].checked = !tasks[index].checked;
    saveTasks();
  }

  if (e.target.classList.contains("delete")) {
    const index = e.target.dataset.index;
    tasks.splice(index, 1);
    saveTasks();
  }
});

clearCheckedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.checked);
  saveTasks();
});

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();