<div align="center">

# TaskFlow

### Collaborative Sprint & Kanban Workspace

**A clean, modern Kanban board built with HTML & CSS — Week 1**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

<br />

**Built by Ankush Kumar**

</div>

---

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
└── script.js    # Placeholder file, ready for Week 2 JavaScript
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

---

<div align="center">

**Ankush Kumar** · Week 1 · TaskFlow

</div>
