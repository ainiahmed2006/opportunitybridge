const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: "Internship" },
  status: { type: String, default: "Applied" },
  appliedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Application", applicationSchema);