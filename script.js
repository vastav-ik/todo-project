document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("todo-input");
  const taskButton = document.getElementById("add-task-btn");
  const taskList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

  // Load and render all saved tasks
  for (let i = 0; i < tasks.length; i++) {
    renderTask(tasks[i]);
  }

  // Add new task
  taskButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    renderTask(newTask); // show immediately
    taskInput.value = "";
  });

  // Function to render task
  function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.innerHTML = `
      <span>${task.text}</span>
      <button class="delete-btn">Delete</button>
    `;

    // Add class if completed
    if (task.completed) {
      li.classList.add("completed");
    }

    // Toggle completion on click
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return; // ignore delete clicks
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTasks();
    });

    // Handle delete button
    li.querySelector(".delete-btn").addEventListener("click", (e) => {
      e.stopPropagation(); // stop bubbling to li
      tasks = tasks.filter((t) => t.id !== task.id); // remove from array
      li.remove(); // remove from DOM
      saveTasks(); // update localStorage
    });

    taskList.appendChild(li);
  }

  // Save tasks to localStorage
  function saveTasks() {
    localStorage.setItem("Tasks", JSON.stringify(tasks));
  }
});
