const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve buy page
app.get('/buy', (req, res) => {
    res.sendFile(path.join(__dirname, 'buy.html'));
});

// Serve sell page
app.get('/sell', (req, res) => {
    res.sendFile(path.join(__dirname, 'sell.html'));
});

// API route to get all books
app.get('/api/books', (req, res) => {
    try {
        const booksData = fs.readFileSync(path.join(__dirname, 'books.json'), 'utf8');
        const books = JSON.parse(booksData);
        res.json(books);
    } catch (error) {
        console.error('Error reading books:', error);
        res.status(500).json({ error: 'Failed to read books data' });
    }
});

// API route to add a new book
app.post('/api/books', (req, res) => {
    try {
        const { title, author, price, description, contact } = req.body;
        
        // Read existing books
        const booksData = fs.readFileSync(path.join(__dirname, 'books.json'), 'utf8');
        const books = JSON.parse(booksData);
        
        // Add new book
        const newBook = {
            id: Date.now().toString(),
            title,
            author,
            price,
            description,
            contact,
            date: new Date().toISOString()
        };
        
        books.push(newBook);
        
        // Save updated books
        fs.writeFileSync(path.join(__dirname, 'books.json'), JSON.stringify(books, null, 2));
        
        res.json({ success: true, book: newBook });
    } catch (error) {
        console.error('Error adding book:', error);
        res.status(500).json({ error: 'Failed to add book' });
    }
});

// API route to delete a book
app.delete('/api/books/:id', (req, res) => {
    try {
        const bookId = req.params.id;
        
        // Read existing books
        const booksData = fs.readFileSync(path.join(__dirname, 'books.json'), 'utf8');
        let books = JSON.parse(booksData);
        
        // Remove book
        books = books.filter(book => book.id !== bookId);
        
        // Save updated books
        fs.writeFileSync(path.join(__dirname, 'books.json'), JSON.stringify(books, null, 2));
        
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({ error: 'Failed to delete book' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});

module.exports = app;
