// Load scholarships data
const scholarships = require('../models/Scholarship');

// Get all scholarships
const getAllScholarships = (req, res) => {
  res.json(scholarships);
};

// Filter scholarships by category
const getScholarshipsByCategory = (req, res) => {
  const category = req.params.category;
  const filtered = scholarships.filter(s =>
    s.category.toLowerCase() === category.toLowerCase()
  );
  res.json(filtered);
};

// Filter scholarships by max income
const getScholarshipsByIncome = (req, res) => {
  const income = parseInt(req.query.maxIncome);
  const filtered = scholarships.filter(s => s.maxIncome >= income);
  res.json(filtered);
};

// Filter scholarships by education level
const getScholarshipsByEducation = (req, res) => {
  const education = req.query.education;
  const filtered = scholarships.filter(s =>
    s.educationLevel.toLowerCase().includes(education.toLowerCase())
  );
  res.json(filtered);
};

// Match scholarships based on student details
const matchScholarships = (req, res) => {
  const { income, educationLevel, category, state } = req.body;

  const matched = scholarships.filter(s => {
    // Income check
    const incomeEligible = income <= s.maxIncome;

    // Education check
    const educationEligible = s.educationLevel.toLowerCase().includes(educationLevel.toLowerCase());

    // Category check
    const categoryEligible =
      s.category.toLowerCase().includes(category.toLowerCase()) ||
      s.category.toLowerCase() === 'all' ||
      s.category.toLowerCase().includes('all categories');

    // State-specific check (optional)
    let stateEligible = true;
    if (s.eligibilityRules.some(rule => rule.toLowerCase().includes('kerala')) && state.toLowerCase() !== 'kerala') {
      stateEligible = false;
    }

    return incomeEligible && educationEligible && categoryEligible && stateEligible;
  });

  res.json({ matched });
};

// Export functions
module.exports = {
  getAllScholarships,
  getScholarshipsByCategory,
  getScholarshipsByIncome,
  getScholarshipsByEducation,
  matchScholarships,
};
