# Drills — logic + DSA

🔬 Depth mode, always. Use a blank file, write tests first, no AI code. Do 1–2 a day (the 30-minute slot in [SYLLABUS.md](../SYLLABUS.md)).
Solutions go in `drills/logic/` (one file per problem) and `drills/dsa/`.

For each drill: state the time and space complexity **before** you run it.

## Order to work through

About 20 drills fit in 15 days. Whatever is left over is for after the plan. On 🐛 days (4–5, 9–10, 14–15) the slot goes to the chapter's `bugs/` folder instead.

| Days | Pull from |
| --- | --- |
| 1–5 | Arrays leftovers → Objects & Map/Set (`groupBy`, `pick`/`omit`, `get`, API transform) |
| 6–10 | Patterns: two pointers, sliding window, frequency map |
| 11–15 | Strings leftovers (compress, valid parentheses) → stack · re-solve 2 old drills from a blank file |
| After | Prefix sum, binary search, structures, recursion & trees |

---

## Strings

- [x] Reverse a string · reverse each word
- [x] Palindrome, ignoring case and non-alphanumerics
- [x] Character frequency count
- [x] Anagram check
- [x] First non-repeating character
- [x] Capitalize each word
- [x] Longest word
- [ ] Compress `aaabb` → `a3b2`, then decompress
- [ ] Valid parentheses, multiple bracket types
- [ ] Longest substring without repeating characters
- [ ] Roman numeral → integer

## Arrays

- [x] Remove duplicates, with and without `Set`
- [x] Max and second max in one pass
- [x] Chunk into size `n`
- [x] Flatten one level without `.flat`
- [x] Two-sum: brute force, then a hash map
- [x] Move zeros to the end, in place
- [ ] Rotate by `k` **in place** (the extra-array version is done)
- [ ] Max subarray sum with **Kadane**, one pass (brute force is done)
- [ ] Intersection and union of two arrays
- [ ] Merge two sorted arrays · merge overlapping intervals
- [ ] `myMap`, `myFilter`, `myReduce` (with and without an initial value)

## Objects & Map/Set

- [ ] `groupBy(arr, keyOrFn)` · `countBy`
- [ ] `pick(obj, keys)` · `omit(obj, keys)`
- [ ] `get(obj, 'a.b[0].c', fallback)`
- [ ] `deepClone` (objects, arrays, `Date`) · `deepEqual`
- [ ] Flatten a nested object to dot paths
- [ ] Transform API data: `users` + `orders` → `{ userName, totalSpent, orderCount }[]`
- [ ] `Set` union / intersection / difference
- [ ] `LRUCache` with `Map`

## Patterns

- [ ] Two pointers: pair with a target sum in a sorted array, remove duplicates in place
- [ ] Sliding window: max sum of `k` items (fixed size), longest substring with ≤ k distinct characters (variable size)
- [ ] Frequency map: top-k frequent words
- [ ] Prefix sum: range sum queries, subarray sum equals `k`
- [ ] Binary search: exact match, first/last occurrence, insertion point

## Structures

- [ ] Stack: build it, then valid parentheses and next greater element
- [ ] Queue: build it with O(1) dequeue
- [ ] Linked list: build, reverse, find the middle, detect a cycle

## Recursion & trees

- [ ] Sum a nested array · flatten any depth · permutations of a string
- [ ] Tree `{ value, children }`: sum, max depth, find
- [ ] DFS vs BFS on the same tree

**Out of scope:** graphs, dynamic programming, tries, bit tricks. Come back to them for interview prep.
