import 'dotenv/config';

import app from './app';

import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const PORT = Number(process.env.PORT);

async function bootstrap() {
  await mkdir(resolve(process.cwd(), 'data'), {
    recursive: true,
  });

  const server = app.listen(PORT, () => {
    console.log(`Books API running on port ${PORT}`);
  });

  const shutdown = () => {
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

bootstrap().catch((error) => {
  console.error('Failed to start API:', error);
  process.exit(1);
});