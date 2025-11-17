const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(__dirname)); // Serve from root

// Routes - Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/buy', (req, res) => {
    res.sendFile(path.join(__dirname, 'buy.html'));
});

app.get('/sell', (req, res) => {
    res.sendFile(path.join(__dirname, 'sell.html'));
});

// API Routes - SIMPLE VERSION (No file writing)
app.get('/api/books', (req, res) => {
    // Return empty array or demo data
    res.json([
        {
            id: 1,
            studentName: "Demo Student",
            schoolName: "Demo School", 
            className: "10",
            classRoom: "A",
            bookName: "Mathematics Book",
            medium: "English",
            price: "200",
            phoneNumber: "9876543210",
            bookDescription: "Good condition, barely used",
            photos: []
        }
    ]);
});

app.post('/api/books', (req, res) => {
    // Just return success - no file saving
    console.log('Book data received:', req.body);
    res.json({ 
        success: true, 
        message: 'Book listing received successfully!' 
    });
});

// Health check route (important for Render)
app.get('/health', (req, res) => {
    res.json({ status: 'OK', server: 'STUDENTSHELF' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 STUDENTSHELF server running on port ${PORT}`);
});