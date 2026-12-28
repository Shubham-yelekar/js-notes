// Tiny test runner shared by the bug files in every chapter. There are no bugs in this file.
const tests = []

function test(name, fn) {
  tests.push({ name, fn })
}

async function run() {
  let passed = 0
  for (const { name, fn } of tests) {
    try {
      await fn()
      passed++
      console.log('  ✅', name)
    } catch (err) {
      console.log('  ❌', name, '\n     ', String(err && err.message).split('\n')[0])
    }
  }
  console.log(`\n${passed}/${tests.length} passing`)
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

module.exports = { test, run, sleep }
