import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { Catch, HttpException, HttpStatus, Logger } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ZodValidationException } from 'nestjs-zod';
import { ZodError } from 'zod';

type HttpExceptionResponseBody = {
  message?: string | string[];
  errors?: unknown[];
};

type ZodIssueShape = {
  path: (string | number)[];
  message: string;
};

const ERROR_MESSAGES = {
  internalServerError: 'Internal server error',
  validationFailed: 'Validation failed',
  unknownErrorOccurred: 'Unknown error occurred',
} as const;

const ERROR_CODES = {
  internalServerError: 'INTERNAL_SERVER_ERROR',
  validationError: 'VALIDATION_ERROR',
  httpError: 'HTTP_ERROR',
} as const;

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = ERROR_MESSAGES.internalServerError;
    let code: string = ERROR_CODES.internalServerError;
    let errors: unknown[] = [];

    const requestContext = `${request.method} ${request.originalUrl} (${request.path})`;

    if (exception instanceof ZodValidationException) {
      status = HttpStatus.BAD_REQUEST;
      message = ERROR_MESSAGES.validationFailed;
      code = ERROR_CODES.validationError;
      const zodError = exception.getZodError() as ZodError;
      const issues = zodError.issues as ZodIssueShape[];
      errors = issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else {
        const responseBody = exceptionResponse as HttpExceptionResponseBody;
        message = responseBody.message ?? exception.message;
        errors = responseBody.errors ?? [];
      }

      if (typeof message === 'string' && message.length === 0) {
        message = exception.message;
      }
      code = ERROR_CODES.httpError;
    } else if (exception instanceof ZodError) {
      status = HttpStatus.BAD_REQUEST;
      message = ERROR_MESSAGES.validationFailed;
      code = ERROR_CODES.validationError;
      errors = exception.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
    } else if (exception instanceof Error) {
      message = exception.message;
      this.logger.error(
        `Unhandled error: ${exception.message}`,
        exception.stack,
      );
    } else {
      this.logger.error(ERROR_MESSAGES.unknownErrorOccurred);
    }

    const resolvedMessage = Array.isArray(message)
      ? message.join(', ')
      : message;
    const logLine = `${requestContext} -> ${status} ${code}: ${resolvedMessage}`;

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        logLine,
        exception instanceof Error ? exception.stack : undefined,
      );
    } else {
      this.logger.warn(logLine);
    }

    response.status(status).json({
      statusCode: status,
      message,
      code,
      errors: errors.length > 0 ? errors : undefined,
      timestamp: new Date().toISOString(),
    });
  }
}
