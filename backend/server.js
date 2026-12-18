require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
app.use("/api/internships", require("./routes/internships"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/recommendations", require("./routes/recommendations"));
app.use("/api/applications", require("./routes/applications"));
app.use("/api/ai", require("./routes/ai"));
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.log("MongoDB connection failed:", err.message));
app.get("/", (req, res) => {res.send("OpportunityBridge server is running!");});
app.listen(5000, () => {console.log("Server started on port 5000");});