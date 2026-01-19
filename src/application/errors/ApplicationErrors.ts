export class ApplicationError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'ApplicationError';
  }
}

export class NotFoundError extends ApplicationError {
  constructor(resource: string, identifier: string) {
    super(404, `${resource} with identifier ${identifier} not found`);
    this.name = 'NotFoundError';
  }
}

export class InvalidDataError extends ApplicationError {
  constructor(message: string) {
    super(400, message);
    this.name = 'InvalidDataError';
  }
}

export class DuplicateResourceError extends ApplicationError {
  constructor(resource: string, field: string, value: string) {
    super(409, `${resource} with ${field} ${value} already exists`);
    this.name = 'DuplicateResourceError';
  }
}

export class UnauthorizedError extends ApplicationError {
  constructor(message: string = 'Unauthorized') {
    super(401, message);
    this.name = 'UnauthorizedError';
  }
}

export class ValidationError extends ApplicationError {
  constructor(public errors: Record<string, string[]>) {
    super(422, 'Validation failed');
    this.name = 'ValidationError';
  }
}
