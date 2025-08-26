import type { Request, Response, NextFunction, RequestHandler } from 'express';
import { logger } from './logger';

type AsyncHandlerFn = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<unknown> | unknown;

export const asyncHandler = (fn: AsyncHandlerFn): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    void Promise.resolve(fn(req, res, next)).catch(next);
  };
};

interface HttpErrorShape {
  status?: number;
  code?: string;
  message?: string;
}

export const errorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const e = err as HttpErrorShape | undefined;

  const status = typeof e?.status === 'number' ? e!.status : 500;
  const code = e?.code ?? 'INTERNAL';
  const message = typeof e?.message === 'string' ? e!.message : 'Internal Server Error';

  if (status >= 500) {
    logger.error({ err }, 'Unhandled error');
  }
  res.status(status).json({ error: { code, message } });
};

export const requestLog = (req: Request, res: Response, next: NextFunction): void => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number((process.hrtime.bigint() - start) / 1_000_000n);
    logger.info({ method: req.method, path: req.originalUrl, status: res.statusCode, ms });
  });
  next();
};
