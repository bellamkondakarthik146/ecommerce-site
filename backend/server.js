const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(express.json());

// CORS
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', authRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Server is Running!');
});

// Start Server
app.listen(5000, () => {
  console.log('✅ Server running on port 5000');
});