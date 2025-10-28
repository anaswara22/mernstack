import React, { useState } from "react";
import { motion } from "framer-motion";
function EditBookModal({ book, onClose, onSave }) {
  const [formData, setFormData] = useState(book);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };
  return (
    <motion.div
      className="modal-backdrop show d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1050,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-4 shadow-lg p-4"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h5 className="mb-3">Edit Book</h5>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            value={formData.title}
            className="form-control mb-2"
            onChange={handleChange}
          />
          <input
            type="text"
            name="author"
            value={formData.author}
            className="form-control mb-2"
            onChange={handleChange}
          />
          <input
            type="text"
            name="genre"
            value={formData.genre}
            className="form-control mb-2"
            onChange={handleChange}
          />
          {/* 🆕 Added new editable fields */}
          <input
            type="number"
            name="price"
            value={formData.price}
            placeholder="Price (₹)"
            className="form-control mb-2"
            onChange={handleChange}
          />
          <input
            type="number"
            name="stock"
            value={formData.stock}
            placeholder="Stock"
            className="form-control mb-2"
            onChange={handleChange}
          />
          <input
            type="number"
            name="publishedYear"
            value={formData.publishedYear}
            placeholder="Published Year"
            className="form-control mb-2"
            onChange={handleChange}
          />
          {/* 🆕 End of added fields */}
          <div className="d-flex justify-content-end gap-2 mt-3">
            <button className="btn btn-secondary" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="btn btn-primary" type="submit">
              Save
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
export default EditBookModal;