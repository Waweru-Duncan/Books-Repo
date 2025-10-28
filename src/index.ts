import "dotenv/config";
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import userRoutes from './Users/user.route.js'; 
import bookRoutes from './books/book.route.js'; 
import authRoutes from './Auth/auth.route.js'; 

const app = new Hono();

console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ? 'YES' : 'NO');
console.log(' JWT_SECRET value:', process.env.JWT_SECRET ? '***' + process.env.JWT_SECRET.slice(-4) : 'MISSING');
console.log(' PORT:', process.env.PORT || 3000);

// Root endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Hello Hono',
  });
});

// 404 handler
app.notFound((c) => {
  return c.json({
    success: false,
    message: 'Route not found',
    path: c.req.path
  }, 404);
});

// Mount API routes
app.route("/api", userRoutes);
app.route("/api", bookRoutes);
app.route("/api", authRoutes);

const port = Number(process.env.PORT) || 3000;

serve({
  fetch: app.fetch,
  port
}, (info) => {
  console.log(` Server is running on http://localhost:${info.port}`);
  console.log(`    Users: http://localhost:${info.port}/api/users`);
  console.log(`    Books: http://localhost:${info.port}/api/books`);
  console.log(`    Auth: http://localhost:${info.port}/api/auth/register`);
});