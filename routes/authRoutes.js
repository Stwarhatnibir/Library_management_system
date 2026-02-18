const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

//register
router.post("/register", register);

//login
router.post("/login", login);

//get current user
router.get("/me", authMiddleware, (req, res) => {
  res.json({ message: "User authenticated", user: req.user });
});
module.exports = router;
