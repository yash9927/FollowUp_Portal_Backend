class AppError extends Error {
  /**
   * @param {string} message
   * @param {number} statusCode
   * @param {string|null} detailMessage
   */
  constructor(message, statusCode = 400, detailMessage = null) {
    super(message);
    this.statusCode = statusCode;
    this.detailMessage = detailMessage;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = { AppError };
