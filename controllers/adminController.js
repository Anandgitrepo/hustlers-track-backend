const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Admin login
exports.adminLogin = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM admin WHERE email = ?",
    [email],
    (err, results) => {
      if (err || results.length === 0) {
        return res.status(401).json({ message: "Invalid admin credentials" });
      }

      const admin = results[0];
      const isMatch = bcrypt.compareSync(password, admin.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid admin credentials" });
      }

      const token = jwt.sign(
        { adminId: admin.id, role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({ message: "Admin login successful", token });
    }
  );
};

// Get all users
exports.getUsers = (req, res) => {
  db.query(
    "SELECT id, name, email, roll_no, course, is_verified FROM users",
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: "Failed to fetch users" });
      }
      res.json(results);
    }
  );
};

// Verify user
exports.verifyUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "UPDATE users SET is_verified = 1 WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to verify user" });
      }
      res.json({ message: "User verified successfully" });
    }
  );
};

// Delete user
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to delete user" });
      }
      res.json({ message: "User deleted successfully" });
    }
  );
};
