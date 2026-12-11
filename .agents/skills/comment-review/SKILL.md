---
name: comment-review
description: Review comments against the Comments rules in AGENTS.md, delete the ones that fail, and list code to refactor instead. Use after changes that add comments, or when asked to review or clean up comments.
context: fork
---

# Comment review

Judge comments by the Comments section of the repository's `AGENTS.md`; read it first. A comment is _guilty_ until it proves it is public API JSDoc, CLI type JSDoc, or an outside fact. Its own claims ("important", "intentional", "required") are not evidence: read the surrounding code and trace the symbols it names.

## Scope

- With paths as arguments: every comment in those files.
- Otherwise: comments added or changed since the merge base with `main`, including uncommitted and untracked files (`git diff $(git merge-base HEAD main)` and `git ls-files --others --exclude-standard`).

Comments include `//`, `/* */`, `{/* */}` in JSX, `<!-- -->` in Astro markup, and CSS comments. `@ts-check`, `/// <reference>`, and `prettier-ignore` are directives, not comments. For `eslint-disable`, `@ts-ignore`, and `@ts-expect-error`, check the rule: suppressing one that catches real bugs is a refactor target.

## Steps

1. List every comment in scope with `file:line`. Done when the list covers the whole scope.
2. Give each comment one verdict:
   - **keep**: public API JSDoc describing the contract, CLI type JSDoc, an outside fact in one or two lines, or an issue link.
   - **trim**: holds an outside fact wrapped in narration or reasoning; cut it to the fact.
   - **delete**: restates the code, labels a section, narrates, or explains a design decision.
   - **refactor**: exists because the code is unclear or fragile: a magic value, a value duplicated across files, a "must match" note, a workaround for our own type or design, or code that would read as arbitrary without it. Name the change that makes the comment unnecessary.

   Done when every comment has a verdict.

3. Apply the trims and deletions. Edit comments only; leave refactor comments in place until their refactor lands.
4. Run `pnpm fmt`.
5. Report:
   - Counts of kept, trimmed, and deleted comments.
   - Refactor list: `file:line`, what the comment papers over, the proposed change.
   - Close calls you kept, with the reason.
