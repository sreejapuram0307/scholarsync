const express = require('express');
const router = express.Router();
const {
  getAllScholarships,
  getScholarshipsByCategory,
  getScholarshipsByIncome,
  getScholarshipsByEducation,
  matchScholarships,
} = require('../controllers/matchController');

// Routes
router.get('/all', getAllScholarships);
router.get('/category/:category', getScholarshipsByCategory);
router.get('/income', getScholarshipsByIncome);
router.get('/education', getScholarshipsByEducation);
router.post('/match', matchScholarships);

module.exports = router;
