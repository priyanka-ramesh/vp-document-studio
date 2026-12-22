# Git and GitHub Skills Plan

VP is intentionally developed as a Git learning project. Keep changes small and understandable. Do not bundle unrelated features into one commit.

## Skills to practise

1. **Repository basics:** `git init`, `git status`, `git log`, `.gitignore`, staging and commits.
2. **Commit discipline:** stage selected files, inspect `git diff --staged`, write descriptive conventional commits.
3. **Branching:** create feature branches, switch branches, merge and delete completed branches.
4. **Remote workflows:** create a GitHub repository, add `origin`, push branches and fetch/pull updates.
5. **Pull requests:** open PRs, write summaries and test plans, review diffs, request/reply to review comments, merge PRs.
6. **Conflict resolution:** deliberately create a conflict in a documentation file, resolve it, run tests and complete the merge.
7. **Issue management:** create issues with reproduction steps, expected/actual results, acceptance criteria and labels.
8. **GitHub Projects:** track Backlog → Ready → In progress → Review → Done.
9. **Quality gates:** run source checks, unit tests and production builds before merging.
10. **Releases:** update version, changelog, create a Git tag and publish a GitHub Release.
11. **Recovery:** practise `git restore`, `git revert`, `git stash` and safe branch recovery. Avoid destructive reset commands until their effects are understood.
12. **Documentation:** keep README, architecture, security, feature status and test checklist current.

## Suggested feature branch workflow

```powershell
git switch main
git pull
git switch -c feat/json-tree-table-improvements
# make one focused change
npm run check:source
npm test
npm run build
git status
git diff
git add src docs README.md
git diff --staged
git commit -m "feat(json): improve tree and table inspection"
git push -u origin feat/json-tree-table-improvements
```

Then open a Pull Request on GitHub. Include: purpose, changes, screenshots where useful, commands run, test results, known limitations and a linked issue.

## Suggested commit types

- `feat`: new user-facing capability
- `fix`: bug fix
- `test`: tests only
- `docs`: documentation
- `refactor`: internal restructuring without intended behavior change
- `style`: formatting or visual-only change
- `chore`: tooling, dependency or maintenance change

## GitHub repository milestones

- **Milestone 1 — Stable foundation:** app boots, tests/build run, README and security notes are accurate.
- **Milestone 2 — PDF quality:** improve page preview and organizer interactions; add PDF fixtures and tests.
- **Milestone 3 — Data quality:** expand JSON tree/table edge-case coverage and converter fixtures.
- **Milestone 4 — Automation:** add CI workflow for install, source check, tests and build.
- **Milestone 5 — Release discipline:** versioned releases, changelog and tagged release notes.

## Definition of done for every feature

- Scope and acceptance criteria are clear.
- Feature branch is used.
- Implementation is focused and typed.
- Success and failure cases are tested.
- `npm run check:source`, `npm test` and `npm run build` pass.
- Manual test checklist is updated if behavior changed.
- README/docs/changelog are updated where relevant.
- PR is reviewed and merged; no unrelated changes are included.
