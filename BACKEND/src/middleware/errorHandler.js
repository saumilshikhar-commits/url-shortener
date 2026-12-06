
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // Default status code
  let statusCode = err.statusCode || 500;

  // Send error response
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

export default errorHandler;
