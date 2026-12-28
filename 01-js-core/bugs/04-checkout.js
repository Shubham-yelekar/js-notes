// 🐛 04 — Checkout total · Ch 1 · Bugs: 2
//
// Spec: checkout(lines, shippingInput) returns a NUMBER:
//       sum of price × qty for every line, plus shipping.
//       Prices and shipping come from <input> fields, so they may be strings.
//       A missing qty means 1. A qty of 0 means the line was removed.
// Report: "Total showed ₹205 for a ₹20 order with ₹5 shipping."
//
// Hypothesis (write it BEFORE editing):
// Cause (one line each) + syntax or conceptual:

function checkout(lines, shippingInput) {
  let total = 0
  for (const line of lines) {
    const qty = line.qty || 1
    total += line.price * qty
  }
  const shipping = shippingInput
  return total + shipping
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('string price and string shipping', () => {
  assert.equal(checkout([{ price: '10', qty: 2 }], '5'), 25)
})
test('missing qty means 1', () => {
  assert.equal(checkout([{ price: 10 }], 0), 10)
})
test('qty 0 means the line is removed', () => {
  assert.equal(checkout([{ price: 10, qty: 0 }, { price: 5 }], '0'), 5)
})

run()
