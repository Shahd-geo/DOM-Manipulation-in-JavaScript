// Select the required elements from the DOM.
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskContainer = document.getElementById("taskContainer");
const filterAllBtn = document.getElementById("filterAll");
const filterActiveBtn = document.getElementById("filterActive");
const filterCompletedBtn = document.getElementById("filterCompleted");
const taskCounter = document.getElementById("taskCounter");

let currentFilter = "all";

// Update the task counter every time the list changes.
function updateCounter() {
  const totalTasks = taskContainer.querySelectorAll(".task-item").length;
  const completedTasks = taskContainer.querySelectorAll(".task-item.completed").length;
  const activeTasks = totalTasks - completedTasks;

  taskCounter.textContent = `${totalTasks} total • ${activeTasks} active • ${completedTasks} completed`;
}

// Apply the active filter to the current tasks.
function applyFilter() {
  const tasks = taskContainer.querySelectorAll(".task-item");

  tasks.forEach((taskElement) => {
    const isCompleted = taskElement.classList.contains("completed");

    if (currentFilter === "active") {
      taskElement.style.display = isCompleted ? "none" : "flex";
    } else if (currentFilter === "completed") {
      taskElement.style.display = isCompleted ? "flex" : "none";
    } else {
      taskElement.style.display = "flex";
    }
  });
}

// Update the visual state of the filter buttons.
function updateFilterButtons() {
  const buttons = [filterAllBtn, filterActiveBtn, filterCompletedBtn];
  const activeIdMap = {
    all: "filterAll",
    active: "filterActive",
    completed: "filterCompleted"
  };

  buttons.forEach((button) => {
    button.classList.toggle("active", button.id === activeIdMap[currentFilter]);
  });
}

// Add a new task item to the container.
function addTask() {
  const taskText = taskInput.value.trim();

  if (!taskText) {
    alert("Please enter a task before adding it.");
    return;
  }

  // Create the task item element.
  const taskElement = document.createElement("div");
  taskElement.className = "task-item";

  const taskTextElement = document.createElement("span");
  taskTextElement.className = "task-text";
  taskTextElement.textContent = taskText;

  const actionsContainer = document.createElement("div");
  actionsContainer.className = "task-actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "toggle-btn";
  toggleBtn.type = "button";
  toggleBtn.textContent = "✓";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  deleteBtn.textContent = "✗";

  actionsContainer.appendChild(toggleBtn);
  actionsContainer.appendChild(deleteBtn);
  taskElement.appendChild(taskTextElement);
  taskElement.appendChild(actionsContainer);

  taskContainer.appendChild(taskElement);
  taskInput.value = "";

  updateCounter();
  applyFilter();
}

// Toggle the completed class on a task item.
function toggleTaskStatus(taskElement) {
  taskElement.classList.toggle("completed");
  updateCounter();
  applyFilter();
}

// Remove a task item from the DOM.
function deleteTask(taskElement) {
  taskElement.remove();
  updateCounter();
  applyFilter();
}

// Filter tasks based on the provided filter type.
function filterTasks(filterType) {
  currentFilter = filterType;
  updateFilterButtons();
  applyFilter();
}

// Delegate clicks from the task container so dynamically added tasks work too.
taskContainer.addEventListener("click", (event) => {
  const clickedButton = event.target;

  if (clickedButton.classList.contains("toggle-btn")) {
    const taskElement = clickedButton.closest(".task-item");
    if (taskElement) {
      toggleTaskStatus(taskElement);
    }
  }

  if (clickedButton.classList.contains("delete-btn")) {
    const taskElement = clickedButton.closest(".task-item");
    if (taskElement) {
      deleteTask(taskElement);
    }
  }
});

// Attach event listeners to the main controls.
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

filterAllBtn.addEventListener("click", () => filterTasks("all"));
filterActiveBtn.addEventListener("click", () => filterTasks("active"));
filterCompletedBtn.addEventListener("click", () => filterTasks("completed"));

// Initialize the page state.
updateCounter();
updateFilterButtons();
