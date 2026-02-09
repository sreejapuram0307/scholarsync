const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  income: Number,
  category: String,
  educationLevel: String,
  marks: Number,
  skills: [String],
  interests: [String],
  gpa: Number
});

module.exports = mongoose.model("Student", StudentSchema);
