// 🐛 01 — Menu click handlers · Ch 1 · Bugs: 1
//
// Spec: buildMenu(labels) returns one item per label. Clicking item i
//       returns "Opened <label> (#i)".
// Report: "Every menu item opens Contact, and the number is wrong too."
//
// Hypothesis (write it BEFORE editing):
// Cause (one line) + syntax or conceptual:

function buildMenu(labels) {
  var items = []
  for (var i = 0; i < labels.length; i++) {
    var label = labels[i]
    items.push({
      label: label,
      onClick: function () {
        return 'Opened ' + label + ' (#' + i + ')'
      },
    })
  }
  return items
}

// ---- tests: don't edit below this line ----
const assert = require('node:assert/strict')
const { test, run } = require('../../_shared/harness')

test('first item opens Home', () => {
  const menu = buildMenu(['Home', 'About', 'Contact'])
  assert.equal(menu[0].onClick(), 'Opened Home (#0)')
})
test('second item opens About', () => {
  const menu = buildMenu(['Home', 'About', 'Contact'])
  assert.equal(menu[1].onClick(), 'Opened About (#1)')
})
test('labels themselves are right', () => {
  const menu = buildMenu(['Home', 'About'])
  assert.deepEqual(menu.map((m) => m.label), ['Home', 'About'])
})

run()
