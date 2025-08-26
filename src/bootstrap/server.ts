import app from './app';
import { env } from '../config/env';
import { logger } from '../core/logger';

async function main(): Promise<void> {
  app.listen(env.port, () => {
    logger.info(`HTTP server listening on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  logger.error({ err }, 'Fatal startup error');
  process.exit(1);
});
