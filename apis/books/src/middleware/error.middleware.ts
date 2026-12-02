import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';


import { AppError } from '../utils/app-error';

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) return next(error);

  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.issues,
    });
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  req.log?.error({ err: error }, 'Something went wrong on our end. Please refresh the page or try again in a few minutes.');

  return res.status(500).json({
    success: false,
    message: 'Something went wrong on our end. Please refresh the page or try again in a few minutes.',
  });
}