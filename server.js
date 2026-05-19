require('dotenv').config();
const express = require('express');
const connectDB = require('./db/connection');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Digital Bookshelf API is running 📚' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});