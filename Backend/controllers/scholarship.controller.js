const Scholarship = require("../models/Scholarship");

// Add scholarship (later friend will send links)
exports.addScholarship = async (req, res) => {
  const scholarship = await Scholarship.create(req.body);
  res.json({ message: "Scholarship added", scholarship });
};

// Get all active scholarships
exports.getActiveScholarships = async (req, res) => {
  const data = await Scholarship.find({ active: true });
  res.json(data);
};
