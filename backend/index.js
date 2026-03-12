require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware 
app.use(express.json());

// MongoDB Connection 
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Book Schema & Model [cite: 16, 18]
const bookSchema = new mongoose.Schema({
    title: { type: String, required: true }, // [cite: 18]
    author: { type: String, required: true }, // [cite: 18]
    isbn: { type: String, required: true, unique: true }, // [cite: 18]
    genre: { type: String, required: true }, // [cite: 18]
    publisher: { type: String, required: true }, // [cite: 18]
    publicationYear: Number,
    totalCopies: { type: Number, required: true, min: 0 }, // [cite: 18]
    availableCopies: Number,
    shelfLocation: String,
    bookType: { type: String, enum: ['Reference', 'Circulating'], default: 'Circulating' },
    status: { type: String, default: 'Available' } // [cite: 18]
});

const Book = mongoose.model('Book', bookSchema);

// --- API ENDPOINTS ---

// 1. Add a new book [cite: 18]
app.post('/books', async (req, res) => {
    try {
        const newBook = new Book(req.body);
        const savedBook = await newBook.save();
        res.status(201).json(savedBook); // [cite: 23, 24]
    } catch (error) {
        res.status(400).json({ message: error.message }); // [cite: 25, 26]
    }
});

// 2. Get all books OR Search by title [cite: 18]
app.get('/books', async (req, res) => {
    try {
        const { title } = req.query;
        let books;
        if (title) {
            // Case-insensitive search [cite: 13, 18]
            books = await Book.find({ title: { $regex: title, $options: 'i' } });
        } else {
            books = await Book.find();
        }
        res.status(200).json(books); // [cite: 21, 22]
    } catch (error) {
        res.status(500).json({ message: error.message }); // [cite: 29, 30]
    }
});

// 3. Get book by ID [cite: 18]
app.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: 'Book not found' }); // [cite: 27, 28]
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. Update book details [cite: 11, 18]
app.put('/books/:id', async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBook) return res.status(404).json({ message: 'Book not found' });
        res.status(200).json(updatedBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 5. Delete book record [cite: 12, 18]
app.delete('/books/:id', async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) return res.status(404).json({ message: 'Book not found' });
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Global Error Handling Middleware [cite: 31]
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something went wrong!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));