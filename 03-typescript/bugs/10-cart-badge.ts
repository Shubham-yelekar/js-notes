// 🐛 10 — Cart badge · Ch 3 · Bugs: 2
// Run: node 03-typescript/bugs/10-cart-badge.ts
//
// Spec: badge(count) shows:
//       undefined → "…"  (still loading)
//       0 → "Empty"
//       1 → "1 item", n → "n items"
//       finalPrice(price, discount) subtracts discount; a missing discount means 10.
// Report: "An empty cart spins forever, and a 0 discount still takes 10 off."
//
// The types check fine. Why doesn't narrowing protect you here?
//
// Hypothesis (write it BEFORE editing):
// Cause (one line each) + syntax or conceptual:

function badge(count?: number): string {
  if (!count) return '…'
  if (count === 0) return 'Empty'
  return count === 1 ? '1 item' : `${count} items`
}

function finalPrice(price: number, discount?: number): number {
  return price - (discount || 10)
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness.js')

test('loading', () => assert.equal(badge(undefined), '…'))
test('empty', () => assert.equal(badge(0), 'Empty'))
test('one and many', () => {
  assert.equal(badge(1), '1 item')
  assert.equal(badge(4), '4 items')
})
test('default discount', () => assert.equal(finalPrice(100), 90))
test('zero discount', () => assert.equal(finalPrice(100, 0), 100))

run()
