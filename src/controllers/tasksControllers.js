const Task = require('../models/tasks');

// Only these fields may come from the client. This prevents changing user_id
// or _id by sending a manipulated body (mass assignment).
const ALLOWED_FIELDS = ['title', 'description', 'status', 'due_date', 'exercises', 'image', 'favorite', 'scheduled_dates'];

const filterFields = (body = {}) => {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) data[field] = body[field];
  }
  return data;
};

// Common errors: validation (400) and invalid ID format (400).
const handleError = (res, error, message) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: true, message: error.message.replace(/^[A-Za-z]+ validation failed: /, '') });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ error: true, message: 'Invalid id' });
  }
  res.status(500).json({ error: true, message });
};

// POST /app/tasks  (Create)
exports.createTask = async (req, res) => {
  try {
    const newTask = new Task({ ...filterFields(req.body), user_id: req.user.id });
    await newTask.save();
    res.status(201).json({ message: 'Task created successfully', task: newTask });
  } catch (error) {
    handleError(res, error, 'Error creating task');
  }
};

// GET /app/tasks (Read) - only the authenticated user's tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user_id: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    handleError(res, error, 'Error retrieving tasks');
  }
};

// PUT /app/tasks/:id  (Update)
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user_id: req.user.id }, // ownership validation
      filterFields(req.body),
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task updated', task });
  } catch (error) {
    handleError(res, error, 'Error updating task');
  }
};

// DELETE /app/tasks/:id  (Delete)
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user_id: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    handleError(res, error, 'Error deleting task');
  }
};
