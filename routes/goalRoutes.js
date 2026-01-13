

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createGoal,
  getGoals,
  addTask,
  getTasks,
  completeTask,
  deleteGoal,
  getGoalProgress
} = require("../controllers/goalController");



router.get("/:goalId/progress", authMiddleware, getGoalProgress);


router.post("/create", authMiddleware, createGoal);
router.get("/", authMiddleware, getGoals);

// TASK ROUTES
router.post("/:goalId/tasks", authMiddleware, addTask);
router.get("/:goalId/tasks", authMiddleware, getTasks);
router.put("/tasks/:taskId/complete", authMiddleware, completeTask);
router.delete("/:goalId", authMiddleware, deleteGoal);


module.exports = router;

