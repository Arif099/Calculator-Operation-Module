**Objective:** Create a simple program that performs basic arithmetic operations using two separate modules: `calculator.js` and `operations.js`.

## Steps

Create an `operations.js` module:
1. Inside `operations.js`, define four functions: `add`, `subtract`, `multiply`, and `divide`. Each function should accept two parameters `a` and `b` and return the result of their respective operations.
```javascript
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}
```
2. Export the functions from this module.
```javascript
module.exports = { add, subtract, multiply, divide };
```

Create a `calculator.js` module:
3. Inside `calculator.js`, define a `Calculator` class.
```javascript
class Calculator {
```
4. Add a constructor without parameters.
```javascript
  constructor() {}
```
5. Import the arithmetic functions from the `operations.js` module.
```javascript
  const operations = require('./operations');
```
6. Create methods for each arithmetic operation inside the `Calculator` class that use the imported functions from `operations.js`. Each method should accept two parameters and return the result of the operation.
```javascript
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
```
7. Export the `Calculator` class.
```javascript
module.exports = Calculator;
```

Using the `calculator.js` module in `index.js`:
8. In a new file (e.g., `index.js`), import the `Calculator` class.
```javascript
const Calculator = require('./calculator');
```
9. Create an instance of the `Calculator` class.
```javascript
const calculator = new Calculator();
```
10. Call the arithmetic operation methods on the instance of the `Calculator` class and output the results using `console.log` and template literals.
```javascript
console.log(`3 + 5 = ${calculator.add(3, 5)}`);
console.log(`7 - 2 = ${calculator.subtract(7, 2)}`);
console.log(`9 * 3 = ${calculator.multiply(9, 3)}`);
console.log(`18 / 6 = ${calculator.divide(18, 6)}`);
```

Expected Outputs:
```
3 + 5 = 8
7 - 2 = 5
9 * 3 = 27
18 / 6 = 3
```

<details>
<summary>Full Code</summary>

`operations.js`

```javascript
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
```

`calculator.js`

```javascript
const operations = require('./operations');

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
```

`index.js`

```javascript
const Calculator = require('./calculator');

const calculator = new Calculator();

console.log(`3 + 5 = ${calculator.add(3, 5)}`);
console.log(`7 - 2 = ${calculator.subtract(7, 2)}`);
console.log(`9 * 3 = ${calculator.multiply(9, 3)}`);
console.log(`18 / 6 = ${calculator.divide(18, 6)}`);
```
</details>