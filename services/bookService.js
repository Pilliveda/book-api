const fs = require('fs').promises;
const path = require('path');
const EventEmitter = require('events');

const filePath = path.join(__dirname, '../data/books.json');
const bookEmitter = new EventEmitter();

// Helper: Read books.json
const readBooks = async () => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("❌ Error reading books.json:", err);
        throw err;
    }
};

// Helper: Write to books.json
const writeBooks = async (books) => {
    try {
        await fs.writeFile(filePath, JSON.stringify(books, null, 2));
    } catch (err) {
        console.error("❌ Error writing books.json:", err);
        throw err;
    }
};

// Get all books
const getAllBooks = async () => {
    return await readBooks();
};

// Get one book by ID
const getBookById = async (id) => {
    const books = await readBooks();
    return books.find(book => book.id === id);
};

// Add a book
const addBook = async (book) => {
    const books = await readBooks();
    books.push(book);
    await writeBooks(books);
    bookEmitter.emit('bookAdded', book);
};

// Update a book
const updateBook = async (id, updatedFields) => {
    const books = await readBooks();
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return false;

    books[index] = { ...books[index], ...updatedFields };
    await writeBooks(books);
    bookEmitter.emit('bookUpdated', books[index]);
    return true;
};

// Delete a book
const deleteBook = async (id) => {
    const books = await readBooks();
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return false;

    const deletedBook = books.splice(index, 1)[0];
    await writeBooks(books);
    bookEmitter.emit('bookDeleted', deletedBook);
    return true;
};

module.exports = {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook,
    bookEmitter
};
