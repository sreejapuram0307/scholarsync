const MatcherInterface = require("./matcher.interface");
const Scholarship = require("../models/Scholarship");

class RuleMatcher extends MatcherInterface {
  async match(student) {
    return await Scholarship.find({
      minIncome: { $gte: student.income },
      category: student.category,
      educationLevel: student.educationLevel,
      minMarks: { $lte: student.marks }
    });
  }
}

module.exports = RuleMatcher;
