// 🐛 14 — Leaderboard (extra) · Ch 1 · Bugs: 2
//
// Spec: topScores(scores, n) returns the n highest scores, highest first.
//       It must not change the caller's array.
// Report: "100 is ranked below 9, and after opening the leaderboard
//          the match history is in a different order."
//
// Hypothesis (write it BEFORE editing):
// Cause (one line each) + syntax or conceptual:

function topScores(scores, n) {
  return scores.sort().reverse().slice(0, n)
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('numeric order', () => {
  assert.deepEqual(topScores([5, 40, 100, 9], 2), [100, 40])
})
test('n larger than the list', () => {
  assert.deepEqual(topScores([3, 1], 5), [3, 1])
})
test('does not mutate the input', () => {
  const history = [5, 40, 100, 9]
  topScores(history, 2)
  assert.deepEqual(history, [5, 40, 100, 9])
})

run()
