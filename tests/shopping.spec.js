const test = require("node:test");
const assert = require("node:assert/strict");
const {
calculateProductAmount,
calculateCartTotal,
calculateFinalPayable
} = require("../business-logic.js");
test("TC-01: Product price Rs. 120 x quantity 2 should equal Rs. 240", () => {
assert.equal(calculateProductAmount(120, 2), 240);
});
test("TC-02: Cart amounts Rs. 240, 60, 120 should sum to Rs. 420", () => {
assert.equal(calculateCartTotal([240, 60, 120]), 420);
});
test("TC-03: Empty cart should return Rs. 0", () => {
assert.equal(calculateCartTotal([]), 0);
});
test("TC-04: Final payable for subtotal 600 with 10% discount should be 540", () => {
assert.equal(calculateFinalPayable(600), 540);
});