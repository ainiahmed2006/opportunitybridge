const express = require("express");
const Internship = require("../models/Internship");
const { checkLogin, checkAdmin } = require("../middleware/auth");

const router = express.Router();

// GET all internships, with optional search/filters
// Example: /api/internships?title=web&location=bangalore&skill=react
router.get("/", checkLogin, async (req, res) => {
  const filter = {};

  if (req.query.title) {
    filter.title = { $regex: req.query.title, $options: "i" };
  }
  if (req.query.location) {
    filter.location = { $regex: req.query.location, $options: "i" };
  }
  if (req.query.skill) {
    filter.requiredSkills = { $regex: req.query.skill, $options: "i" };
  }

  const internships = await Internship.find(filter);
  res.json(internships);
});

// ADD internship (admin only)
router.post("/", checkLogin, checkAdmin, async (req, res) => {
  const internship = new Internship(req.body);
  await internship.save();
  res.json({ message: "Internship added!", internship: internship });
});

// DELETE internship (admin only)
router.delete("/:id", checkLogin, checkAdmin, async (req, res) => {
  await Internship.findByIdAndDelete(req.params.id);
  res.json({ message: "Internship deleted" });
});

module.exports = router;