const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

//get all users
router.get("/", authMiddleware, roleMiddleware("admin"), getAllUsers);

//get user by id
router.get("/:id", authMiddleware, getUserById);

//update user
router.put("/:id", authMiddleware, updateUser);

//delete user
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteUser);

module.exports = router;
