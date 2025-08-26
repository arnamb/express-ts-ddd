import pino, { type LoggerOptions } from 'pino';
import { env } from '../config/env';

const options: LoggerOptions = {
  level: env.logLevel,
  ...(env.nodeEnv !== 'production' && {
    transport: {
      target: 'pino-pretty',
      options: { colorize: true },
    },
  }),
};

export const logger = pino(options);
