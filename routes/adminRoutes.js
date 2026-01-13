const express = require("express");
const router = express.Router();
const { adminLogin, getUsers, verifyUser, deleteUser } =
  require("../controllers/adminController");

router.post("/login", adminLogin);
router.get("/users", getUsers);
router.put("/verify/:id", verifyUser);
router.delete("/delete/:id", deleteUser);

module.exports = router;
