# Merry Shipmas test status ? December 16, 2026

Project: `all-vibes` (confirmed by `ms_next_step`). The event record currently reports no shipped version, no real users, and no working public link. Keep this existing project association.

## Observed tests

| Check | Result | Evidence |
| --- | --- | --- |
| GitHub repo to five line-verified questions | PASS | Pinned `conversation-sparring` commit `f06aa89196865af2573a1ef62e3e265a9a000d83`; 5 questions, 10 candidates, no rejected proposals, 0.994 seconds end to end. See `TIMING_REPORT.md`. |
| Core verifier, scorer and API tests | PASS | `.venv\Scripts\python.exe -m unittest discover -s tests -q`: 54 passed on December 17, including the stateful Fetch interview flow. |
| Bad repository URL | PASS | An extra path segment returns a clear JSON error without a provider call. |
| Frontend UI build | PASS | TypeScript typecheck and Next production build completed; the local page returned HTTP 200 with no demo banner. Browser interactions and mobile layout remain unverified. |
| Server-side session and grading API | PASS locally | The Next proxy returned five real questions from the public test repo; empty answers scored 0/5 and an answer with the timeout value scored 1/5. Expected values were absent from the question response; grade refetched pinned source. |
| Public URL with no login wall, mobile flow, external-user trial | NOT TESTABLE | No public app has been deployed or published. Deployment needs Pramodh's approval. |
| Shipmas feedback loop | NOT STARTED | Current event record: 0 notes given of 2, 0 received of 2, 0 feedback-driven changes logged of 1. Requires a working app that others can use. |
| Nebius provider route and response proof | PASS CLI; UI badge untested live | Live Nebius `DeepSeek-V4.1-Flash-1017-fast` generated five verified questions in 4.906 seconds (4.182s model, 2,000 completion tokens). Two calls on the regular model timed out. API modelRun and UI rendering have mocked tests and typecheck, but no live UI flow yet. |
| Nebius public repository proof | NOT STARTED | The Shipmas project record lists a public GitHub repository URL as an outstanding challenge item; the test input repository is not this new project's source repository. |

## Next tests

Run the full interview in a browser and inspect the five pinned citation links, error copy for a private or invalid URL, and mobile layout. A local API integration passed with a real public GitHub repository, but browser click flows and GitHub rate limits have not been verified. A public deployment needs a production session strategy and Pramodh?s approval. Then test the public URL without login and record a first version on Merry Shipmas.

The event book reports submissions close **Sunday, December 20, 2026 at 02:59 America/New_York**. This local report does not submit anything or change the event project record.

## Sponsor integration status

The same UI will be the project?s public surface, but a working ASI:One agent is a separate required entry point. The Nebius CLI path now has one successful live inference run and the badge is wired, but the live UI badge remains unverified. Luxor must execute a real VM command; Fetch.ai needs a reachable uAgent. See `SHIPMAS_ARCHITECTURE.md` for the scoped flow and spending gate.
