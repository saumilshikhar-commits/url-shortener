
const containsUnsafeKeys = (value) => {
  if (value === null || typeof value !== "object") {
    return false;
  }

  for (const key of Object.keys(value)) {
    // Reject MongoDB operators and potentially dangerous object keys
    if (
      key.startsWith("$") ||
      key.includes(".") ||
      ["__proto__", "prototype", "constructor"].includes(key)
    ) {
      return true;
    }

    // Check nested objects and arrays
    if (containsUnsafeKeys(value[key])) {
      return true;
    }
  }

  return false;
};

const sanitizeInput = (req, res, next) => {
  const unsafeInput =
    containsUnsafeKeys(req.body) ||
    containsUnsafeKeys(req.query) ||
    containsUnsafeKeys(req.params);

  if (unsafeInput) {
    return res.status(400).json({
      success: false,
      message: "Request contains invalid or unsafe input",
    });
  }

  next();
};

export default sanitizeInput;
