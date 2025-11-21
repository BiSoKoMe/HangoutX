import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import routes from './routes';
import { connectDatabase } from './config/database';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Root route
app.get('/', (_req, res) => {
  res.json({
    message: 'HangoutX API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: '/api',
      places: '/api/places',
      auth: '/api/auth',
      bookings: '/api/bookings',
      deals: '/api/deals',
      admin: '/api/admin',
    },
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api', routes);
app.use(errorHandler);

const start = async () => {
  const dbConnected = await connectDatabase();
  if (!dbConnected) {
    console.warn('[server] Warning: Database not connected. API endpoints may not work properly.');
  }
  app.listen(env.port, () => {
    console.log(`[server] running on port ${env.port}`);
    if (!dbConnected) {
      console.warn('[server] To fix: Check your MongoDB connection string and IP whitelist settings.');
    }
  });
};

start();

