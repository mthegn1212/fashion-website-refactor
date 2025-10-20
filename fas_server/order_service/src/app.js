const express = require('express');
const cors = require('cors');

const app = express();

// --- Middlewares ---
app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Enable Cross-Origin Resource Sharing

// --- Routes ---
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the Order Service!' });
});

module.exports = app;