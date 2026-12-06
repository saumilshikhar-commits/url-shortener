
const validateShortCode = (shortCode) => {
  // Custom short code is optional
  if (shortCode === undefined || shortCode === null || shortCode === "") {
    return {
      isValid: true,
      normalizedCode: null,
    };
  }

  // Check whether input is a string
  if (typeof shortCode !== "string") {
    return {
      isValid: false,
      message: "Custom short code must be a string",
    };
  }

  // Remove surrounding spaces and convert to lowercase
  const normalizedCode = shortCode.trim().toLowerCase();

  // Check minimum and maximum length
  if (normalizedCode.length < 3 || normalizedCode.length > 30) {
    return {
      isValid: false,
      message: "Custom short code must be between 3 and 30 characters",
    };
  }

  // Allow only letters, numbers, hyphens and underscores
  const validFormat = /^[a-z0-9_-]+$/;

  if (!validFormat.test(normalizedCode)) {
    return {
      isValid: false,
      message: "Custom short code can only contain letters, numbers, hyphens and underscores",
    };
  }

  // Prevent reserved application routes
  const reservedCodes = ["api", "favicon"];

  if (reservedCodes.includes(normalizedCode)) {
    return {
      isValid: false,
      message: "This short code is reserved and cannot be used",
    };
  }

  return {
    isValid: true,
    normalizedCode,
  };
};

export default validateShortCode;
