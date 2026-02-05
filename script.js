// DOM ELEMENTS (ConNeCtIng To HTML)

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filters button");
const clearCompletedBtn = document.getElementById("clear-completed");
// const completedTasks = document.querySelector(".")

// TASks dAtA (APp'S Memory) Load TAsks from local storage or start empty

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// controls what tasks are shown
let currentFilter = "all"; // all | active | completed

// SaViNg TaSks TO LOcAl StoRAgE

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
// RENDER TASKS
function renderTasks() {
  list.innerHTML = ""; // Clear existing tasks

  let filteredTasks = tasks;

  if (currentFilter === "active") {
    filteredTasks = tasks.filter((task) => !task.completed);
  } else if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }

  // Create UI for each task
  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", () => toggleTask(task.id));

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  });

  // EmpTY sTaTe meSSAgE
  if (filteredTasks.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    if (tasks.length === 0) {
      li.textContent = "No tasks yet — add your first task";
    } else if (currentFilter === "active") {
      li.textContent = "No active tasks.";
    } else if (currentFilter === "completed") {
      li.textContent = "No completed tasks.";
    } else {
      li.textContent = "No tasks to show.";
    }
    list.appendChild(li);
  }
  console.log(filteredTasks);
}

// ADDING TASK
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!input.value.trim()) return;

  tasks.push({
    id: Date.now(), // Unique Id (important for )
    text: input.value,
    completed: false,
  });

  input.value = "";
  saveTasks();
  renderTasks();
});

// ToGGle TASK
function toggleTask(id) {
  const taskItem = tasks.find((t) => t.id === id);
  if (!taskItem) return;
  taskItem.completed = !taskItem.completed;
  saveTasks();
  renderTasks();
}

// DelEtE tAsK
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}
// INITIAL LOAD

// FILTER BUTTONS
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

// clear completed

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});
renderTasks();

/* I BUILT A TASK MANAGEMENT  APP USING STATE DRIVEN UI,DOM manipulattion, localstorage persistence, and filter-based rendering logic*/

/* TASKFLOW consists of a marketing landing page and a standalone task management web app built with HTML, CSS & JS.*/

/*
APP FEATURES 
* ADD task
* Mark task as completed 
* Delete a task
* Tasks saved in browser (localstorage)
* Mobile-first UI
*/

/*
how i  read this code
think in this order everytime 
1. STATE (tasks  currentFilter)
2. RENDER (logic to display tasks based on state/ UI is rebuilt from state - ALWAYS)
3. EVENTS (submit ->  add task, click -> toggle task/delete, click-> filter ,
click -> clear completed)
4. PERSISTENCE (save to local storage)
*/


