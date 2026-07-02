const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");

const {
  createTask,
  readTasks,
  updateTask,
  deleteTask,
  markAsDone,
} = require("../controllers/tasksController");

router.post("/create", authMiddleware, createTask);
router.get("/read", authMiddleware, readTasks);
router.put("/update/:id", authMiddleware, updateTask);
router.delete("/delete/:id", authMiddleware, deleteTask);
router.put("/markAsDone/:id", authMiddleware, markAsDone);

module.exports = router;
