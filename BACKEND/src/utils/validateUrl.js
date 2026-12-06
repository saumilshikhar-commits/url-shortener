
const validateUrl = (url) => {
  // 1. Check whether input is a string
  if (typeof url !== "string") {
    return {
      isValid: false,
      message: "URL must be a string",
    };
  }

  // 2. Remove unnecessary spaces
  const trimmedUrl = url.trim();

  // 3. Check for empty input
  if (!trimmedUrl) {
    return {
      isValid: false,
      message: "Please provide a URL",
    };
  }

  // 4. Parse and validate the URL
  let parsedUrl;

  try {
    parsedUrl = new URL(trimmedUrl);
  } catch {
    return {
      isValid: false,
      message: "Please provide a valid URL",
    };
  }

  // 5. Allow only HTTP and HTTPS
  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return {
      isValid: false,
      message: "Only HTTP and HTTPS URLs are allowed",
    };
  }

  // 6. Reject URLs containing embedded credentials
  if (parsedUrl.username || parsedUrl.password) {
    return {
      isValid: false,
      message: "URLs containing usernames or passwords are not allowed",
    };
  }

  // 7. Return the validated URL
  return {
    isValid: true,
    normalizedUrl: parsedUrl.href,
  };
};

export default validateUrl;
