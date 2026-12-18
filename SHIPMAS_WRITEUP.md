# Merry Shipmas submission draft

Shipmas project record: `all-vibes` (keep this existing project association).

## Project name

Grill Me on My Code

## One-line pitch

Turn a public GitHub repository into a five-question code defense check, with every question and result backed by a verified line of code.

## What it does

AI makes it easy to ship code. It does not guarantee that the person shipping it can explain the decisions hidden inside it. Grill Me on My Code helps builders practice that responsibility. Paste a public GitHub repository URL, answer five focused questions about its actual behavior, and get a report showing which facts you understood and where the code supports them.

The questions target details that matter during reviews and interviews: defaults used when data is missing, thresholds, tolerances, timeouts, and fallback paths. The service verifies each cited value against the source line before it shows a question. It calculates the score in code from the facts surfaced in the answers, rather than asking a model for an opinion.

## Who it is for

Solo builders preparing to demo or defend AI-assisted code, developers preparing for interviews, and teammates getting up to speed on an unfamiliar repository.

## Why it is different

Many tools answer questions about a codebase. This one asks whether *you* can answer them. Each assessment is tied to a specific repository revision and gives you evidence you can inspect yourself.

## Demo flow

1. Open the public app with no login.
2. Paste a public GitHub repository URL.
3. Review five cited questions, answer them, and submit.
4. See the score, the facts you surfaced or missed, and the supporting file and line for each.

## Honest current status

This is a submission draft, not a claim that the public app or scoring flow is live. The first build milestone passed: five line-verified questions from the test repository in 0.994 seconds, with per-stage timings in `TIMING_REPORT.md`. A local web UI and scoring API now exist; the public live link, adaptive follow-up, behavior-level verification, and Fetch.ai agent are not built or verified. See `SHIPMAS_TEST_PLAN.md` for observed and pending tests.

