import 'dotenv/config';
import app from './app.js';
import { onRequest } from 'firebase-functions/v2/https';

const PORT = process.env.PORT || 3000;

// FOR LOCAL DEVELOPMENT
if (process.env.NODE_ENV !== 'production' && !process.env.FUNCTIONS_EMULATOR && !process.env.FIREBASE_CONFIG) {
  const server = app.listen(PORT, () => {
    console.log(`Finance Backend Service listening on port ${PORT}`);
    console.log(`Try a health check: http://localhost:${PORT}/api/health`);
    console.log('');
    console.log('Seed users installed:');
    console.log('1 -> admin_user');
    console.log('2 -> analyst_user');
    console.log('3 -> viewer_user');
    console.log('');
    console.log('To authenticate requests, send header: X-User-Id: <id>');
  });

  // Graceful shutdown handling
  process.on('SIGINT', () => {
    console.log('Shutting down securely...');
    server.close(() => {
      process.exit(0);
    });
  });
}

// FOR FIREBASE DEPLOYMENT
export const api = onRequest({
  memory: '256MiB',
  region: 'us-central1'
}, app);
