// backend/routes/bookRoutes.js
import express from "express";
import Book from "../models/Book.js";
const router = express.Router();
// ➕ Create a new book
router.post("/", async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;
    if (!title || !author || !genre) {
      return res.status(400).json({ message: "Title, author, and genre are required." });
    }
    const book = new Book({ title, author, genre, price, stock, publishedYear });
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// 📚 Get all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// ✏️ Update book
router.put("/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedBook);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// 🗑️ Delete book
router.delete("/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
export default router;