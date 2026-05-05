import express from 'express';
import cors from 'cors';
import path from 'path';
import userRoutes from './routes/user.routes.js';
import recordRoutes from './routes/record.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Guarded Route Registration
const register = (path, router, name) => {
  // ESM / CommonJS Interop: esbuild may wrap the default export in an object
  const handler = router.default || router;
  
  if (typeof handler !== 'function') {
    console.error(`❌ CRITICAL: ${name} is ${typeof handler}. Path: ${path}`);
    throw new TypeError(`${name} must be a function, received ${typeof handler}.`);
  }
  app.use(path, handler);
};

try {
  register('/api/users', userRoutes, 'UserRoutes');
  register('/api/records', recordRoutes, 'RecordRoutes');
  register('/api/dashboard', dashboardRoutes, 'DashboardRoutes');
} catch (e) {
  console.error('💥 FAILED TO INITIALIZE ROUTES:', e.message);
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Finance Server is healthy and running' 
  });
});

// Centralized Error Handling
app.use(errorHandler);

export default app;
