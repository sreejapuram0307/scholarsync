const express = require('express');
const app = express();
const port = 3000;

// Parse JSON bodies
app.use(express.json());

// Import controller
const matchController = require('./controllers/matchController');

// Routes
app.get('/scholarships', matchController.getAllScholarships);
app.get('/scholarships/category/:category', matchController.getScholarshipsByCategory);
app.get('/scholarships/income', matchController.getScholarshipsByIncome); // ?maxIncome=500000
app.get('/scholarships/education', matchController.getScholarshipsByEducation); // ?education=UG
app.post('/scholarships/match', matchController.matchScholarships); // POST student details to match scholarships

// Default route
app.get('/', (req, res) => {
  res.send('Scholarship API is running!');
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
