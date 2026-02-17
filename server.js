const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

// Serve static files from the public folder (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store for tasks
let tasks = [
  { id: 1, text: 'Learn Node.js', completed: false },
  { id: 2, text: 'Build a task manager', completed: false },
];

let nextId = 3;

// GET /api/tasks - Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// POST /api/tasks - Add a new task
app.post('/api/tasks', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Task text is required' });
  }
  const task = {
    id: nextId++,
    text: text.trim(),
    completed: false,
  };
  tasks.push(task);
  res.status(201).json(task);
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

// PATCH /api/tasks/:id/complete - Toggle task complete
app.patch('/api/tasks/:id/complete', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  task.completed = !task.completed;
  res.json(task);
});

app.listen(PORT, () => {
  console.log(`Task Manager server running at http://localhost:${PORT}`);
});
