const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  description: String,
  stipend: String,
  requiredSkills: [String],
});

module.exports = mongoose.model("Internship", internshipSchema);