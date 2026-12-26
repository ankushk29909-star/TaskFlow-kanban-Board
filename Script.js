/* =========================================================
   TaskFlow — script.js
   Week 2: a working Kanban board with vanilla JavaScript.

   What this file does:
   1. Keeps all tasks in a `tasks` array.
   2. `render()` draws the cards from that array into the columns.
   3. The Add Task form creates a new task.
   4. One click listener on the board handles Move Left,
      Move Right and Delete buttons (event delegation).

   Every change updates the `tasks` array and then calls render().
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   1. Sample tasks
   Each task has: id, title, priority, status and due date.
   status:   "todo" | "doing" | "done"
   priority: "low"  | "medium" | "high"
   --------------------------------------------------------- */
const tasks = [
  {
    id: 1,
    title: "Design the landing page hero section",
    priority: "high",
    status: "todo",
    due: "22 Dec 2026",
  },
  {
    id: 2,
    title: "Write onboarding copy for new users",
    priority: "medium",
    status: "todo",
    due: "24 Dec 2026",
  },
  {
    id: 3,
    title: "Collect sample tasks from the team",
    priority: "low",
    status: "todo",
    due: "30 Dec 2026",
  },
  {
    id: 4,
    title: "Build the responsive Kanban board layout",
    priority: "high",
    status: "doing",
    due: "20 Dec 2026",
  },
  {
    id: 5,
    title: "Pick a colour palette for priority labels",
    priority: "medium",
    status: "doing",
    due: "23 Dec 2026",
  },
  {
    id: 6,
    title: "Set up the project folder and Git repository",
    priority: "low",
    status: "done",
    due: "18 Dec 2026",
  },
];

/* ---------------------------------------------------------
   2. Small helpers and settings
   --------------------------------------------------------- */

// The order of the three columns. Move Left goes one step back,
// Move Right goes one step forward in this list.
const STATUS_ORDER = ["todo", "doing", "done"];

// Maps a task status to the HTML data-column value.
const COLUMN_BY_STATUS = {
  todo: "todo",
  doing: "progress",
  done: "done",
};

// Maps a status to the .task-count data-count value.
const COUNT_BY_STATUS = {
  todo: "todo",
  doing: "progress",
  done: "done",
};

// Nice labels for the priority pill.
const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

// Finds a task in the tasks array by its id.
function findTaskById(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (String(tasks[i].id) === String(id)) {
      return tasks[i];
    }
  }
  return null;
}

/* ---------------------------------------------------------
   3. Build one task card with DOM APIs
   We use createElement and textContent (not innerHTML) so any
   special characters in a task title are shown safely as text.
   --------------------------------------------------------- */
function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card";

  // Title
  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = task.title;

  // Meta row: priority pill
  const meta = document.createElement("div");
  meta.className = "task-meta";

  const priority = document.createElement("span");
  priority.className = "priority-label priority-" + task.priority;
  priority.textContent = PRIORITY_LABELS[task.priority];

  const dueDate = document.createElement("span");
  dueDate.className = "due-date";
  dueDate.textContent = task.due ? "Due: " + task.due : "No due date";

  meta.appendChild(priority);
  meta.appendChild(dueDate);

  // Action buttons: Move Left, Move Right, Delete
  const actions = document.createElement("div");
  actions.className = "task-actions";

  const leftButton = document.createElement("button");
  leftButton.type = "button";
  leftButton.className = "task-action-button";
  leftButton.dataset.action = "left";
  leftButton.dataset.id = task.id;
  leftButton.textContent = "Move Left";

  const rightButton = document.createElement("button");
  rightButton.type = "button";
  rightButton.className = "task-action-button";
  rightButton.dataset.action = "right";
  rightButton.dataset.id = task.id;
  rightButton.textContent = "Move Right";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "task-action-button";
  deleteButton.dataset.action = "delete";
  deleteButton.dataset.id = task.id;
  deleteButton.textContent = "Delete";

  actions.appendChild(leftButton);
  actions.appendChild(rightButton);
  actions.appendChild(deleteButton);

  card.appendChild(title);
  card.appendChild(meta);
  card.appendChild(actions);

  return card;
}

/* ---------------------------------------------------------
   4. render()
   Clears each column and rebuilds the cards from the tasks
   array. Then updates the (n) counts.
   --------------------------------------------------------- */
function render() {
  // Clear all three task lists first.
  const lists = document.querySelectorAll(".task-list");
  lists.forEach(function (list) {
    list.innerHTML = "";
  });

  // Put every task into the column that matches its status.
  tasks.forEach(function (task) {
    const columnName = COLUMN_BY_STATUS[task.status];
    const list = document.querySelector(
      '.task-list[data-column="' + columnName + '"]'
    );
    if (!list) {
      return; // ignore a task with an unknown status
    }
    list.appendChild(createTaskCard(task));
  });

  // Update the count for each column based on the visible cards.
  Object.keys(COUNT_BY_STATUS).forEach(function (status) {
    const columnName = COLUMN_BY_STATUS[status];
    const list = document.querySelector(
      '.task-list[data-column="' + columnName + '"]'
    );
    const count = document.querySelector(
      '.task-count[data-count="' + COUNT_BY_STATUS[status] + '"]'
    );
    if (list && count) {
      count.textContent = "(" + list.querySelectorAll(".task-card").length + ")";
    }
  });
}

/* ---------------------------------------------------------
   5. Add Task form
   --------------------------------------------------------- */
const addTaskForm = document.getElementById("add-task-form");
const titleInput = document.getElementById("task-title-input");
const prioritySelect = document.getElementById("task-priority-select");

addTaskForm.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page.
  event.preventDefault();

  // Read the title and remove spaces at the start and end.
  const title = titleInput.value.trim();

  // Reject an empty title: do nothing, no card is added.
  if (title === "") {
    return;
  }

  // Create the new task in the To Do column.
  const newTask = {
    id: Date.now(),
    title: title,
    priority: prioritySelect.value,
    status: "todo",
    due: "",
  };

  tasks.push(newTask);

  // Clear the input and redraw the board.
  titleInput.value = "";
  render();
  titleInput.focus();
});

/* ---------------------------------------------------------
   6. One click listener on the board (event delegation)
   Instead of adding a listener to every button, we listen on
   the board and check which button was clicked.
   --------------------------------------------------------- */
const board = document.querySelector(".board");

board.addEventListener("click", function (event) {
  // Find the clicked button (if the click landed on a child).
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return; // clicked somewhere else on the board
  }

  // data-id tells us which task, data-action tells us what to do.
  const action = button.dataset.action;
  const id = button.dataset.id;
  const task = findTaskById(id);

  if (!task) {
    return;
  }

  if (action === "delete") {
    // Ask the user before deleting.
    if (!window.confirm('Delete task "' + task.title + '"?')) {
      return;
    }
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
  } else if (action === "left" || action === "right") {
    const currentIndex = STATUS_ORDER.indexOf(task.status);
    const step = action === "left" ? -1 : 1;
    const nextIndex = currentIndex + step;

    // Do nothing if the task is already at the first or last column.
    if (nextIndex < 0 || nextIndex >= STATUS_ORDER.length) {
      return;
    }
    task.status = STATUS_ORDER[nextIndex];
  }

  // After every action, redraw the board.
  render();
});

/* ---------------------------------------------------------
   7. First render when the page loads
   --------------------------------------------------------- */
render();
