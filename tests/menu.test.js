const test = require("node:test");
const assert = require("node:assert/strict");
const { formatPrice } = require("../src/utils/format");

test("menu prices are formatted for display", () => {
  assert.equal(formatPrice(45), "Rs 45.00");
  assert.equal(formatPrice(12.5), "Rs 12.50");
});
