const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name dena zaroori hai!'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email dena zaroori hai!'],
    unique: true, // Ek email se do accounts nahi ban sakte
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'Password dena zaroori hai!'],
    minlength: [6, 'Password kam az kam 6 characters ka hona chahiye']
  }
}, {
  timestamps: true
});

const User = mongoose.model('User', userSchema);
module.exports = User;