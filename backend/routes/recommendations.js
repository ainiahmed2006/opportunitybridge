const express = require("express");
const User = require("../models/User");
const Internship = require("../models/Internship");
const { checkLogin } = require("../middleware/auth");

const router = express.Router();

router.get("/", checkLogin, async (req, res) => {
  const user = await User.findById(req.user.id);
  const internships = await Internship.find();

  const results = [];

  // Go through every internship
  for (let i = 0; i < internships.length; i++) {
    const internship = internships[i];
    const matchedSkills = [];
    const missingSkills = [];

    // Go through every skill the internship needs
    for (let j = 0; j < internship.requiredSkills.length; j++) {
      const needed = internship.requiredSkills[j];
      let found = false;

      // Check if the student has that skill
      for (let k = 0; k < user.skills.length; k++) {
        if (user.skills[k].toLowerCase() === needed.toLowerCase()) {
          found = true;
        }
      }

      if (found) {
        matchedSkills.push(needed);
      } else {
        missingSkills.push(needed);
      }
    }

    // Calculate match percentage
    let score = 0;
    if (internship.requiredSkills.length > 0) {
      score = Math.round(
        (matchedSkills.length / internship.requiredSkills.length) * 100
      );
    }

    results.push({
      internship: internship,
      matchScore: score,
      matchedSkills: matchedSkills,
      missingSkills: missingSkills,
    });
  }

  // Sort: best match first
  results.sort((a, b) => b.matchScore - a.matchScore);

  res.json(results.slice(0,10));
});

module.exports = router;