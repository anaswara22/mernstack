import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? "bg-dark text-light min-vh-100" : "bg-light text-dark min-vh-100"}>
      <div className="container py-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">📚 Book Inventory</h1>
          <button className="btn btn-outline-secondary" onClick={toggleDarkMode}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Add Book Form */}
        <div
          className="card shadow-sm p-3 mb-4 rounded-3"
          style={{ backgroundColor: "grey" }} // slightly off-white
>
        <AddBookForm />
        </div>

      {/* Book List */}
      <BookList />

        {/* Toast notifications */}
        <ToastContainer position="top-center" autoClose={2000} />
      </div>
    </div>
  );
}

export default App;
