// 🐛 07 — Safe load with fallback · Ch 2 · Bugs: 1
//
// Spec: safeLoad() resolves to the config, or to 'fallback' if loading fails.
//       It must NEVER reject.
// Report: "The app crashes with 'network down' even though safeLoad has a try/catch."
//
// This bug is one missing word. Explain WHY the catch never runs before you add it.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

const { sleep } = require('../../_shared/harness')

let networkUp = true

async function loadConfig() {
  await sleep(5)
  if (!networkUp) throw new Error('network down')
  return { theme: 'dark' }
}

async function safeLoad() {
  try {
    return loadConfig()
  } catch {
    return 'fallback'
  }
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('returns the config when the network is up', async () => {
  networkUp = true
  assert.deepEqual(await safeLoad(), { theme: 'dark' })
})
test('returns fallback when the network is down', async () => {
  networkUp = false
  assert.equal(await safeLoad(), 'fallback')
})

run()
