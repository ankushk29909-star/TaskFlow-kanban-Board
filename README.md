# TaskFlow — Collaborative Sprint & Kanban Workspace

A beginner-friendly Kanban board built with **HTML and CSS** (Week 1).
Clean layout, CSS variables for priority colours and a responsive CSS Grid — ready for JavaScript in Week 2.

## Preview

- Three columns: **To Do (3)**, **In Progress (2)**, **Done (1)**
- Six sample task cards with title, priority label and due date
- Priority colours: **High** (red), **Medium** (amber), **Low** (green)
- Stacks into a single column below 700px

## Project structure

```
taskflow/
├── index.html   # Header, static Add Task form, Kanban board and sample cards
├── style.css    # CSS variables, Grid layout, priority colours, responsive rules
├── script.js    # Placeholder file, ready for Week 2 JavaScript
└── README.md    # Project notes
```

## Run locally

1. Clone or download this repository.
2. Open `index.html` in any browser, or right-click it in VS Code and choose **Open with Live Server**.

## What's inside

**Header**
- TaskFlow name and tagline
- Static Add Task form: task title input, priority dropdown (Low / Medium / High) and Add Task button

**Board**
- CSS Grid: `grid-template-columns: repeat(3, 1fr)` — three columns side by side on laptop screens
- Each column has a heading, a task count `(n)` and a minimum height so empty columns still look like drop areas
- Every card uses the same `.task-card` class for a consistent look

**Styling**
- Priority colours defined as CSS variables in `:root`
- Classes: `.priority-high`, `.priority-medium`, `.priority-low`
- Semantic HTML, no inline styles

## Not included yet (planned for later weeks)

- JavaScript task creation
- Drag-and-drop between columns
- Editing and deleting tasks
- Saving tasks in localStorage or a backend

## Built with

HTML5 · CSS3 (Grid, Flexbox, custom properties, media queries) · Git
