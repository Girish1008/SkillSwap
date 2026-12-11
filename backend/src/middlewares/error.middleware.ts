import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/apiError.js';
import { env } from '../config/env.js';

export function errorHandler(
  err: Error | ApiError,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let errors: unknown[] | undefined;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if ('code' in err && typeof (err as { code: unknown }).code === 'string') {
    // Handle Prisma Specific Error Codes
    const prismaError = err as { code: string; meta?: { target?: string[] } };
    if (prismaError.code === 'P2002') {
      statusCode = 409;
      const target = prismaError.meta?.target?.join(', ') || 'field';
      message = `A record with this ${target} already exists.`;
    } else if (prismaError.code === 'P2025') {
      statusCode = 404;
      message = 'Requested record was not found.';
    }
  } else if (err.name === 'SyntaxError') {
    statusCode = 400;
    message = 'Malformed JSON body syntax';
  }

  if (statusCode === 500 && env.NODE_ENV !== 'test') {
    console.error('💥 Unhandled Server Exception:', err);
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(errors && errors.length > 0 ? { errors } : {}),
    ...(env.NODE_ENV === 'development' && statusCode === 500 ? { stack: err.stack } : {})
  });
}
