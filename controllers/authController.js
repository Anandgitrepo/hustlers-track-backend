


const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* =========================
   SIGNUP
========================= */
exports.signup = (req, res) => {
  const { name, email, course, password } = req.body;

  if (!name || !email || !course || !password) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  // Check if user already exists
  db.query(
    "SELECT id FROM users WHERE email = ?",
    [email],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "Email already registered"
        });
      }

      // Hash password
      const hashedPassword = bcrypt.hashSync(password, 10);

      // Insert user (auto verified)
      db.query(
        `INSERT INTO users (name, email, course, password, is_verified)
         VALUES (?, ?, ?, ?, ?)`,
        [name, email, course, hashedPassword, true],
        (err) => {
          if (err) {
            return res.status(500).json({
              message: "Signup failed"
            });
          }

          res.status(201).json({
            message: "Account created successfully"
          });
        }
      );
    }
  );
};

/* =========================
   LOGIN
========================= */
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (results.length === 0) {
        return res.status(400).json({
          message: "Invalid email or password"
        });
      }

      const user = results[0];

      const isMatch = bcrypt.compareSync(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid email or password"
        });
      }

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          course: user.course
        }
      });
    }
  );
};
