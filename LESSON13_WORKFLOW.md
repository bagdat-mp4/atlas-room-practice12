# Lesson 13 - Team Workflow and Collaboration

The task pages call this Practice 13. The submission example on pages 31-32 calls it Practice 14. This work follows the nine tasks in the supplied Lesson 13 practice, not the earlier low-code comparison.

## Team and roles

| Person | Account | Work and status |
| --- | --- | --- |
| Amantay Bagdat | bagdat-mp4 | Author; implementation, test verification, PR and report preparation with AI assistance. |
| Dias Tursynbek | DiasTursynbek | Designated independent reviewer. His own review is still required. |
| Amantay Bekzat | AmantayBekzat | Additional reviewer account supplied by the author; no completed contribution is claimed. |

Class: Thursday, 14:00-17:00 (Almaty). Author ID: 24B031645.

## Traceability

- Repository: https://github.com/bagdat-mp4/atlas-room-practice12
- Reproducible baseline: `01c302c4ad986a291f453f421274a1039e8c6602`.
- Feedback issue: https://github.com/bagdat-mp4/atlas-room-practice12/issues/1
- Regression issue: https://github.com/bagdat-mp4/atlas-room-practice12/issues/2
- Branch: `fix/duration-feedback-lesson13`.
- Candidate source: https://github.com/bagdat-mp4/atlas-room-practice12/tree/fix/duration-feedback-lesson13
- Bolt project: https://bolt.new/~/sb1-rc7hzhwx
- Public demo: https://smart-campus-room-av-k08l.bolt.host/practice13.html#code
- Main is the baseline until the human review gate passes. A working candidate is not evidence of a merge.

## The change

At 12:00, a 121-minute request used to show `Use a duration of 120 minutes or less.`

The code-based checker now shows `Maximum duration is 120 minutes. You requested 121 minutes. Shorten your request to 120 minutes or less.` The actual number is calculated from a validated interval. Other messages and all decisions stay the same. The existing low-code Form.io implementation is outside this change.

## Acceptance criteria

| ID | Required behavior | Evidence |
| --- | --- | --- |
| AC1 | Start strictly after the fixed 09:00 clock. | Original tests and new future-time check. |
| AC2 | Duration greater than 0 and at most 120 minutes. | 0, 120, 121 and 180-minute cases. |
| AC3 | Positive overlaps are unavailable; endpoint contact is allowed. | Original overlap tests and four endpoint cases. |
| AC4 | Blocked room is unavailable. | Original and focused tests. |
| AC5 | Clear result; existing bookings stay unchanged. | Before/after arrays, fixture hashes and differential check. |
| AC6 | Invalid input has understandable feedback. | Message assertions, original malformed-input cases and UI screenshots. |

## Verification

All 26 original tests pass on the baseline. The 11 new tests first run against the preserved baseline: 9 pass and 2 fail because 121 and 180 are missing from the message. After the fix, all 37 pass in Bolt and in the separate local checkout. The original assertions were not edited.

`node tools/verify-lesson13.cjs` compares 2,856 input combinations with the baseline. All decision codes and availability values match; every message outside TOO_LONG matches. Booking values, booking order, booking-rules.js and fixtures.js stay unchanged.

Raw Bolt output is under `evidence/lesson13/tests-before.txt`, `duration-feedback-vs-baseline.txt`, and `tests-after.txt`. Separate local output has the `local-` prefix. Do not confuse these environments.

## Merge gate and review

`booking-tests` runs all 37 tests and the differential check. `human-review` requires a real review from DiasTursynbek or AmantayBekzat, different from the PR author, on the current commit. The same reviewer must leave at least two substantive comments. The character minimum is a basic filter; the author must still check that the comments discuss the code or acceptance criteria.

No extra repository write access is needed for a reviewer to use the public PR. The workflow only reads review evidence. If comments, approval or checks are missing, the decision is **NO MERGE**. AI feedback does not satisfy this human gate.

The final reviewer should inspect the diff, compare issues #1 and #2, check the test logs, ask two useful questions or identify two concrete findings, and then choose Approve or Request changes. The author must answer each comment and rerun checks after any repair.

## Reflection

The regression first exposed a gap in the older tests: a non-empty message could pass without telling the user their requested duration. The second duration prevents a hard-coded 121-minute message. Checking the standalone Bolt page also matters because it contains a separate embedded copy of the code. Direct repository links make the source available to the teacher. Independent human review remains a separate final step.

## Submission

Send the final report, screenshots and direct source/demo links to `b.azimkhanov@kbtu.kz` at the end of class. The handout's email example is `AI-Driven Software Engineering Practice #14, Amantay Bagdat, 24B031645`; the main task pages say #13, so keep both lesson and submission label visible. Include the class time, actual team contributions, AI tool identity and final review/merge status. Do not submit OneDrive links or ZIP/RAR archives.

AI tools used: Bolt.new Standard and ChatGPT (Codex). Their exact model snapshots are not exposed in the recorded interfaces; no version is invented. Bolt performed the feedback change and 11 new tests. ChatGPT coordinated the workflow, checked the exported code in another checkout, prepared the gates and report, and tested the UI.
