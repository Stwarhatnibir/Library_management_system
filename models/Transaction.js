const mongoose = require("mongoose");
const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "book",
    required: true,
  },
  issueDate: {
    type: Date,
    default: Date.now,
  },
  dueDate: {
    type: Date,
  },
  returnDate: {
    type: Date,
  },
  fine: {
    type: Number,
    default: 0,
    min: 0,
  },
  status: {
    type: String,
    enum: ["issued", "returned"],
    default: "issued",
  },
});

module.exports = mongoose.model("Transaction", transactionSchema);
