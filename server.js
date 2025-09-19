const express = require('express');
const dotenv = require("dotenv").config();  
const mongoose = require('mongoose'); // Already in your db connect, but ensure it's installed
const connectDb = require('./config/connectDb'); // Assuming you place your provided connectDb in config folder
const errorHandler = require('./middleware/errorHandler'); // Your provided errorHandler
const authRoutes = require('./routes/authRoutes'); // We'll create this


const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./docs/swagger.json'); 

const app = express();
const port = process.env.PORT || 5002;

// Middleware to parse JSON bodies
app.use(express.json());


app.use('/api', authRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(express.static('public'));
// Connect to database
connectDb();

// Routes
app.use('/api', authRoutes);
// Global error handler
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});