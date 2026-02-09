import { AppError } from "./AppError";

export interface ValidationErrorDetail {
  field: string;
  message: string;
}

export class ValidationError extends AppError {
  constructor(
    message: string,
    public errors: ValidationErrorDetail[],
  ) {
    super(message, 400);
    this.name = "ValidationError";
  }
}
