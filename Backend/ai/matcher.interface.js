class MatcherInterface {
  async match(studentData) {
    throw new Error("match() method not implemented");
  }
}

module.exports = MatcherInterface;
