import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, getIsConnected } from './config/db.js';
import marketRoutes from './routes/marketRoutes.js';
import regulatoryRoutes from './routes/regulatoryRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { generalApiLimiter } from './middleware/rateLimiter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: '*', // Allow frontend development & cross-origin requests
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-passcode'],
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// General Rate Limiting
app.use('/api', generalApiLimiter);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'RMT Market Intelligence API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    mongoConnected: getIsConnected(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API Routes
app.use('/api/market', marketRoutes);
app.use('/api/regulatory', regulatoryRoutes);
app.use('/api/inquiries', inquiryRoutes);

// Root fallback for convenience
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Revive Medical Technologies (RMT) — Market Intelligence API',
    endpoints: [
      '/api/health',
      '/api/market/overview',
      '/api/market/categories',
      '/api/market/suppliers',
      '/api/regulatory/drap',
      '/api/regulatory/reference-countries',
      '/api/inquiries',
    ],
  });
});

// 404 & Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Connect DB & Launch Server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`[RMT Server] API listening on http://localhost:${PORT}`);
    console.log(`[RMT Server] Health check: http://localhost:${PORT}/api/health`);
  });
};

startServer();

export default app;
