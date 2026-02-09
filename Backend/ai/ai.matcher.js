const MatcherInterface = require("./matcher.interface");

class AIMatcher extends MatcherInterface {
  async match(student) {
    /*
      Future:
      - Load trained ML model
      - Feature vector creation
      - Predict eligibility probability
      - Rank scholarships
    */
    return [];
  }
}

module.exports = AIMatcher;
