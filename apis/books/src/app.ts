import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import pinoHttp from 'pino-http';
import rateLimit from 'express-rate-limit';

import booksRoutes from './routes/books.route';

import { errorHandler } from './middleware/error.middleware';
import { notFoundHandler } from './middleware/not-found.middleware';

const app = express();

app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '1mb' }));

app.use(
  pinoHttp({
    redact: [
      'req.headers.authorization',
      'req.headers.cookie',
    ],
  }),
);

app.use(
  cors({
    origin: process.env.CORS_ORIGINS?.split(',') ?? [
      'http://localhost:3001',
    ],
  }),
);

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
  }),
);

app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
  });
});

app.use(`/api/${process.env.BOOKS_VERSION}/books`, booksRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;