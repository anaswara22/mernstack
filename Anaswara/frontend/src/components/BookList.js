import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import EditBookModal from "./EditBookModal";
import DeletePopup from "./DeletePopup";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";

function BookList() {
  const [books, setBooks] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [editBook, setEditBook] = useState(null);
  const [deleteBook, setDeleteBook] = useState(null);

  // Fetch books from API
  const fetchBooks = async () => {
    try {
      const res = await axiosInstance.get("/books");
      setBooks(res.data);
      setFiltered(res.data);
    } catch (err) {
      toast.error("Failed to load books ❌");
    }
  };

  useEffect(() => {
    fetchBooks();
    window.addEventListener("bookUpdated", fetchBooks);
    return () => window.removeEventListener("bookUpdated", fetchBooks);
  }, []);

  // Search & filter logic
  const handleSearch = (value) => {
    setSearch(value);
    filterBooks(value, genreFilter);
  };

  const handleFilter = (genre) => {
    setGenreFilter(genre);
    filterBooks(search, genre);
  };

  const filterBooks = (searchTerm, genre) => {
    let result = books;
    if (searchTerm) {
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (genre) {
      result = result.filter((b) => b.genre.toLowerCase() === genre.toLowerCase());
    }
    setFiltered(result);
  };

  const totalBooks = books.length;
  const outOfStock = books.filter((b) => b.stock === 0).length;

  // Handle edit and delete
  const handleEdit = async (updatedBook) => {
    try {
      await axiosInstance.put(`/books/${updatedBook._id}`, updatedBook);
      toast.success("✅ Book updated successfully!");
      setEditBook(null);
      fetchBooks();
    } catch (error) {
      toast.error("Error updating book ❌");
    }
  };

  const handleDelete = async (bookId) => {
    try {
      await axiosInstance.delete(`/books/${bookId}`);
      toast.success("🗑️ Book deleted successfully!");
      setDeleteBook(null);
      fetchBooks();
    } catch (error) {
      toast.error("Error deleting book ❌");
    }
  };

  return (
    <motion.div
      className="card card-body shadow-sm mt-4 border-0 rounded-4"
      style={{ backgroundColor: "grey" }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Search + Filter + Stats */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <div>
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search by title or author"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: "250px" }}
          />
        </div>
        <div>
          <select
            className="form-select"
            value={genreFilter}
            onChange={(e) => handleFilter(e.target.value)}
            style={{ width: "200px" }}
          >
            <option value="">All Genres</option>
            {[...new Set(books.map((b) => b.genre))].map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div className="text-end">
          <strong>Total Books:</strong> {totalBooks} <br />
          <strong>Out of Stock:</strong>{" "}
          <span className="text-danger fw-bold">{outOfStock}</span>
        </div>
      </div>

      {/* Book Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-primary">
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Year</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.length ? (
                filtered.map((book) => (
                  <motion.tr
                    key={book._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.genre}</td>
                    <td>₹{book.price}</td>
                    <td className={book.stock === 0 ? "text-danger fw-bold" : ""}>
                      {book.stock}
                    </td>
                    <td>{book.publishedYear}</td>
                    <td className="text-center">
                     <button
                     className="btn btn-sm btn-custom-edit me-2"
                     onClick={() => setEditBook(book)}
                    >   
                     ✏️ Edit
                    </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => setDeleteBook(book)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-4">
                    No books found 😕
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editBook && (
        <EditBookModal
          book={editBook}
          onClose={() => setEditBook(null)}
          onSave={handleEdit}
        />
      )}

      {/* Delete Confirmation Popup */}
      {deleteBook && (
        <DeletePopup
          book={deleteBook}
          onClose={() => setDeleteBook(null)}
          onConfirm={() => handleDelete(deleteBook._id)}
        />
      )}
    </motion.div>
  );
}

export default BookList;
