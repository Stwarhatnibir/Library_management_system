const Book = require("../models/Book");

//Add a new book
exports.addBook = async (req, res) => {
  try {
    const { title, author, category, quantity } = req.body;
    const book = new Book({
      title,
      author,
      category,
      quantity,
    });
    await book.save();
    res.status(201).json({
      message: "Book added successfully",
      book,
    });
  } catch (error) {
    console.error("AUTH ERROR:", error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Get all books
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    if (books.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(books);
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Get book by ID
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Failed to get book", error });
  }
};

// Update book

exports.updateBook = async (req, res) => {
  try {
    const updateBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updateBook) {
      return res.status(404).json({ message: "Book not Found" });
    }
    res.status(200).json({ message: "Book updated successfully", updateBook });
  } catch (error) {
    res.status(500).json({ message: "Fail to update book", error });
  }
};

//delete book
exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not Found" });
    }
    res.status(200).json({ message: " Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete book", error });
  }
};
