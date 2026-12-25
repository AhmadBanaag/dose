# DOSE Project Guidelines

## `commit` Shorthand Workflow
Whenever the user types `commit` (alone or with an optional message/note):

1. Check `git status` and `git diff --stat` to inspect all modified, added, and untracked files.
2. If there are no changes to commit, report that the working tree is clean and stop.
3. Exclude obvious secrets or temporary/generated files (e.g., `.env`, credentials, build artifacts, `node_modules`).
4. If application source files changed and haven't been verified yet, run `npm run build` first; do not commit if the build fails.
5. Stage the intended project changes with `git add` and commit with a clear, concise message:
   - If the user provided a message after `commit`, use it (polished lightly if needed).
   - Otherwise, write a Conventional Commit message matching the repo history (e.g., `feat(home): redesign main screen launcher with XP bar`).
6. Report the commit hash, commit message, and summary of committed files (`git log -1 --stat`).
7. Do **not** run `git push` unless the user explicitly asks to push.
