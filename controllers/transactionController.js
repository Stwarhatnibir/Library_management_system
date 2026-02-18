const Transaction = require("../models/Transaction");
const Book = require("../models/Book");
const User = require("../models/User");

// Issue book
exports.issueBook = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    const book = await Book.findById(bookId);
    if (!book || book.quantity <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    const transaction = new Transaction({
      user: userId,
      book: bookId,
      issueDate: new Date(),
    });

    await transaction.save();

    book.quantity -= 1;
    await book.save();

    res.status(201).json({
      message: "Book issued successfully",
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to issue book", error });
  }
};

// Return book
exports.returnBook = async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction =
      await Transaction.findById(transactionId).populate("book");
    if (!transaction || transaction.returnDate) {
      return res.status(400).json({ message: "Invalid transaction" });
    }

    const returnDate = new Date();
    transaction.returnDate = returnDate;

    const diffDays = Math.ceil(
      (returnDate - transaction.issueDate) / (1000 * 60 * 60 * 24),
    );

    const allowedDays = 7;
    const finePerDay = 5;

    transaction.fine =
      diffDays > allowedDays ? (diffDays - allowedDays) * finePerDay : 0;

    await transaction.save();

    transaction.book.quantity += 1;
    await transaction.book.save();

    res.status(200).json({
      message: "Book returned successfully",
      fine: transaction.fine,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to return book", error });
  }
};

// Get all transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email")
      .populate("book", "title author");

    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transactions", error });
  }
};

// Get transactions by user
exports.getUserTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.params.userId,
    }).populate("book", "title author");

    res.status(200).json(transactions);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch user transactions", error });
  }
};
