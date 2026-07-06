const Task = require('../models/taskModel');

// 1. Create Task (Sirf logged-in user ke liye save hoga)
const createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    const newTask = await Task.create({
      user: req.user.id, // Middleware se user ki ID utha kar attach kar di!
      title,
      description,
      status,
      dueDate
    });

    res.status(201).json({ success: true, data: newTask });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// 2. Get All Tasks (Sirf is user ke apne tasks lekar aao)
const getTasks = async (req, res) => {
  try {
    // Mongoose ka .find() ab filter karega sirf is specific user ke tasks
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { createTask, getTasks };