const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

//add book
router.post("/", authMiddleware, roleMiddleware("admin"), addBook);

//get all books
router.get("/", authMiddleware, getAllBooks);

//get book by id
router.get("/:id", authMiddleware, getBookById);

//update book
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateBook);

//delete book
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteBook);

module.exports = router;
