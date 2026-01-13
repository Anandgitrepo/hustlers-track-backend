const db = require("../config/db");

// Create goal
exports.createGoal = (req, res) => {
  const { title, start_date, end_date } = req.body;
  const userId = req.user.id;

  if (!title) {
    return res.status(400).json({ message: "Goal title required" });
  }

  db.query(
    "INSERT INTO goals (user_id, title, start_date, end_date) VALUES (?, ?, ?, ?)",
    [userId, title, start_date, end_date],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to create goal" });
      }

      res.status(201).json({ message: "Goal created successfully" });
    }
  );
};

// Get user goals
exports.getGoals = (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT * FROM goals WHERE user_id = ?",
    [userId],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: "Failed to fetch goals" });
      }

      res.json(results);
    }
  );
};

// Add task to a goal
exports.addTask = (req, res) => {
  const { task_name } = req.body;
  const { goalId } = req.params;

  if (!task_name) {
    return res.status(400).json({ message: "Task name required" });
  }

  db.query(
    "INSERT INTO tasks (goal_id, task_name, status) VALUES (?, ?, ?)",
    [goalId, task_name, false],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to add task" });
      }

      res.status(201).json({ message: "Task added successfully" });
    }
  );
};

// Get all tasks of a goal
exports.getTasks = (req, res) => {
  const { goalId } = req.params;

  db.query(
    "SELECT * FROM tasks WHERE goal_id = ?",
    [goalId],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: "Failed to fetch tasks" });
      }

      res.json(results);
    }
  );
};

// Mark task as completed
exports.completeTask = (req, res) => {
  const { taskId } = req.params;

  db.query(
    "UPDATE tasks SET status = 1 WHERE id = ?",
    [taskId],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to update task" });
      }

      res.json({ message: "Task marked as completed" });
    }
  );
};



// Delete goal and its tasks
exports.deleteGoal = (req, res) => {
  const { goalId } = req.params;

  db.query(
    "DELETE FROM tasks WHERE goal_id = ?",
    [goalId],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to delete tasks" });
      }

      db.query(
        "DELETE FROM goals WHERE id = ?",
        [goalId],
        (err, result) => {
          if (err) {
            return res.status(500).json({ message: "Failed to delete goal" });
          }

          if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Goal not found" });
          }

          res.json({ message: "Goal deleted successfully" });
        }
      );
    }
  );
};





// Get progress of a goal
exports.getGoalProgress = (req, res) => {
  const { goalId } = req.params;

  db.query(
    "SELECT COUNT(*) AS total FROM tasks WHERE goal_id = ?",
    [goalId],
    (err, totalResult) => {
      if (err) {
        return res.status(500).json({ message: "Failed to calculate progress" });
      }

      db.query(
        "SELECT COUNT(*) AS completed FROM tasks WHERE goal_id = ? AND status = 1",
        [goalId],
        (err, completedResult) => {
          if (err) {
            return res.status(500).json({ message: "Failed to calculate progress" });
          }

          const total = totalResult[0].total;
          const completed = completedResult[0].completed;
          const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

          res.json({ percentage });
        }
      );
    }
  );
};

