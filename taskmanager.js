// ---------- 1. Data ----------
// Load saved tasks from the browser. If there are none, start with an empty list.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Which filter is selected: "all", "pending", "completed" or "overdue"
let filter = "all";

// Find the HTML elements 
const taskInput = document.getElementById("task");
const dateInput = document.getElementById("date");
const priorityInput = document.getElementById("Priority");
const addBtn = document.querySelector(".taskcard button");
const list = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");

// Save 
// The browser can only store text, so we turn the list into text first.
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a task 
addBtn.addEventListener("click", function () {
  if (taskInput.value === "") {
    alert(" Add a task");
    return;
  }

  // Put the new task in the list
  tasks.push({
    text: taskInput.value,
    date: dateInput.value,
    priority: priorityInput.value,
    done: false
  });

  // Clear the boxes, save, and redraw
  taskInput.value = "";
  dateInput.value = "";
  save();
  show();
});

// Filter buttons 
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    filter = filterButtons[i].dataset.filter;   // reads data-filter="..."
    show();
  });
}

//  Draw the tasks on the page
function show() {
  list.innerHTML = "";                                   // empty the list first
  const today = new Date().toLocaleDateString("en-CA");  // today as YYYY-MM-DD

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    // A task is overdue if it has a date in the past and is not done
    const overdue = !task.done && task.date !== "" && task.date < today;

    // Skip tasks that don't match the selected filter
    if (filter === "pending" && task.done) continue;
    if (filter === "completed" && !task.done) continue;
    if (filter === "overdue" && !overdue) continue;

    // Build the row: text + delete button
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = task.text + " | " + task.priority + " | Due: " + (task.date || "no date");
    if (task.done) text.style.textDecoration = "line-through";
    if (overdue) text.style.color = "#FF6B6B";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(i, 1);                                // remove 1 task at position i
      save();
      show();
    });

    li.append(text, deleteBtn);
    list.append(li);
  }
}

//  Run once when the page opens 
show();