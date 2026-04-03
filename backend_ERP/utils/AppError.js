export class AppError extends Error {
    constructor(message, statusCode) {
        super(message);

        this.statusCode = statusCode;
        this.success = false;

        // optional: mark operational error
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}
