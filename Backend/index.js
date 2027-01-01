
const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('GadgetGrid backend is running');
});

// Routes
app.use('https://gadgetgrid-1.onrender.com/api/auth', require('./routes/authRoutes.js'));
app.use('https://gadgetgrid-1.onrender.com/api/products', require('./routes/productRoutes.js'));
app.use('https://gadgetgrid-1.onrender.com/api/orders', require('./routes/orderRoutes.js'));
app.use('https://gadgetgrid-1.onrender.com/api/payment', require('./routes/paymentRoutes.js'));
app.use('https://gadgetgrid-1.onrender.com/api/analytics', require('./routes/analyticsRoutes.js'));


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