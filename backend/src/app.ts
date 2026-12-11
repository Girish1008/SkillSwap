import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { generalRateLimiter } from './middlewares/rateLimiter.middleware.js';
import { ApiError } from './utils/apiError.js';
import { ApiResponse } from './utils/apiResponse.js';

// Route imports
import { authRoutes } from './modules/auth/auth.routes.js';
import { studentsRoutes } from './modules/students/students.routes.js';
import { skillsRoutes } from './modules/skills/skills.routes.js';
import { matchesRoutes } from './modules/matches/matches.routes.js';
import { learningRequestsRoutes } from './modules/learningRequests/learningRequests.routes.js';
import { swapRequestsRoutes } from './modules/swapRequests/swapRequests.routes.js';
import { sessionsRoutes } from './modules/sessions/sessions.routes.js';
import { reviewsRoutes } from './modules/reviews/reviews.routes.js';
import { notificationsRoutes } from './modules/notifications/notifications.routes.js';
import { adminRoutes } from './modules/admin/admin.routes.js';

export const app = express();

// Trust proxy for rate limiting behind reverse proxy / dev
app.set('trust proxy', 1);

// Permitted CORS configuration
app.use(
  cors({
    origin: [env.CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

// Standard Middlewares
app.use(cookieParser(env.COOKIE_SECRET));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Apply general rate limiter
app.use(generalRateLimiter);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json(
    ApiResponse.success(
      {
        status: 'UP',
        timestamp: new Date().toISOString(),
        service: 'SkillSwap API',
        environment: env.NODE_ENV
      },
      'SkillSwap Backend Service is healthy'
    )
  );
});

// Mount /api/v1 Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/students', studentsRoutes);
app.use('/api/v1/skills', skillsRoutes);
app.use('/api/v1/matches', matchesRoutes);
app.use('/api/v1/learning-requests', learningRequestsRoutes);
app.use('/api/v1/swap-requests', swapRequestsRoutes);
app.use('/api/v1/sessions', sessionsRoutes);
app.use('/api/v1/reviews', reviewsRoutes);
app.use('/api/v1/notifications', notificationsRoutes);
app.use('/api/v1/admin', adminRoutes);

// Catch-all 404 Route Handler
app.use('*', (req, _res, next) => {
  next(ApiError.notFound(`Endpoint ${req.method} ${req.originalUrl} not found on SkillSwap API`));
});

// Centralized Error Handler
app.use(errorHandler);
