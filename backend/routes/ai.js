const express = require("express");
const { checkLogin } = require("../middleware/auth");
const askAI = require("../services/ai");

const router = express.Router();

router.post("/advice", checkLogin, async (req, res) => {
  const { title, matchScore, matchedSkills, missingSkills } = req.body;

  const prompt =
    "You are a friendly career coach for college students. " +
    "A student is considering this internship: " + title + ". " +
    "Their skill match is " + matchScore + " percent. " +
    "Skills they already have: " + matchedSkills.join(", ") + ". " +
    "Skills they are missing: " + missingSkills.join(", ") + ". " +
    "In under 70 words, say whether they are a good fit, " +
    "then give a simple 3-step plan to learn the missing skills. " +
    "Use plain text only, no markdown.";

  try {
    const advice = await askAI(prompt);
    res.json({ advice: advice });
  } catch (err) {
    console.log("AI failed, using fallback tip:", err.message);

    let tip = "";

    if (missingSkills.length === 0) {
      tip = "You already have every skill needed for " + title + ". Go ahead and apply!";
    } else {
      tip =
        "You match " + matchScore + "% of " + title + ". " +
        "To improve, learn: " + missingSkills.join(", ") + ". " +
        "Start with " + missingSkills[0] + ", build one small project with it, " +
        "then add it to your profile.";
    }

    res.json({
      advice: tip + "\n\n(Basic tip: the AI assistant is unavailable right now.)",
    });
  }
});

module.exports = router;