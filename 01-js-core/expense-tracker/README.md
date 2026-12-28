# ⭐ 01 — Expense tracker

**Time box:** 60 min · **Run:** `node tracker.test.js` · **No libraries, no AI code.**

Build `createTracker()`. It returns an object that stores expenses in a **private** list (only the returned methods can reach it). Each tracker you create has its own list.

## API

| Method | Returns | Rules |
| --- | --- | --- |
| `add({ amount, category, note })` | the new expense's `id` (number) | `id`s are 1, 2, 3… and are **never reused**, even after a remove. `amount` must be a finite number > 0. `category` must be a non-empty string; save it trimmed and lowercased. `note` is optional and defaults to `''`. If anything is invalid, throw a `TypeError`. |
| `remove(id)` | `true` if it removed something, otherwise `false` | |
| `list()` | an array of expenses `{ id, amount, category, note }`, in the order they were added | Changing the returned array or its objects must **not** change what's stored in the tracker. |
| `total()` | the sum of all amounts | Round to 2 decimal places. `0.1 + 0.2` must give `0.3`. |
| `totalByCategory()` | `{ food: 12.5, rent: 500 }` | Totals rounded to 2 decimal places. |
| `topN(n)` | the `n` largest expenses, biggest first | Must **not** change the order that `list()` returns. If `n` is larger than the number of expenses, return all of them. |
| `summary()` | a multi-line string (see below) | |

### `summary()` format

```
food       12.50
rent      500.00
----------------
TOTAL     512.50
```

Each category name is padded to 8 characters and each amount is right-aligned in 8 characters with 2 decimal places. The dash line is 16 characters. Categories are sorted alphabetically. An empty tracker returns `'No expenses'`.

## Checkpoints (rough pacing)

- [ ] **0–10 min:** predict which test will fail first. Then do `createTracker`, `add`, and `list`, without validation yet.
- [ ] **10–25 min:** validation, `remove`, ids never reused.
- [ ] **25–40 min:** `total`, `totalByCategory`. Watch the floats.
- [ ] **40–50 min:** `topN`. Watch for mutation.
- [ ] **50–60 min:** `summary`.
- [ ] Add **2 tests of your own** at the bottom of `tracker.test.js`, for edge cases the existing tests miss.

## Stretch (only if you finish under 60 min)

- `filter({ category, min, max })`, where every field is optional.
- `undo()`, which reverts the last `add` or `remove`.

## Debrief (fill in when done)

- **Hardest test (your prediction vs. what it actually was):**
- **One bug you hit and its cause:**
- **Approach in 3 lines:**
- **Time taken:**
