export class AppError extends Error {
  constructor(public status: number, message: string, public code = 'APP_ERROR') {
    super(message);
    this.name = 'AppError';
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Not Found') {
    super(404, message, 'NOT_FOUND');
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Validation Error') {
    super(400, message, 'VALIDATION_ERROR');
  }
}
