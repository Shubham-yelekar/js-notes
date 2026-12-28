// 🐛 06 — Post count · Ch 2 · Bugs: 1
//
// Spec: postCount(userId) resolves to how many posts the user has.
// Report: "TypeError: Cannot read properties of undefined (reading 'length')"
//
// The error points at one line, but the bug is on a different line. Find the real one.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

const { sleep } = require('../../_shared/harness')

async function getUser(id) {
  await sleep(5)
  return { id, name: 'user' + id }
}

async function getPosts(userId) {
  await sleep(5)
  return [{ userId, title: 'a' }, { userId, title: 'b' }]
}

function postCount(userId) {
  return getUser(userId)
    .then((user) => {
      getPosts(user.id)
    })
    .then((posts) => posts.length)
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('counts the posts', async () => {
  assert.equal(await postCount(1), 2)
})

run()
