const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');
const cors = require('cors');
require('dotenv').config();

// Use Google DNS for MongoDB Atlas SRV resolution
dns.setServers(['8.8.8.8', '8.8.4.4']);

const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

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

// MongoDB Connection (non-blocking - server starts even if DB is down)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🍃 mongo db has been connected successfully'))
  .catch((err) => {
    console.error('❌ Database Connection Error:', err.message);
    console.log('⚠️ Server is running but database is not connected');
  });