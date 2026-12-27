<div align="center">

# 📖 | STUDIES TASK LIST

**Organize what you need to study, one task at a time.**

<!-- `FastAPI` · `SQLite` · `JavaScript` · `HTML` · `CSS` -->
![FastAPI](https://img.shields.io/badge/FastAPI-3776AB?style=for-the-badge&logo=fastapi&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

[About](#-about) •
[Tech Stack](#-tech-stack) •
[Quick Start](#-quick-start) •
[Deploy](#️-deploy) •
[Structure](#-project-structure)

</div>

---

## ✨ About

**Studies Task List** is a web application for keeping a study routine organized. It brings study tasks together in one place, making it easier to see what needs to be done and to plan the next study session.

The project combines a **FastAPI** back end with a front end written in **HTML, CSS and JavaScript**, while a **SQLite** database stores the tasks so they remain available between sessions.

## 🎯 Purpose

Beyond being a study tool, this project serves as **training for an extension project**. It is a space to practice how the parts of a web application work together: building the interface, handling requests on the server and persisting data in a database.

The goal is to gain hands-on experience and confidence before applying these skills in the extension project.

## 🧰 Tech Stack

| Layer | Technology | Role in the project |
| :--- | :--- | :--- |
| **Back end** | FastAPI | Runs the server and handles requests |
| **Database** | SQLite | Stores the study tasks in a lightweight local file |
| **Structure** | HTML | Defines the content of the pages |
| **Style** | CSS | Shapes the look of the interface |
| **Interaction** | JavaScript | Responds to the user's actions |

## 🚀 Quick Start

You will need [uv](https://docs.astral.sh/uv/) installed to manage the Python environment and dependencies. SQLite requires no separate database server.

From the project's root folder, start the development server:

```bash
uv run fastapi dev
```

Then open **http://localhost:8000** in your browser. The development server reloads automatically when you change the code, and the interactive API documentation is available at **http://localhost:8000/docs**.

## ☁️ Deploy

The application can be published with [FastAPI Cloud](https://fastapicloud.com). Sign up, log in and run:

```bash
uv run fastapi deploy
```

> [!NOTE]
> SQLite saves data in a local file. Before relying on a deployed version, check that your hosting environment keeps that file between restarts and new deployments.

## 📂 Project Structure

```text
.
├── main.py           # FastAPI application
└── pyproject.toml    # Project dependencies
```

## 📚 Learn More

- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [FastAPI Cloud](https://fastapicloud.com)
- [SQLite Documentation](https://www.sqlite.org/docs.html)

---

<div align="center">

Developed by Dom Henrique.

</div>
