# Role-Based HTML Editor Demo (Froala)

This project is a simple demo showing how to configure a role-based WYSIWYG editor using Froala.
Each user role: **Instructor**, **Student**, and **Commenter**, gets its own toolbar, permissions, and editing capabilities.

Perfect for EdTech platforms, LMS dashboards, or any multi-tenant app that needs dynamic editor behavior.

---

## Features

- **Role-based toolbars** (full, limited, and read-only modes)
- **Dynamic initialisation** editor reloads instantly when the role changes
- **Clean configuration objects** for each user type
- Implementation is lightweight and can be set up easily with a clean configuration

---

## User Roles

| Role       | Editing Level  | Toolbar               | Uploads |
| ---------- | -------------- | --------------------- | ------- |
| Instructor | Full access    | Full toolbar          | Yes     |
| Student    | Limited access | Basic formatting only | No      |
| Commenter  | Read-only      | No toolbar            | No      |

---

## Setup Instructions

1. Clone this repo or copy the files into your project.
2. Make sure you have the Froala CSS + JS CDNs included in `index.html`.
3. Open `index.html` in your browser.
4. Click the role buttons to see the toolbar change instantly.

---