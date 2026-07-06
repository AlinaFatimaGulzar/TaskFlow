const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // 1. JWT Import kiya

// @desc    Register a new user (Signup)
const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Authenticate user & get token (Login)
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check karein ke kya user database mein maujood hai
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Galat Email ya Password!' });
    }

    // 2. Password match karein (Bcrypt plain password ko database wale hash se compare karega)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Galat Email ya Password!' });
    }

    // 3. Agar sab sahi hai, to JWT Token generate karein
    // Payload mein hum sirf user ki ID rukh rahe hain, aur token 30 din mein expire ho jayega
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });

    res.status(200).json({
      success: true,
      message: 'Login successful! Welcome back ✨',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        token: token // Yeh raha user ka secure wristband!
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Login nahi ho saka',
      error: error.message
    });
  }
};

module.exports = { signupUser, loginUser }; // 4. Dono export kiye