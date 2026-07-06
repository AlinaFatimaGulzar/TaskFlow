// Central Error Handler Middleware
const errorHandler = (err, req, res, next) => {
  console.error("💥 Backend Error Caught:", err.message);

  // Agar error ka status code pehle se set nahi hai, to default 500 (Server Error) rakhein
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error! 🛑",
    // Development mode mein error ki details (stack trace) dikhayenge, production mein nahi
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};

module.exports = errorHandler;