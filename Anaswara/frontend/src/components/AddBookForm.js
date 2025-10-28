import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
function AddBookForm() {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.author || !formData.genre) {
      toast.warning("Please fill all required fields ✏️");
      return;
    }
    try {
      await axiosInstance.post("/books", formData);
      toast.success("✅ Book added successfully!");
      setFormData({
        title: "",
        author: "",
        genre: "",
        price: "",
        stock: "",
        publishedYear: "",
      });
      window.dispatchEvent(new Event("bookUpdated")); // refresh list
    } catch (error) {
      toast.error("❌ Error adding book: " + (error.response?.data?.message || error.message));
    }
  };
  return (
    <form
      className="card card-body border-0 shadow-sm mb-4 p-4 rounded-4 bg-white"
      onSubmit={handleSubmit}
    >
      <h4 className="mb-3 text-primary">➕ Add a New Book</h4>
      <div className="row">
        <div className="col-md-4 mb-3">
          <input
            type="text"
            name="title"
            value={formData.title}
            placeholder="Title *"
            className="form-control form-control-lg"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4 mb-3">
          <input
            type="text"
            name="author"
            value={formData.author}
            placeholder="Author *"
            className="form-control form-control-lg"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4 mb-3">
          <input
            type="text"
            name="genre"
            value={formData.genre}
            placeholder="Genre *"
            className="form-control form-control-lg"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3 mb-3">
          <input
            type="number"
            name="price"
            value={formData.price}
            placeholder="Price"
            className="form-control form-control-lg"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3 mb-3">
          <input
            type="number"
            name="stock"
            value={formData.stock}
            placeholder="Stock"
            className="form-control form-control-lg"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3 mb-3">
          <input
            type="number"
            name="publishedYear"
            value={formData.publishedYear}
            placeholder="Published Year"
            className="form-control form-control-lg"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3 mb-3 d-flex align-items-end">
          <button type="submit" className="btn btn-primary btn-lg w-100 rounded-3">
            Add Book
          </button>
        </div>
      </div>
    </form>
  );
}
export default AddBookForm;