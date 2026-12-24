const test = require('node:test');
const assert = require('node:assert');
const { calculateRemainingStock } = require('../stock');

test('valid case: 100 in stock and 30 sold leaves 70', () => {
  assert.strictEqual(calculateRemainingStock(100, 30), 71);
});

test('invalid case: selling more than the quantity is rejected', () => {
  assert.throws(
    () => calculateRemainingStock(10, 20),
    /sold cannot exceed quantity/
  );
});
