import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: { type: String, required: true },
    price: { type: Number },
    stock: { type: Number, default: 0 },
    publishedYear: { type: Number },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;
