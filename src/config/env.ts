import 'dotenv/config';
import type { SignOptions } from 'jsonwebtoken';

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  logLevel: process.env.LOG_LEVEL ?? 'debug',
  jwt: {
    secret: process.env.JWT_SECRET ?? 'dev-secret',
    expiresIn: (process.env.JWT_EXPIRES_IN ?? '15m') as SignOptions['expiresIn'],
  },
};
