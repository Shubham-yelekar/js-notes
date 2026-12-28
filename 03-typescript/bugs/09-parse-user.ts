// 🐛 09 — Parse user from the API · Ch 3 · Bugs: 1
// Run: node 03-typescript/bugs/09-parse-user.ts
//
// Spec: greeting(raw) returns "Hello, <NAME>" for a valid user JSON,
//       and "Hello, guest" for bad JSON OR JSON with the wrong shape.
// Report: "After the backend renamed `name` to `fullName`, the app crashed:
//          Cannot read properties of undefined (reading 'toUpperCase')."
//
// Also answer: why didn't TypeScript warn about this? Which word lied to the compiler?
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

type User = { id: number; name: string }

function parseUser(raw: string): User | null {
  try {
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

function greeting(raw: string): string {
  const user = parseUser(raw)
  if (!user) return 'Hello, guest'
  return `Hello, ${user.name.toUpperCase()}`
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness.js')

test('valid user', () => {
  assert.equal(greeting('{"id":1,"name":"asha"}'), 'Hello, ASHA')
})
test('invalid JSON', () => {
  assert.equal(greeting('not json'), 'Hello, guest')
})
test('valid JSON, wrong shape', () => {
  assert.equal(greeting('{"id":2,"fullName":"Ravi"}'), 'Hello, guest')
})
test('name is not a string', () => {
  assert.equal(greeting('{"id":3,"name":42}'), 'Hello, guest')
})

run()
