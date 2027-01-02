const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const normalizeOrigin = (value) => {
  try {
    return new URL(value.trim()).origin;
  } catch {
    return null;
  }
};

const allowedOrigins = new Set([
  'http://localhost:3000',
  'https://gadgetgrid-2.onrender.com',
  'https://gadgetgrid-1.onrender.com',
  normalizeOrigin(process.env.FRONTEND_URL)
].filter(Boolean));

app.use(cors({
  origin: (origin, callback) => {
    // Allow server-to-server requests and tools that do not send an Origin header.
    if (!origin || allowedOrigins.has(normalizeOrigin(origin))) {
      callback(null, true);
    } else {
      console.warn(`Blocked CORS origin: ${origin}`);
      callback(null, false);
    }
  }
}));
app.use(express.json());


app.get('/', (req, res) => {
    res.send('GadgetGrid backend is running');
});

// Routes
app.use('/api/auth', require('./routes/authRoutes.js'));
app.use('/api/products', require('./routes/productRoutes.js'));
app.use('/api/orders', require('./routes/orderRoutes.js'));
app.use('/api/payment', require('./routes/paymentRoutes.js'));
app.use('/api/analytics', require('./routes/analyticsRoutes.js'));
app.use('/api/dashboard/summary', require('./routes/analyticsRoutes.js'));


if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frotend/build')));
  
  app.use((req, res) => {
    res.sendFile(path.resolve(__dirname, '../frotend/build/index.html'));
  });
} else {
  app.get('/', (req, res) => res.send('GadgetGrid backend is running'));
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));