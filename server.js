require("dotenv").config();   // MUST be first

const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const goalRoutes = require("./routes/goalRoutes");

const authRoutes = require("./routes/authRoutes");

const adminRoutes = require("./routes/adminRoutes");
const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);



app.use("/api/goals", goalRoutes);


app.use("/api/admin", adminRoutes);


// Test MySQL connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
  } else {
    console.log("MySQL connected successfully");
    connection.release();
  }
});

app.get("/", (req, res) => {
  res.send("Goal Tracker Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

