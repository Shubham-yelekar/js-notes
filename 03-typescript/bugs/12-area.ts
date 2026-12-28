// 🐛 12 — Shape area · Ch 3 · Bugs: 1
// Run: node 03-typescript/bugs/12-area.ts
// Type-check with the TS setup from day 11 (needs `@types/node` so `require` is known).
//
// Spec: area(shape) returns the area for every kind of shape.
// Report: "Rectangles have an area of 0. Someone added 'rect' last sprint."
//
// Two-part fix:
//   1. Make the test pass.
//   2. Change the code so that adding a 4th shape kind WITHOUT a case is a compile error.
//      (Hint word: `never`.) Prove it: add { kind: 'triangle' } to the type and watch tsc fail.
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rect'; width: number; height: number }

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2
    case 'square':
      return shape.side ** 2
    default:
      return 0
  }
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness.js')

test('square', () => assert.equal(area({ kind: 'square', side: 3 }), 9))
test('circle', () => assert.equal(Math.round(area({ kind: 'circle', radius: 1 }) * 100), 314))
test('rect', () => assert.equal(area({ kind: 'rect', width: 2, height: 3 }), 6))

run()
