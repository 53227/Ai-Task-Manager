# Task Manager

A beginner-friendly full-stack task manager built with **HTML**, **CSS**, **Vanilla JavaScript**, and **Node.js Express**. Tasks are stored in memory on the server.

## Features

- **Add task** – Enter text and click "Add Task"
- **Mark complete** – Check the checkbox to toggle completion
- **Delete task** – Click "Delete" on any task
- **Persist in memory** – Tasks stay while the server is running (resets on restart)

## Project structure

```
Ai-task-manager/
├── public/
│   ├── index.html      # Main HTML page
│   ├── css/
│   │   └── style.css   # Styles
│   └── js/
│       └── app.js      # Frontend logic (fetch API)
├── server.js           # Express server + API
├── package.json
└── README.md
```

## Setup and run

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the server**

   ```bash
   npm start
   ```

3. **Open in browser**

   Go to [http://localhost:3000](http://localhost:3000)

## API (for reference)

| Method | Endpoint                  | Description        |
|--------|---------------------------|--------------------|
| GET    | `/api/tasks`              | Get all tasks      |
| POST   | `/api/tasks`              | Add task (body: `{ "text": "..." }`) |
| PATCH  | `/api/tasks/:id/complete` | Toggle complete    |
| DELETE | `/api/tasks/:id`          | Delete task        |

## Tech stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (no frameworks)
- **Backend:** Node.js, Express
- **Storage:** In-memory array (no database)
