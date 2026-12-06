
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  let statusCode = err.statusCode || err.status || 500;
  let message = "Internal Server Error";

  // Oversized request body
  if (err.type === "entity.too.large") {
    statusCode = 413;
    message = "Request body is too large. Maximum allowed size is 10KB.";
  }

  // Invalid JSON
  else if (err instanceof SyntaxError && err.status === 400) {
    statusCode = 400;
    message = "Invalid JSON request body";
  }

  // MongoDB duplicate key error
  else if (err.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists";
  }

  // Mongoose validation error
  else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Database validation failed";
  }

  // Invalid MongoDB ID
  else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier";
  }

  // Other known client errors
  else if (statusCode >= 400 && statusCode < 500) {
    message = err.message || "Request could not be processed";
  }

  // Do not expose internal server errors
  else {
    statusCode = 500;
    message = "Internal Server Error";
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;
