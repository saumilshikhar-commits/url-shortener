
const validateExpiration = (expiresAt) => {
  // Expiration is optional
  if (
    expiresAt === undefined ||
    expiresAt === null ||
    expiresAt === ""
  ) {
    return {
      isValid: true,
      expirationDate: null,
    };
  }

  // Expiration must be a string
  if (typeof expiresAt !== "string") {
    return {
      isValid: false,
      message: "Expiration date must be a string",
    };
  }

  // Require an ISO 8601 date with timezone
  const isoFormat =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

  if (!isoFormat.test(expiresAt)) {
    return {
      isValid: false,
      message: "Please provide an ISO 8601 date with timezone",
    };
  }

  // Convert input into a JavaScript Date
// Validate the actual calendar date
const [year, month, day] = expiresAt
  .slice(0, 10)
  .split("-")
  .map(Number);

const isLeapYear =
  year % 4 === 0 &&
  (year % 100 !== 0 || year % 400 === 0);

const daysInMonth = [
  31,
  isLeapYear ? 29 : 28,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31,
][month - 1];

if (!daysInMonth || day < 1 || day > daysInMonth) {
  return {
    isValid: false,
    message: "Please provide a valid expiration date",
  };
}

  const expirationDate = new Date(expiresAt);

  // Check whether the date is valid
  if (Number.isNaN(expirationDate.getTime())) {
    return {
      isValid: false,
      message: "Please provide a valid expiration date",
    };
  }

  // Expiration must be in the future
  if (expirationDate <= new Date()) {
    return {
      isValid: false,
      message: "Expiration date must be in the future",
    };
  }

  return {
    isValid: true,
    expirationDate,
  };
};

export default validateExpiration;
