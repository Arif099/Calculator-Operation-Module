const operations = require('./operations.js');

class Calculator {
  constructor() {}

  add(a, b) {
    return operations.add(a, b);
  }

  subtract(a, b) {
    return operations.subtract(a, b);
  }

  multiply(a, b) {
    return operations.multiply(a, b);
  }

  divide(a, b) {
    return operations.divide(a, b);
  }
}

module.exports = Calculator;