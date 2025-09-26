class AppError extends Error {
  constructor(message, statusCode, statusText) {
    super(message); // call built-in Error constructor
    this.statusCode = statusCode;
    this.statusText = statusText;
    this.isOperational = true; // helpful flag to distinguish custom errors
  }

  static create(message, statusCode, statusText) {
    return new AppError(message, statusCode, statusText);
  }
}

module.exports = AppError;
