const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBook
} = require("../controllers/bookController");

// Add book
router.post("/books", addBook);

// Get all books
router.get("/books", getBooks);

// Search book (IMPORTANT: must come before :id)
router.get("/books/search", searchBook);

// Get book by ID
router.get("/books/:id", getBookById);

// Update book
router.put("/books/:id", updateBook);

// Delete book
router.delete("/books/:id", deleteBook);

module.exports = router;