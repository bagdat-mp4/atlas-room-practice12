# Hypothetical background-agent task - Issue 2

This is a proposed task design for the lesson. It is not a claim that a paid background agent was run.

Goal: add a regression test for the 121-minute feedback in issue #2. Read issue #1 and the acceptance criteria before starting. Use the captured baseline and the existing fictional Atlas 204 fixtures. Create a feature branch from the pinned baseline. The test must fail on the old feedback and pass after the approved feedback fix.

## Boundaries

- Ephemeral isolated Linux workspace; one repository checkout; Node.js 22 already installed.
- Maximum runtime 10 minutes, 2 CPU cores and 1 GiB RAM. Stop at the limit and return partial logs.
- Read access: repository source, existing tests, acceptance criteria and baseline evidence.
- Write access: only `tests/duration-feedback.cjs` and a new `evidence/agent-issue2/` directory.
- Allowed commands: inspect tracked files, `git diff`, local feature-branch commits, `node --test tests/duration-feedback.cjs`, `npm test`, and the differential verification command.
- No dependency installation. No outbound network access in the worker. Use no real users, bookings, credentials or production data.
- No changes to booking rules, fixtures, existing assertions, workflow permissions, application styling or unrelated files.
- No secrets, production access, deployment, direct main push, force push or merge commands.

## Required output

Return the feature branch, a small diff, exact commands, raw output, exit codes and the baseline/final references. Include a PR description linking issues #1 and #2, a list of changed files, results, risks and limits. A trusted human-operated publishing step can open the PR from this output; the sandbox gets no GitHub credential. Never claim that a PR was opened or a check passed unless there is actual evidence.

## Acceptance and human approval

Verify unavailable/TOO_LONG for 121, the 120-minute limit, the actual requested duration, an actionable instruction, and a second excessive duration. Retest 0 and 120 minutes, strict future time, overlaps, blocked rooms, both adjacent endpoints, and unchanged bookings. Preserve all original tests.

The author inspects the diff and test evidence. An independent named teammate then reviews it, leaves two substantive comments, receives the author's answers and approves the current commit. Required checks must pass. Missing evidence, failed checks or requested changes mean NO MERGE. The agent may not approve its own work or substitute AI feedback for human approval.

## Rollback

Before merge, leave the PR open or close it without changing main. After an approved merge, create a separate revert branch and PR based on the merge commit; run the original and regression tests, obtain human review and merge the revert. Do not rewrite shared history. Restore a demo only through its normal version/rollback action after human approval.
