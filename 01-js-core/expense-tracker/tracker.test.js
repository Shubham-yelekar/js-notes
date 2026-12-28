// Run: node tracker.test.js
// These tests are the spec. Don't edit them to make them pass.
const assert = require('node:assert/strict')
const { createTracker } = require('./tracker')

let passed = 0
let failed = 0
function test(name, fn) {
  try {
    fn()
    passed++
    console.log('  ✅', name)
  } catch (err) {
    failed++
    console.log('  ❌', name, '\n     ', err.message.split('\n')[0])
  }
}

console.log('add / list')
test('add returns incrementing ids', () => {
  const t = createTracker()
  assert.equal(t.add({ amount: 10, category: 'food' }), 1)
  assert.equal(t.add({ amount: 5, category: 'food' }), 2)
})
test('category is trimmed + lowercased, note defaults to empty', () => {
  const t = createTracker()
  t.add({ amount: 10, category: '  Food ' })
  assert.deepEqual(t.list(), [{ id: 1, amount: 10, category: 'food', note: '' }])
})
test('two trackers do not share state', () => {
  const a = createTracker()
  const b = createTracker()
  a.add({ amount: 1, category: 'x' })
  assert.equal(b.list().length, 0)
  assert.equal(b.add({ amount: 1, category: 'x' }), 1)
})
test('list() returns a copy — outside mutation does not leak in', () => {
  const t = createTracker()
  t.add({ amount: 10, category: 'food' })
  const out = t.list()
  out.push({ id: 99 })
  out[0].amount = 9999
  assert.equal(t.list().length, 1)
  assert.equal(t.list()[0].amount, 10)
})
test('mutating the input object after add does not leak in', () => {
  const t = createTracker()
  const e = { amount: 10, category: 'food' }
  t.add(e)
  e.amount = 9999
  assert.equal(t.list()[0].amount, 10)
})

console.log('validation')
test('rejects bad amounts', () => {
  const t = createTracker()
  for (const amount of [0, -5, '10', NaN, Infinity, undefined, null]) {
    assert.throws(() => t.add({ amount, category: 'food' }), TypeError, `amount=${String(amount)}`)
  }
})
test('rejects bad categories', () => {
  const t = createTracker()
  for (const category of ['', '   ', 42, undefined]) {
    assert.throws(() => t.add({ amount: 1, category }), TypeError, `category=${String(category)}`)
  }
})

console.log('remove')
test('remove returns true/false', () => {
  const t = createTracker()
  const id = t.add({ amount: 1, category: 'x' })
  assert.equal(t.remove(id), true)
  assert.equal(t.remove(id), false)
  assert.equal(t.remove(12345), false)
})
test('ids are never reused after remove', () => {
  const t = createTracker()
  t.add({ amount: 1, category: 'x' })
  const id2 = t.add({ amount: 1, category: 'x' })
  t.remove(id2)
  assert.equal(t.add({ amount: 1, category: 'x' }), 3)
})

console.log('totals')
test('total of empty tracker is 0', () => {
  assert.equal(createTracker().total(), 0)
})
test('0.1 + 0.2 === 0.3', () => {
  const t = createTracker()
  t.add({ amount: 0.1, category: 'x' })
  t.add({ amount: 0.2, category: 'x' })
  assert.equal(t.total(), 0.3)
})
test('totalByCategory groups and rounds', () => {
  const t = createTracker()
  t.add({ amount: 10.1, category: 'food' })
  t.add({ amount: 2.2, category: 'Food' })
  t.add({ amount: 500, category: 'rent' })
  assert.deepEqual(t.totalByCategory(), { food: 12.3, rent: 500 })
})

console.log('topN')
test('topN returns biggest first', () => {
  const t = createTracker()
  t.add({ amount: 5, category: 'a' })
  t.add({ amount: 50, category: 'b' })
  t.add({ amount: 20, category: 'c' })
  assert.deepEqual(t.topN(2).map((e) => e.amount), [50, 20])
})
test('topN does not reorder list()', () => {
  const t = createTracker()
  t.add({ amount: 5, category: 'a' })
  t.add({ amount: 50, category: 'b' })
  t.topN(1)
  assert.deepEqual(t.list().map((e) => e.amount), [5, 50])
})
test('topN with n > length returns all', () => {
  const t = createTracker()
  t.add({ amount: 5, category: 'a' })
  assert.equal(t.topN(10).length, 1)
})
test('numeric sort, not string sort (100 > 9)', () => {
  const t = createTracker()
  t.add({ amount: 9, category: 'a' })
  t.add({ amount: 100, category: 'b' })
  assert.equal(t.topN(1)[0].amount, 100)
})

console.log('summary')
test('empty summary', () => {
  assert.equal(createTracker().summary(), 'No expenses')
})
test('summary format', () => {
  const t = createTracker()
  t.add({ amount: 500, category: 'rent' })
  t.add({ amount: 12.5, category: 'food' })
  const expected = [
    'food       12.50',
    'rent      500.00',
    '----------------',
    'TOTAL     512.50',
  ].join('\n')
  assert.equal(t.summary(), expected)
})

console.log('your tests')
// TODO: add 2 edge-case tests the suite above misses.

console.log(`\n${passed} passed, ${failed} failed`)
process.exitCode = failed ? 1 : 0
