// script.js
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-task-btn");
const list = document.getElementById("todo-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render tasks on page load
renderTasks();

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = input.value.trim();
  if (text === "") return;
  const newTask = { text, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
  input.value = "";
}

function renderTasks() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="task ${task.completed ? "completed" : ""}">${
      task.text
    }</span>
      <button class="delete-btn">Delete</button>
    `;
    // Toggle completion
    li.querySelector(".task").addEventListener("click", () =>
      toggleTask(index)
    );
    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () =>
      deleteTask(index)
    );
    list.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
