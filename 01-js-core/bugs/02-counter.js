// 🐛 02 — Score counter · Ch 1 · Bugs: 1
//
// Spec: counter.addAll([1, 2, 3]) adds every number to counter.total
//       and returns the new total.
// Report: "addAll always returns 0. No error, nothing in the console."
//
// Bonus question: where did the numbers actually go? Prove it with one console.log.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

const counter = {
  total: 0,
  add(n) {
    this.total += n
  },
  addAll(nums) {
    nums.forEach(this.add)
    return this.total
  },
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('addAll sums into total', () => {
  counter.total = 0
  assert.equal(counter.addAll([1, 2, 3]), 6)
})
test('addAll keeps adding on later calls', () => {
  counter.total = 0
  counter.addAll([1, 2])
  assert.equal(counter.addAll([10]), 13)
})
test('add on its own still works', () => {
  counter.total = 0
  counter.add(5)
  assert.equal(counter.total, 5)
})

run()
