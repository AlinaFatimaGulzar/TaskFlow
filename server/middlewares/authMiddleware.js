const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
  let token;

  // 1. Check karein ke kya request headers mein Authorization token aaya hai aur woh 'Bearer' se shuru ho raha hai
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Token nikalen (e.g., "Bearer eyJhbGci...") -> split karke sirf token string uthayenge
      token = req.headers.authorization.split(' ')[1];

      // 2. Token ko apni Secret Key se verify karein
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Token se User ID nikal kar database se user dhoondein (aur password chord kar baqi data request mein attach kar dein)
      req.user = await User.findById(decoded.id).select('-password');

      // Sab theek hai? To agle step (controller) par jaane dein
      next();
    } catch (error) {
      res.status(401).json({
        success: false,
        message: 'Not authorized, token verify nahi ho saka!'
      });
    }
  }

  // Agar token hi na bheja gaya ho
  if (!token) {
    res.status(401).json({
      success: false,
      message: 'Not authorized, koi token nahi mila!'
    });
  }
};

module.exports = { protect };