// 🐛 05 — Load users · Ch 2 · Bugs: 1
//
// Spec: loadUsers(ids) resolves to an array of users, in the same order as ids.
// Report: "The page always says 'No users found'. The network tab shows all 3 requests succeeding."
//
// Before fixing: predict what `results` contains at the moment of `return`, and why.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

const { sleep } = require('../../_shared/harness')

// Pretend API. The delays are random, so responses come back out of order.
async function fetchUser(id) {
  await sleep(Math.random() * 30)
  return { id, name: 'user' + id }
}

async function loadUsers(ids) {
  const results = []
  ids.forEach(async (id) => {
    const user = await fetchUser(id)
    results.push(user)
  })
  return results
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('loads every user', async () => {
  const users = await loadUsers([1, 2, 3])
  assert.equal(users.length, 3)
})
test('keeps the order of ids', async () => {
  const users = await loadUsers([3, 1, 2])
  assert.deepEqual(users.map((u) => u.id), [3, 1, 2])
})

run()
