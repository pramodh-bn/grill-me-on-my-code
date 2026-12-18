# Product vision: defend the code you built

Started December 14, 2026. This is a new project inspired by an interview experience; no code from the earlier HackerRank submission is reused.

## Why this exists

In a time-limited, AI-assisted build, shipping code is only one part of the work. The builder must be able to explain the behavior, inspect what the AI got wrong, justify a decision against alternatives, and say what would happen at the edges. Pramodh's HackerRank Orchestrate experience is the motivating example. The public challenge material confirms that submission included a subsequent AI interview; the description of that interview's progression comes from Pramodh's account and local notes, not from a public interview transcript.

The official feedback exposed four distinct gaps: the recorded AI collaboration did not show enough active checking and targeted correction; narrow interview answers lacked concrete evidence and tradeoffs; the submitted budgeting implementation was judged too fixed to be an implemented AI agent; and output advice often needed to be more specific to the evidence. A local evaluator passing its own checks does not establish that the submission meets an external interview or agent rubric. These are lessons for the new product, not claims that this product already solves them.

**User promise:** Help me understand my own code well enough to explain it clearly to another person. Rehearse on *my public repository*: show the evidence, ask one question at a time, expose what I cannot yet explain, and help me improve until I can explain the behavior, edge cases, and choices in my own words. The motivating experience included failing an interview after an AI-assisted build; this product should respond with useful practice, not judgment.

## Interview progression

1. **Explain the behavior.** Follow a real code path: what happens when a value is absent, a request times out, or an input is rejected? Cite the specific lines that support the question and factual answer. Ask the builder to explain the path before revealing the answer.
2. **Check a decision and its evidence.** Present one concrete behavior or output and ask whether the supporting code and tests justify it. Follow with an edge case and a targeted correction request. The interviewer should press for the narrow answer first, then a source-backed example. For an AI-assisted build, ask what the builder checked, what discrepancy they caught, and how they verified the correction. A repository alone may not contain the original AI conversation; do not claim it does.
3. **Defend a choice.** Ask why the current approach was chosen, what a plausible alternative would change, and what it costs to fix or defer a failure. Show code, tests, or documentation for observable claims. Treat undocumented intent as a question for the builder, then label their answer as their explanation rather than a repository fact. Follow-ups should respond to the answer, not just advance through a scripted list.

An illustrative drill inspired by the earlier campaign project: “What happens when the secondary metric is missing?” → “Which branch prevents an unsupported allocation?” → “What would change if you treated missing as zero?” → “Why was that tradeoff acceptable under the deadline, and how did you check the AI-generated implementation?” These are *example prompts*, not verified questions about the current demo repository. The interviewer must inspect the chosen repository before attaching source citations or grading any claim.

## Learning loop: diagnose, teach, retry

A score is a diagnostic, not the product outcome. For each code path, first let the builder explain what happens and why. Identify the *specific* gap: missed branch, mistaken default, unsupported claim, or an alternative whose consequences they cannot explain. Show the relevant source lines and a short causal explanation. Offer a progressively stronger hint before revealing the answer, then ask the builder to explain the path again in their own words. End with a related but different edge case to see whether the understanding transfers beyond a memorized value.

The debrief should give concrete next actions: the file and lines to read, the misconception to revisit, a small case to trace, and a follow-up question to retry. Show progress as what the builder can now explain with evidence. Do not reward confident phrasing that contradicts the code, and do not shame a builder for saying “I don't know.” An honest uncertainty followed by a correct source-backed explanation is a successful learning step.

For a text-only first release, each turn is a written question, written answer, targeted feedback, and follow-up. Keep the full exchange visible so the builder can review what they initially believed, what changed, and how they checked it. Voice is outside the current scope.
## Evidence and scoring contract

- Pin the public repository to a commit. A factual assertion earns a file:line citation only after code checks that the line at that commit supports the stated value or behavior. The current verifier proves literal values on a cited line; control-flow and multi-line behavior need new verification logic before they can be presented as verified facts.
- Keep the objective score as `verified facts surfaced / verified facts asked about`. Recheck source evidence at scoring time. Never score a fact whose evidence cannot be verified, and never count an unverified fact in either numerator or denominator. Explain a dropped fact explicitly rather than silently skipping it.
- Show a separate **defense debrief** for reasoning: the question, the builder's stated rationale, supporting code or tests, an alternative to consider, and an open question. Do not turn subjective plausibility into an automatic numeric score or claim that code reveals the author's intention. When a claim lacks evidence, say “not established by this repository.”
- A good interview question connects a value to a consequence. “Why is the timeout 30 seconds, what happens after it, and what would a shorter timeout change?” is better than five independent “what is this constant?” questions. Keep the literal-value component objectively gradeable; mark the tradeoff discussion as a reflection.
- A repository cannot prove a historical AI prompt, an actual review, or a correction that is not captured in its artifacts. Offer the builder a place to attach or describe that evidence; identify it as user-provided. Do not manufacture a transcript.

## Product shape and agent responsibility

The web experience is an **interview workspace**: public repo URL, interview lens, one question and pinned evidence at a time, short answer, adaptive follow-up, and debrief. The terminal CLI is another way to run the same interview. Both call the same source fetch, verification, session, and scoring code. The UI should not send private repositories or server credentials to the browser.

For the Fetch.ai track, a specialist agent can offer a bounded service: given a public repository and a requested angle, inspect a code path, choose the next evidence to gather, ask a source-grounded question, and adapt one follow-up to the builder's answer. Tool selection and question planning must actually be the agent's work; deterministic code still owns URL limits, evidence verification, and scoring. A fixed five-question template with an agent wrapper would repeat the issue identified by the official feedback. The agent must be independently reachable through the event's required agent channel; a web URL alone does not make it an agent. The UI and CLI can share its interview engine once implemented and tested.

Initial lenses should be honest about coverage. General can work now on literal defaults and limits. Backend, frontend, and security need lens-specific code paths and verified questions before being advertised as live. Design defense can include ungraded reasoning prompts, with source-backed facts kept distinct. Security must not infer a vulnerability merely from a suspicious-looking line.

## Next vertical slice

1. Choose one public demo repository and one behavior with a real branch or fallback, not just a constant. Record the exact source lines and a meaningful edge case; build a verifier for that evidence type and a test where a nearby but incorrect branch is rejected.
2. Generate one initial explanation question and one adaptive follow-up about a decision or alternative. Keep factual scoring deterministic and display the open-ended debrief separately. Check a real CLI session and a real web session against the same pinned commit.
3. Only then connect the specialist agent. Prove that it chooses evidence and a follow-up, invokes the real repository tools, acknowledges promptly, and returns a bounded, cited result or a clear error. Measure first-question latency separately from the time a human spends answering.

**Assessment warning:** The current numeric scorer matches a value anywhere in an answer, so an answer listing several candidate numbers can pass without showing understanding. Literal-value verification also does not prove the branch is reachable or that a model-worded question accurately describes it. Do not present this score as demonstrated comprehension; use a source-grounded behavior explanation and an adaptive transfer question as the next acceptance test.

**Current status:** The first CLI test produced five cited literal questions under the target in measured runs; a later CLI session scored exact answers (including numeric equivalence such as `30` and `30.0`). The questions are too configuration-focused to realize the interview above. The local UI and CLI do not yet provide adaptive follow-ups, behavior verification, or an agent. This document is a direction and acceptance contract, not a claim those features exist.


