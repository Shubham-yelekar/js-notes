# Manware's AI Learning Toolkit

A Codex learning companion for a 12-week programming plan. Start with a prediction, work through a problem, and revisit it later using your learning logs.

## Quick start

1. Open this repository in Codex. For the CLI, run `codex` from the repository root.
2. Start with `$learn` or choose a skill below. Include your topic, file, or attempt in the same message.
3. Answer one question at a time. In Depth mode, write and test your solution. In Build mode, explain the code you keep.

Try `$debug My expense tracker total is wrong after deleting an item. I expected the total to decrease.`

Codex reads [AGENTS.md](AGENTS.md) for study rules and discovers the project skills under [.agents/skills](.agents/skills). You can also ask for a study session in plain language, such as “Quiz me on JavaScript closures.”

## Learning skills

### `$learn`
**The entry point.** Tell it what you want to learn, and it picks the right workflow for you. Use this when you're not sure which prompt to use.

**Use when:** You're starting a session and don't know where to begin.

---

### `$hint`
**Your main problem-solving tool.** First, you predict what should happen. Then, AI gives you the smallest hint needed — one level at a time, from a question all the way up to full code (only if you ask for it).

**Use when:** You're stuck on a problem, bug, or concept and want incremental help without being handed the answer.

---

### `$debug`
**Bug diagnosis through hypothesis testing.** AI asks what you expected, what happened, and what you think is wrong — then guides you to find the bug yourself.

**Use when:** Your code doesn't work and you want to understand *why*, not just get a fix.

---

### `$autopsy`
**Post-mortem after fixing a bug.** You fill in what happened, what you believed, what actually happened, and what you missed. AI classifies the bug and suggests prevention.

**Use when:** You just fixed a non-trivial bug and want to learn from it so it doesn't happen again.

---

### `$read`
**Understand unfamiliar code.** AI asks you concrete questions one at a time: "What does this input produce?" "What happens after iteration 3?" You reconstruct the mental model yourself.

**Use when:** You're reading someone else's code, old code, framework internals, or library source.

---

### `$code-review`
**Educational code review.** Before AI reviews your code, you identify the weakest part yourself. Then AI labels issues by severity and asks discovery questions instead of rewriting your code.

**Use when:** You've written something and want a senior-developer-style review that teaches you.

---

### `$test`
**Design tests before implementing.** You state the contract, identify the smallest passing/failing inputs, and derive test cases. AI exposes ambiguities in your spec.

**Use when:** You're about to implement a feature and want to think through edge cases first.

---

### `$explore`
**Explore design space.** You defend your current solution, AI offers conceptually different alternatives, then introduces constraints one at a time to stress-test your design.

**Use when:** You have a working solution and want to understand tradeoffs, or when you want to practice handling real-world constraints like scale, concurrency, or failure.

---

### `$arch`
**Architecture interview.** AI asks one focused question at a time about requirements, state, interfaces, failure modes, etc. You sketch the design; AI challenges your assumptions.

**Use when:** You're designing a non-trivial feature and want to think through it before coding.

---

### `$explain`
**Teach-back test.** You explain a concept in your own words, as if teaching a beginner. AI probes for gaps, vague terms, and contradictions — then gives a concise assessment.

**Use when:** You think you understand something and want to verify it.

---

### `$retrieve`
**Spaced retrieval practice.** AI reads your learning logs (if they exist) and asks you a short mix of prediction, debugging, and application questions from past material.

**Use when:** You're starting a coding session and want a quick warm-up to reinforce what you've learned.

---

### `$api`
**Learn an API deeply.** AI walks you through 7 questions: what problem it solves, what assumptions it makes, what alternatives exist, when *not* to use it, and its failure modes. Then it points you to official docs.

**Use when:** You encounter a new library, framework, or API and want real understanding, not just syntax.

---

## Learning Logs (Optional)

A lightweight folder for recording meaningful learning events. You don't need to update these after every interaction, but only when something sticks, or at the end of the day.

```
learning/
├── mistakes.md    # Bugs, misconceptions, recurring patterns
├── concepts.md    # Durable understanding worth keeping
├── questions.md   # Unresolved questions to revisit
└── review.md      # Retrieval prompts and review metadata
```

The `$retrieve` skill reads these files to personalize your review sessions.

---

## Adaptive Behavior

The toolkit adapts to you:

- **If you're solving things easily:** AI asks deeper "why" questions, introduces harder constraints, and reduces unnecessary prompting.
- **If you're struggling:** AI lowers the hint level, revisits prerequisites, and creates targeted practice — without just giving you the answer.

---

## Shipping Mode

This toolkit is for learning. When you need to ship:

> Just say **"ship this"** or ask for a direct implementation.

Codex will switch to normal engineering assistance. Start another study session with `$learn`.

---

## How It's Organized

```
AGENTS.md                      # Learning philosophy + the two modes
FRAMEWORK.md                   # Cadence: ~30h/week, 1-week modules, daily slots
SYLLABUS.md                    # The 12-week schedule — open this daily
tracks/
├── depth.md                   # JS/TS internals, logic, DSA   (Depth mode)
├── breadth.md                 # Backend, frameworks, DBs, prod (Build mode)
└── ai-systems.md              # LLM eng, RAG, agents, design, ML
projects/README.md             # The six project specs
00-labs/
├── depth/                     # Concept experiments + utility library
├── logic/                     # Logic drills, one file per problem
├── dsa/                       # Patterns and data structures
└── ml/                        # Python / notebook work
learning/                      # Learning logs + progress.md (hours, scores)
.agents/skills/                # 12 Codex skills, each with a SKILL.md
```

**Two modes.** Depth tracks (JS/TS, logic, DSA) default to guided practice. Build tracks (full-stack, AI, systems, ML) allow normal engineering help, on the condition that you can explain every file you keep. See [FRAMEWORK.md](FRAMEWORK.md#two-modes).

---

## Requirements

Use a Codex client with project skill support. The learning workflows use Markdown and require no package installation. To reuse the toolkit in another project, copy `AGENTS.md`, `.agents/skills/`, and the referenced plan, tracks, and learning logs. Merge instructions if the project already has an `AGENTS.md`.

See the Codex guides for [project instructions](https://developers.openai.com/codex/guides/agents-md/) and [skills](https://developers.openai.com/codex/skills/).
