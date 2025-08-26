import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { errorMiddleware, requestLog } from '../core/http';
import api from '../infrastructure/http/routes';
import { env } from '../config/env';

const app = express();

// security + basics
app.use(
  helmet.contentSecurityPolicy({
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "img-src": ["'self'", "data:", "https:"],
      "script-src": ["'self'", "'unsafe-inline'"], // remove 'unsafe-inline' once you inline nothing
      "style-src": ["'self'", "'unsafe-inline'"],
      "connect-src": ["'self'"],
    },
  }),
);

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(express.json({ limit: '1mb' }));
app.use(requestLog);

// routes
app.use('/api', api);

// 404 fallback for unmatched routes
app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } }));

if (env.nodeEnv === 'production') {
  app.set('trust proxy', 1); // if behind a proxy/load balancer
  app.use(helmet.hsts({ maxAge: 15552000 })); // 180 days
}


// global error handler (must be last)
app.use(errorMiddleware);

export default app;
