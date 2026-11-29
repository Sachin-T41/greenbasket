function calculateProductAmount(price, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0 || price < 0) {
    throw new Error("Quantity must be a positive whole number.");
  }
  return price * quantity;
}
function calculateCartTotal(amounts) {
  if (!Array.isArray(amounts) || amounts.length === 0) {
    return 0;
  }
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
function calculateDiscount(subtotal) {
  return subtotal >= 500 ? subtotal * 0.20 : 0;
}
function calculateFinalPayable(subtotal) {
  return subtotal - calculateDiscount(subtotal);
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calculateProductAmount,
    calculateCartTotal,
    calculateDiscount,
    calculateFinalPayable
  };
}