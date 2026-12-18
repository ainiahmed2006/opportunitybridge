const express = require("express");
const User = require("../models/User");
const { checkLogin } = require("../middleware/auth");

const router = express.Router();

// GET my profile
router.get("/", checkLogin, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});

// UPDATE my profile (education + skills)
router.put("/", checkLogin, async (req, res) => {
  const { education, skills } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { education: education, skills: skills },
    { new: true }
  ).select("-password");

  res.json(user);
});

module.exports = router;