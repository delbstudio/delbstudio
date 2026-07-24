import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Server startup timestamp for uptime tracking
const startTime = Date.now();

// Health Check Endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'UP',
    uptime: (Date.now() - startTime) / 1000,
    timestamp: new Date().toISOString(),
    message: 'Welcome to DELB Studio Server API. Everything is running smoothly!'
  });
});

// Sample API resource route
app.get('/api/hello', (_req: Request, res: Response) => {
  res.status(200).json({
    message: 'Hello from the DELB Studio backend!'
  });
});

// Fallback route for undefined resources
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Resource not found' });
});

// Global error handler middleware
app.use((err: Error, _req: Request, res: Response, _next: express.NextFunction) => {
  console.error('Unhandled Error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Bind server to port
app.listen(PORT, () => {
  console.log(`[Server] DELB Studio API server successfully running on port ${PORT}`);
  console.log(`[Server] Health check available at http://localhost:${PORT}/api/health`);
});
