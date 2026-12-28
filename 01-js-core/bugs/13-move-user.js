// 🐛 13 — Move user (extra) · Ch 1 · Bugs: 1
//
// Spec: moveUser(user, city) returns a NEW user with the new city.
//       The original user must not change.
// Report: "After moving Asha to Pune, the 'previous address' panel also says Pune."
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

function moveUser(user, newCity) {
  const copy = { ...user }
  copy.address.city = newCity
  return copy
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

const makeAsha = () => ({ name: 'Asha', address: { city: 'Mumbai', pin: '400001' } })

test('returns the new city', () => {
  assert.equal(moveUser(makeAsha(), 'Pune').address.city, 'Pune')
})
test('keeps the rest of the address', () => {
  assert.equal(moveUser(makeAsha(), 'Pune').address.pin, '400001')
})
test('original is unchanged', () => {
  const asha = makeAsha()
  moveUser(asha, 'Pune')
  assert.equal(asha.address.city, 'Mumbai')
})

run()
