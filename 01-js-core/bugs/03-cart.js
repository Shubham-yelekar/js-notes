// 🐛 03 — Shopping carts · Ch 1 · Bugs: 1
//
// Spec: every Cart has its own list of items.
// Report: "I added a book to Asha's cart and it showed up in Ravi's cart too."
//
// Before fixing: draw what `asha`, `ravi`, and `Cart.prototype` point to.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

function Cart(owner) {
  this.owner = owner
}

Cart.prototype.items = []

Cart.prototype.add = function (item) {
  this.items.push(item)
  return this
}

Cart.prototype.count = function () {
  return this.items.length
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('a new cart is empty', () => {
  const c = new Cart('x')
  assert.equal(c.count(), 0)
})
test('carts do not share items', () => {
  const asha = new Cart('asha')
  const ravi = new Cart('ravi')
  asha.add('book')
  assert.equal(asha.count(), 1)
  assert.equal(ravi.count(), 0)
})
test('add is shared on the prototype (that part is fine)', () => {
  const a = new Cart('a')
  const b = new Cart('b')
  assert.equal(a.add, b.add)
})

run()
