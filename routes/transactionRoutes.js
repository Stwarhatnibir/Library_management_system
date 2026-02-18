const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  issueBook,
  returnBook,
  getAllTransactions,
  getUserTransactions,
} = require("../controllers/transactionController");

//issue book
router.post("/issue", authMiddleware, roleMiddleware("admin"), issueBook);

//return book
router.post("/return", authMiddleware, roleMiddleware("admin"), returnBook);

//get all transactions
router.get("/", authMiddleware, roleMiddleware("admin"), getAllTransactions);

//get transactions by user
router.get(
  "/user/:userId",
  authMiddleware,
  roleMiddleware("admin"),
  getUserTransactions,
);

module.exports = router;
