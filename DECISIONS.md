# Gate 1 decisions

Project started December 14, 2026. This document fixes the first test's behavior before implementation.

## Happy path

1. Accept a public GitHub repository URL with an owner and repository name. Reason: the app needs a reproducible, bounded source of code.
2. Fetch the default branch's commit and a capped list of code files. Record the commit SHA. Reason: citations and answers must refer to one immutable version, and a cap protects the 20-second budget.
3. Search source lines for explicit defaults, thresholds, tolerances, timeouts, and fallbacks. Keep each candidate's file, line, exact source text, and claimed value. Reason: cheap extraction reduces model input and makes later checks possible.
4. Ask the Fireworks Ultra-fast inference router to select and word five useful questions from those candidates. Reason: the model improves question quality; it does not invent evidence or award points. Nexus is used to connect the coding agent during development, not as this application's model ID.
5. Recheck every selected candidate against the fetched source line. Only display verified questions. Reason: every question must have a real file:line and value.
6. Show total elapsed time and timings for fetch, scan, model, and verify. Reason: the first milestone is five questions in under 20 seconds, measured end to end.

## Small variations that fail badly

| Case | Response and reason |
| --- | --- |
| Empty repository | Show “No source files found”; no questions or score. There is no evidence to cite. |
| Huge monorepo | Use explicit file and byte caps, report that the scan was partial, and avoid claiming complete coverage. Unbounded fetches would break the latency target. |
| Fewer than five verified facts | Return the verified count and a clear “not enough facts” status; never fabricate the remainder. Accuracy takes priority over a five-question count. |
| Private or invalid URL | Reject unsupported URL shapes; report GitHub 404/permission errors clearly. Public access is the only supported input for this milestone. |
| Non-code repository | Report that no supported code files were found. A prose-only question would not meet the source-code fact contract. |
| GitHub rate limit or network error | Show the provider error and retry guidance; never return a partial result without labeling it. |
| Fireworks timeout, invalid key, or model error | Show the stage that failed and the elapsed time. No model-generated question is accepted without verification. |

## Invariants

- Every displayed question has a verified file:line from the fetched commit. A fact is valid only when its cited line contains its claimed value.
- Every displayed grade cites the verified fact behind it. The model may phrase a question, but cannot assign a score.
- Score = surfaced asked facts / total asked facts. No score exists when the denominator is zero or evidence verification fails.
- The Fireworks key is read from an environment variable and sent only by server-side code. Never put it in source, a URL, or browser code.
- A scan of a subset of files is labeled as such. No claim of whole-repository understanding follows from a capped scan.

## Error ownership

| Error | Who absorbs it and why |
| --- | --- |
| Malformed URL or non-public repository | User sees a specific correction message; the input cannot be processed as specified. |
| Fetch, rate limit, and timeout failures | Service shows the failed stage and retry guidance; provider outages are not user mistakes. |
| Candidate with mismatched source value | Service drops it and counts the rejection; the user never sees unsupported evidence. |
| Model outputs an unknown candidate or malformed response | Service rejects that output and reports insufficient verified questions if necessary. A model error cannot weaken evidence rules. |
| Answer omits a fact | User sees an unsurfaced fact with its citation; the code scorer awards no point for it. |

## Scope of the first test

The first milestone is a command-line test against `https://github.com/pramodh-bn/conversation-sparring`. The public web UI, login-free deployment, and live URL are later work and require separate approval before publishing. The timing target is measured from invocation through final verified output; passing unit tests alone does not prove it.
