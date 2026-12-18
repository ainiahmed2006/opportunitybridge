const express = require("express");
const Application = require("../models/Application");
const { checkLogin, checkAdmin } = require("../middleware/auth");
const router = express.Router();

// APPLY to an internship
router.post("/:internshipId", checkLogin, async (req, res) => {
  const existing = await Application.findOne({
    student: req.user.id,
    internship: req.params.internshipId,
  });

  if (existing) {
    return res.status(400).json({ message: "You already applied" });
  }

  const application = new Application({
    student: req.user.id,
    internship: req.params.internshipId,
  });
  await application.save();

  res.json({ message: "Applied successfully!" });
});

// MY applications
router.get("/", checkLogin, async (req, res) => {
  const applications = await Application.find({
    student: req.user.id,
  }).populate("internship");

  res.json(applications);
});
// ADMIN: see all applications
router.get("/all", checkLogin, checkAdmin, async (req, res) => {
  const applications = await Application.find()
    .populate("student", "name email")
    .populate("internship", "title company");

  res.json(applications);
});

// ADMIN: change an application's status
router.put("/:id/status", checkLogin, checkAdmin, async (req, res) => {
  await Application.findByIdAndUpdate(req.params.id, {
    status: req.body.status,
  });
  res.json({ message: "Status updated" });
});
module.exports = router;