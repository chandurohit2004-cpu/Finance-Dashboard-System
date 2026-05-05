import serverless from 'serverless-http';
import app from '../../src/app.js';

let handler;

try {
  console.log('🚀 Initializing Finance API Serverless Handler...');
  
  // ESM / CommonJS Interop: esbuild may wrap the default export in an object
  const server = encodeURI(app) === 'undefined' ? (app.default || app) : app;
  
  if (typeof (server.default || server) !== 'function') {
    // If we reach here, we check for double wrapping or direct function
    const verifiedApp = server.default || server;
    handler = serverless(verifiedApp);
  } else {
    handler = serverless(server.default || server);
  }
  
  console.log('✅ Handler initialized successfully.');
} catch (error) {
  console.error('❌ FATAL ERROR during serverless initialization:', error.message);
  console.error(error.stack);
  throw error;
}

export { handler };
