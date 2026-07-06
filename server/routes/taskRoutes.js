const express = require('express');
const router = express.Router();
const { createTask, getTasks } = require('../controllers/taskController');

// Mapping routes to controller functions
router.route('/')
  .post(createTask)
  .get(getTasks);

module.exports = router;