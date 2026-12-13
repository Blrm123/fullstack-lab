
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const Book = mongoose.model('Book', new mongoose.Schema({
    title: String, author: String, isbn: String,
    price: Number, description: String, stock: Number
}));

app.get('/api/books', async (req, res) =>
    res.json(await Book.find()));

app.get('/api/books/:id', async (req, res) =>
    res.json(await Book.findById(req.params.id)));

app.post('/api/books', async (req, res) =>
    res.json(await Book.create(req.body)));

app.put('/api/books/:id', async (req, res) =>
    res.json(await Book.findByIdAndUpdate(
        req.params.id, req.body, { new: true })));

app.delete('/api/books/:id', async (req, res) =>
    res.json(await Book.findByIdAndDelete(req.params.id)));

mongoose.connect(process.env.MONGO_URI)
    .then(() => app.listen(5000, () => console.log('Server running')));
