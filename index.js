// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const Calculator = require('./calculator');

const calculator = new Calculator();

console.log(`3 + 5 = ${calculator.add(3, 5)}`);
console.log(`7 - 2 = ${calculator.subtract(7, 2)}`);
console.log(`9 * 3 = ${calculator.multiply(9, 3)}`);
console.log(`18 / 6 = ${calculator.divide(18, 6)}`);

const Operations = require('./operations');

console.log(`3 + 5 = ${Operations.add(3, 5)}`);
console.log(`7 - 2 = ${Operations.subtract(7, 2)}`);
console.log(`9 * 3 = ${Operations.multiply(9, 3)}`);
console.log(`18 / 6 = ${Operations.divide(18, 6)}`);
