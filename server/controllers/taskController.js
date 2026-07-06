const Task = require('../models/taskModel'); // Jo model kal banaya tha usay import kiya

// 1. Create Task (Database mein naya task save karne ke liye)
// Route: POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    // .create() Mongoose ka method hai jo direct Atlas par data insert karta hai
    const newTask = await Task.create({
      title,
      description,
      status,
      dueDate
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully in MongoDB! 🍃',
      data: newTask
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Task create nahi ho saka',
      error: error.message
    });
  }
};

// 2. Get All Tasks (Database se saare tasks nikalne ke liye)
// Route: GET /api/tasks
const getTasks = async (req, res) => {
  try {
    // .find() saare documents le aata hai, .sort() naye tasks ko sabse upar rakhta hai
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Tasks fetch nahi ho sakay',
      error: error.message
    });
  }
};

module.exports = {
  createTask,
  getTasks
};