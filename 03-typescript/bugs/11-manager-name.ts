// 🐛 11 — Manager lookup · Ch 3 · Bugs: 2
// Run: node 03-typescript/bugs/11-manager-name.ts
//
// Spec: managerName(userId) returns
//       the manager's name, or "No manager" if the user has none,
//       or "Unknown user" if no user has that id.
// Report: "Crashes for the CEO, and crashes for deleted users."
//
// Fix it so that removing every `!` would still compile under `strict`.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line each) + syntax or conceptual:

type User = { id: number; name: string; managerId?: number }

const users: User[] = [
  { id: 1, name: 'Meera' },
  { id: 2, name: 'Arjun', managerId: 1 },
  { id: 3, name: 'Kabir', managerId: 2 },
]

function managerName(userId: number): string {
  const user = users.find((u) => u.id === userId)!
  const manager = users.find((u) => u.id === user.managerId)!
  return manager.name
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness.js')

test('has a manager', () => assert.equal(managerName(3), 'Arjun'))
test('the CEO has no manager', () => assert.equal(managerName(1), 'No manager'))
test('unknown id', () => assert.equal(managerName(99), 'Unknown user'))

run()
