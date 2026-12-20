const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const apiRoutes = require('./routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security headers (Helmet sets sensible defaults like X-Content-Type-Options).
app.use(helmet());

// Deployment platforms often terminate TLS before traffic reaches Node.
app.set('trust proxy', 1);

// CORS is restricted to known frontend origins.
app.use(
  cors({
    origin: env.ALLOWED_ORIGINS,
    credentials: false
  })
);

// Limit body size to prevent oversized payload abuse.
app.use(express.json({ limit: '25kb' }));

// Gentle global rate limit for the whole API.
const globalLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.'
  }
});
app.use('/api', globalLimiter);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Teqwa API is running.',
    health: '/api/health'
  });
});

app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
