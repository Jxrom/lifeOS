// routes/health.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");

const { getTestDB } = require("../controllers/testController");

router.get("/", getTestDB);
router.get("/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
