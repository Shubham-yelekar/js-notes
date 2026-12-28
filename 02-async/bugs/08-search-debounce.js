// 🐛 08 — Debounced search · Ch 2 · Bugs: 1
//
// Spec: debounce(fn, wait) calls fn ONCE, `wait` ms after the LAST call,
//       with the last call's arguments.
// Report: "Typing 'hello' sends 5 search requests instead of 1."
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

function debounce(fn, wait) {
  return function (...args) {
    let timer
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), wait)
  }
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run, sleep } = require('../../_shared/harness')

test('five fast calls → one search', async () => {
  let calls = 0
  const search = debounce(() => calls++, 20)
  for (const ch of 'hello') search(ch)
  await sleep(50)
  assert.equal(calls, 1)
})
test('uses the last arguments', async () => {
  const seen = []
  const search = debounce((q) => seen.push(q), 20)
  search('h')
  search('he')
  search('hel')
  await sleep(50)
  assert.deepEqual(seen, ['hel'])
})

run()
