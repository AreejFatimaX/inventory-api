// Works out the remaining stock. Throws an error if the input is not valid.
function calculateRemainingStock(quantity, sold) {
  const isValid = (value) => Number.isInteger(value) && value >= 0;

  if (!isValid(quantity) || !isValid(sold)) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new Error('sold cannot exceed quantity');
  }

  return quantity - sold;
}

module.exports = { calculateRemainingStock };
