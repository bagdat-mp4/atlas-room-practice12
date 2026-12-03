# AI review log

Read-only review scope: the baseline-to-feature diff, original and new tests, UI rendering and the packaged Bolt page. Tool: ChatGPT (Codex); exact model snapshot not exposed. Security, performance and tests are simulated perspectives of the same assistant, not three people or a replacement for human review.

Prompt: Review the PR diff without editing files. Check security, performance and test coverage separately. Give a file/line reference, severity and a reproducible basis for each finding. Classify each claim as confirmed, unverified or unsupported. Do not invent findings or approvals.

| ID | Perspective / claim | Severity | Evidence and independent check | Classification / result |
| --- | --- | --- | --- | --- |
| S1 | Repeating the duration might reflect unsafe raw input. | Medium if present | `dist/app/checker.js:17` requires a finite integer duration and forms a numeric interval. Line 23 uses its numeric difference. The existing UI assigns feedback through textContent. Malformed-input tests still pass. | Unsupported as a vulnerability in this diff. |
| P1 | Dynamic feedback could slow the checker. | Low | `dist/app/checker.js:12` constructs one short string; no new loop, network call or dependency is added. The pre-existing booking lookup is unchanged. This is code inspection, not a performance benchmark. | Unsupported as a material regression; no speed claim is made. |
| T1 | The old tests allow incomplete feedback. | Medium | `tests/contract.cjs:17` only requires a non-empty message. New assertions at `tests/duration-feedback.cjs:14` fail for both 121 and 180 on the saved baseline. | Confirmed, resolved by the 11 focused tests and the feedback fix. |
| T2 | The standalone Bolt page can serve an older embedded checker after the source changes. | Medium | The baseline live UI showed the old message. Bolt's page contained both an executable checker and an embedded source-download copy. These copies must be checked separately from `dist/app/checker.js`. | Confirmed packaging risk. Bolt updated both copies; final browser evidence and bundle audit must agree before publishing. |

Verification performed separately from the Bolt generation: baseline source matches the pinned GitHub commit; 37 tests pass in the second checkout; the 2 expected baseline failures are reproduced; 2,856 combinations preserve decisions and other feedback; rule/fixture bytes and original test files are unchanged. Raw evidence is committed under `evidence/lesson13/`.

Human review status is recorded separately on the PR. This AI review grants no merge approval.
