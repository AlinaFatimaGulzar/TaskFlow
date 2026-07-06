const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');
require('dotenv').config();

// Use Google DNS for MongoDB Atlas SRV resolution
dns.setServers(['8.8.8.8', '8.8.4.4']);

const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorMiddleware');

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🍃 mongo db has been connected successfully'))
  .catch((err) => {
    console.error('❌ Database Connection Error:', err.message);
    process.exit(1);
  });

// Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('TaskFlow Backend MVC architecture is fully active! 🏗️');
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running beautifully on port ${PORT}`);
});