    const express = require('express');
    const dotenv = require('dotenv'); // For environment variables
    const connectDB = require('./db'); // Your database connection file

    // Load environment variables
    dotenv.config();

    // Connect to the database
    connectDB();

    const app = express();

    // Middleware (e.g., for parsing JSON requests)
    app.use(express.json());

    // Define your routes here
    app.get('/', (req, res) => {
        res.send('API is running...');
    });

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));