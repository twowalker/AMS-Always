require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

// --- ROUTES IMPORT ---

const app = express();

// --- MIDDLEWARE ---
app.use(helmet()); 

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// --- ROUTES ---
// Routes Middleware
app.use('/api/auth', authRoutes);

// 1. Health Check
app.get('/', (req, res) => {
  res.status(200).json({ message: "AMS Secure API is running! 🚀" });
});


// 2. Product Routes (No auth needed for fetching products)
app.use('/api/products', productRoutes);

// --- ERROR HANDLING ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ error: 'Something went wrong!' });
});

// --- SERVER START ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  ✅ Server is running on port: ${PORT}
  🔗 URL: http://localhost:${PORT}
  🛡️  Security: Helmet Enabled
  📂 Payment Logic: Isolated in /payment folder
  `);
});