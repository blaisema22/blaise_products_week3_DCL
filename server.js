import express from 'express';
import dotenv from 'dotenv';
import userautherRoutes from './routes/userautherRoutes.js';
import productRoutes from './routes/productRoutes.js';

import { db } from './config/db.js';

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
    res.send('Welcome to my page');
});

// Test database connection
db.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to database successfully');
        connection.release(); // Release the connection back to the pool
    }
});

// Routes
app.use('/api/user', userautherRoutes);
app.use('/api/products', productRoutes);

// Port configuration
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});