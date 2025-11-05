// server.js
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

// Import Routes
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// ==== CONFIG (Hardcoded) ====
const PORT = 5000;
const MONGO_URI = "mongodb://127.0.0.1:27017/rajenterprise";
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";
const RATE_LIMIT_MINUTES = 1;
const RATE_LIMIT_MAX = 50;

// ==== MIDDLEWARE ====
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Apply rate limiting
const limiter = rateLimit({
  windowMs: RATE_LIMIT_MINUTES * 60 * 1000,
  max: RATE_LIMIT_MAX,
  message: "Too many requests. Please try again later."
});
app.use(limiter);

// ==== STATIC FRONTEND FILES ====
app.use(express.static(path.join(__dirname, 'public')));

// ==== ROUTES ====
app.use(publicRoutes);
app.use(adminRoutes(ADMIN_USER, ADMIN_PASS));

// ==== FALLBACK ROUTE - COMMENTED OUT FOR NOW ====
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public/index.html'));
// });

// ==== MONGODB CONNECTION ====
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));

// ==== START SERVER ====
app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
});