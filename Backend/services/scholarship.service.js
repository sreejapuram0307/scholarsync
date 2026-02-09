const RuleMatcher = require("../ai/rule.matcher");
const AIMatcher = require("../ai/ai.matcher");

const USE_AI = false; // switch anytime

const matcher = USE_AI ? new AIMatcher() : new RuleMatcher();

exports.matchScholarships = async (studentData) => {
  return await matcher.match(studentData);
};
