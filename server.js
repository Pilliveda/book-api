const express = require('express');
const {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook,
    bookEmitter
} = require('./services/bookService');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Book Management API' });
});

// Get all books
app.get('/books', async (req, res) => {
    try {
        const books = await getAllBooks();
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: 'Error retrieving books' });
    }
});

// Get a single book
app.get('/books/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const book = await getBookById(id);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.json(book);
    } catch (err) {
        res.status(500).json({ message: 'Error retrieving book' });
    }
});

// Add a new book
app.post('/books', async (req, res) => {
    try {
        const { title, author } = req.body;
        if (!title || !author) {
            return res.status(400).json({ message: 'Title and author are required' });
        }

        const newBook = { id: Date.now(), title, author };
        await addBook(newBook);
        res.status(201).json(newBook);
    } catch (err) {
        res.status(500).json({ message: 'Error adding book' });
    }
});

// Update a book
app.put('/books/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const updated = await updateBook(id, req.body);
        if (!updated) return res.status(404).json({ message: 'Book not found' });
        res.json({ message: 'Book updated' });
    } catch (err) {
        res.status(500).json({ message: 'Error updating book' });
    }
});

// Delete a book
app.delete('/books/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const deleted = await deleteBook(id);
        if (!deleted) return res.status(404).json({ message: 'Book not found' });
        res.json({ message: 'Book deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting book' });
    }
});

// Event listeners
bookEmitter.on('bookAdded', (book) => {
    console.log(`📚 Book Added: ${book.title}`);
});

bookEmitter.on('bookUpdated', (book) => {
    console.log(`✏️ Book Updated: ${book.title}`);
});

bookEmitter.on('bookDeleted', (book) => {
    console.log(`🗑️ Book Deleted: ${book.title}`);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
