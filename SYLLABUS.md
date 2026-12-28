# JS + TS — 15 Days

> **Window:** 2026-12-29 → 2027-01-12 · **2 h/day** · ~30 h
> **Goal:** be comfortable in JS and TS, and solve easy logic problems from a blank file. Other tech gets its own repos.
>
> Drill bank: [DRILLS.md](DRILLS.md) · Hours and gate scores: [learning/progress.md](learning/progress.md)

## How a day works (2 h)

| Slot | Min |
| --- | ---: |
| Warm-up: `/retrieve`, 2–3 questions | 10 |
| Topic + build: today's row below | 70 |
| Logic: 1–2 drills from [DRILLS.md](DRILLS.md) | 30 |
| Log: tick boxes, add hours to `progress.md` | 10 |

**Rules**
- A day ends after its 2 hours. Leftovers move to *Parked*. Don't slide the schedule.
- Stuck > 25 min → `/hint`, then move on.
- Concepts: predict → read one source → write 3 lines in your own words.
- Code: write 2–3 tests first → solve → explain it in one line. No AI-written code.
- **Gate:** 3–5 unseen questions, predict and explain, no notes, no running code. A score of 80% or more passes. Below 80%, move on and add a dated retest to [learning/review.md](learning/review.md).

---

## Block 1 — JS core (days 1–5)

Labs: `00-labs/depth/`, `00-labs/mini-projects/`

| Day | Date | Concept | Build |
| --- | --- | --- | --- |
| 1 | 12-29 | Hoisting, TDZ, closures capture bindings, `var` vs `let` in loops | [ ] `once` · [ ] `memoize` |
| 2 | 12-30 | `this` leftovers (detached method, callbacks) · prototype chain, `class` as sugar | [ ] `curry` · [ ] `compose`/`pipe` · [ ] `myInstanceof` |
| 3 | 12-31 | Coercion: `==` traps, `Object.is`, truthiness, `??` vs `\|\|`, `?.` | [ ] `debounce` · [ ] `throttle` |
| 4 | 01-01 | Map vs object, shallow vs deep copy | [ ] `EventEmitter` · [ ] [expense tracker](00-labs/mini-projects/01-expense-tracker/) (start) |
| 5 | 01-02 | **G1:** closures, `this`, prototypes, coercion | [ ] expense tracker, all tests green |

Already done: `myCall`, `myApply`, `myBind`, `myNew`, counter.

## Block 2 — Async JS (days 6–10)

| Day | Date | Concept | Build |
| --- | --- | --- | --- |
| 6 | 01-03 | Call stack, microtasks vs tasks. Order any `setTimeout`/`then` snippet | [ ] `sleep(ms)` · [ ] `withTimeout(p, ms)` |
| 7 | 01-04 | Promise states, `then` chaining, what a callback's return value does | [ ] `promiseAll` |
| 8 | 01-05 | `async`/`await`, `try`/`catch`/`finally`, unhandled rejections | [ ] `promiseRace` · [ ] `promiseAllSettled` |
| 9 | 01-06 | `fetch`: HTTP error vs network error · `AbortController` | [ ] `retry(fn, times)` with backoff |
| 10 | 01-07 | **G2:** event loop order, promises, async errors | [ ] `runWithLimit(tasks, limit)` |

## Block 3 — TypeScript (days 11–15)

| Day | Date | Concept | Build |
| --- | --- | --- | --- |
| 11 | 01-08 | Setup (`tsc --init` with `strict`, run with `tsx`) · basic types · `type` vs `interface` | [ ] convert `once`, `memoize`, `curry` to `.ts` |
| 12 | 01-09 | Unions, narrowing (`typeof`, `in`, type predicates), discriminated unions, `never` | [ ] convert the async utilities to `.ts` |
| 13 | 01-10 | Generics, constraints, `keyof`, `typeof`, `as const` · `Partial`/`Pick`/`Omit`/`Record` | [ ] typed client: `createClient({ baseURL })` → `api.get<User>(...)` |
| 14 | 01-11 | `unknown` vs `any` vs `never` · typing errors | [ ] client: timeout, retry, a normalized error type, zero `any` |
| 15 | 01-12 | **G3:** TS, plus a mixed JS review | Retro in `progress.md` · decide what's next |

---

## Done means you can

- [ ] Predict a closure, `this`, or event-loop snippet without running it
- [ ] Write `debounce`, `memoize`, and `curry` from a blank file
- [ ] Type a generic fetch wrapper with zero `any`
- [ ] Solve an easy array or string drill in about 20 minutes

## Parked

Pull these in only on a day with slack, or after day 15.

- JS deep dives: Proxy/Reflect, property descriptors, generators/iterators, ESM vs CJS, a full `MyPromise`
- TS advanced: conditional and mapped types, `infer`, `.d.ts`
- `deepClone`, `deepEqual`, `LRUCache` (in [DRILLS.md](DRILLS.md))
