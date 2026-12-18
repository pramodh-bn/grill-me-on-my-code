# Gate 1 timing report — December 16, 2026

Target: five verified questions from `https://github.com/pramodh-bn/conversation-sparring` in less than 20 seconds, measured from CLI start through output.

## Attempt from this workspace

| Step | Elapsed seconds | Result |
| --- | ---: | --- |
| URL validation | Included in fetch | Passed |
| GitHub fetch | 0.033 | Failed: outbound socket blocked by this environment (`WinError 10013`) |
| Candidate scan | Not run | Requires fetched files |
| Nexus Auto selection | Not run | Requires candidates; outbound access is also unavailable here |
| Evidence verification | Not run | Requires model selection |
| Total observed | 0.033 | Failed before five-question output |

**20-second target: unverified.** The short observed failure time is not a successful benchmark. The local pipeline test uses mocked fetch and model responses; it verifies control flow and timing fields, not external latency or question quality. Nine unit and pipeline tests passed. No Nexus model call was made, so no Fireworks credits were used.

## Retry after Codex restart

The project configuration parsed with the requested network and proxy settings, but the managed command runner still rejected the first GitHub socket with `WinError 10013`. The retry ended after 0.018 seconds. No scan, model call, or evidence verification ran. This indicates the current execution policy has a network restriction that the project configuration did not lift.

## Run from Pramodh's PowerShell

The program reached the Fireworks call, then Fireworks returned HTTP 403 after 1.108 seconds total. This confirms that the public GitHub fetch and local candidate scan completed in that run, but no questions or per-stage success timings were produced. The program now extracts a short, redacted Fireworks error detail for the next run. The cause of the 403 is not yet known.

The app model was subsequently changed from Nexus Auto (`auto`) to the Fireworks Ultra-fast inference router supplied by Pramodh. The latest supplied router ID ends in `flash-1017-ultrafast`. Nexus remains the separate coding-agent connection required for building the project. This router configuration has not yet been tested live.

To complete the benchmark, run `python grill.py https://github.com/pramodh-bn/conversation-sparring` from a machine or deployment with outbound HTTPS access and `FIREWORKS_API_KEY` set. The CLI prints fetch, scan, model, verify, and total seconds. Record the JSON output and check all five citations at the pinned commit.

## Current session retry

After Pramodh completed the Nexus setup, the local unit suite passed again (9/9). This managed runner still rejected the first GitHub socket with `WinError 10013` at 0.038 seconds. The Fireworks request did not run, so this attempt provides no five-question result or meaningful end-to-end timing. Nexus routing in Pramodh's restarted Codex session cannot be established from this runner; the installed Nexus CLI here reports that no Node version is active. The next live benchmark must run in a shell with outbound HTTPS access.

## Live PowerShell attempt with the 1017 Ultra-fast router

Pramodh ran the CLI from a network-enabled PowerShell. GitHub fetch and candidate scanning reached the Fireworks request, which returned an HTTP-success response with `choices[0].message.content` equal to null. The previous parser raised an uncaught `AttributeError`, so no five-question output, finish reason, or step timing was captured for that run. The response may have exhausted the small output budget in reasoning, but the actual finish reason was not recorded. The code now requests 2,048 output tokens at low reasoning effort and reports the finish reason and completed-stage times if answer text is still absent. The updated parser and failure timing tests pass locally (11/11); another live run is needed to verify the 20-second target and question quality.

## Final Gate 1 result: December 16, 2026

The network-enabled runner fetched the public repository at commit `f06aa89196865af2573a1ef62e3e265a9a000d83` and returned five questions with literal values verified against their pinned source lines. The earlier live PowerShell run took 2.034 seconds and surfaced an ambiguous question mined from a docstring. Excluding Python prose and duplicate fallback facts, adding `MIN_`/`MAX_` settings, and requesting one literal per question corrected that quality issue. A subsequent attempt at low reasoning effort exhausted 2,048 output tokens without an answer (2.722 seconds); Fireworks' documented `reasoning_effort="none"` then returned the final five questions.

| Step | Final elapsed seconds |
| --- | ---: |
| Fetch 12 files | 0.374 |
| Scan 10 candidates | 0.014 |
| Fireworks Ultra-fast selection | 0.605 |
| Verify and format citations | <0.001 (rounded to 0.000) |
| **Total** | **0.994** |

The five final citations are `app/character.py:85`, `app/character.py:182`, `app/character.py:190`, `app/coach.py:73`, and `app/graph.py:27`. All five cite actual code literals; zero model proposals were rejected and the repository scan was complete. **20-second target: passed** in this run (0.994 seconds). The 14 local tests pass. The exact-match scorer has been unit-tested but has not been exercised by a live interview UI. Nexus coding-agent routing and a public web deployment were not independently verified in this benchmark.

## Local UI and API integration ? December 16, 2026

From the Next development server through its same-origin `/api` rewrite, the public `conversation-sparring` repo at commit `f06aa89196865af2573a1ef62e3e265a9a000d83` returned five questions. Python generation took **1.332 seconds**; the HTTP client observed **1.385 seconds** total. The grading endpoint returned **0/5** for five unanswered questions and re-fetched source at the pinned commit. This measures one warm local run, not a deployed site or sustained load. The CLI stage breakdown above is a separate prior run.

## Nebius Token Factory run on December 16, 2026

Two requests using the configured regular `deepseek-ai/DeepSeek-V4.1-Flash-1017` timed out during the model stage: 8.074 seconds total (7.197 model) and 15.957 seconds total (15.206 model). The read-only model catalog listed that model and `deepseek-ai/DeepSeek-V4.1-Flash-1017-fast`. No answer was returned from either timed-out request; whether Nebius billed those requests was not checked.

One live CLI request using the catalog-listed `-fast` variant succeeded: GitHub fetch 0.713s, scan 0.011s, model 4.182s, verify under 0.001s, total **4.906s**. It returned five code-verified questions from the pinned commit with zero rejected proposals; the response reported `deepseek-ai/DeepSeek-V4.1-Flash-1017-fast` and 2,000 completion tokens. This establishes the under-20-second target for this one Nebius CLI run. Production and live browser behavior remain unverified.

## Nebius interview after output budget fix (December 16, 2026)

A live `--interview` run against `pramodh-bn/conversation-sparring` with `deepseek-ai/DeepSeek-V4.1-Flash-1017-fast` generated five cited questions in **3.877 seconds**. The terminal path then collected five blank test answers and re-fetched the pinned commit before computing a 0/5 score. End-to-end command wall time including uv startup and grading was approximately 11.8 seconds. This one successful run does not prove that every Nebius response finishes within 20 seconds; incomplete outputs still fail without a grade.

## Nebius Responses API experiment (December 16, 2026)

On the EU shared endpoint, one model request using the fast DeepSeek model completed in 2.870 seconds with five verified proposals (0 rejected); the response reported 1,744 reasoning tokens and 1,868 output tokens. A separate full CLI interview with `NEBIUS_API_STYLE=responses` generated five cited questions in 5.819 seconds and completed pinned-commit grading with blank test answers. This is a limited live check on existing credits, not a latency guarantee or a dedicated deployment.

After accounting for the warning that region-specific shared endpoints can change, the Responses adapter uses the default Nebius hostname. A separate full CLI interview through that hostname generated five cited questions in **1.479 seconds**, then completed the pinned-commit scoring check with blank answers. This is one observed run on shared inference, not a guaranteed latency or production availability.

## Builder's interactive CLI run (December 16, 2026)

Pramodh's PowerShell `--interview` transcript reported **4.496 seconds** from starting question generation through five verified questions at commit `f06aa89196865af2573a1ef62e3e265a9a000d83`. All five questions showed a file and pinned line citation. His deliberately different answers scored **0/5**; the CLI displayed each expected literal and citation after answering. The transcript does not expose the selected provider, per-step times, or the time spent answering and re-fetching evidence for grading. Therefore it verifies the five-question generation latency for this run, not an under-20-second bound for the entire human-interactive interview.

## Builder's second interactive run and scoring correction (December 16, 2026)

Pramodh's next CLI transcript generated five cited questions in **5.552 seconds**. He answered `0`, `0`, `30`, `6`, and `2`, while the verified code facts were `0`, `0`, `30.0`, `6`, and `2`. The old lexical scorer reported **4/5**, incorrectly rejecting the numerically equivalent `30`. The scorer now compares numeric literals by decimal value, so those answers would produce **5/5** on the same verified evidence; this corrected outcome was confirmed with local unit tests, not by rerunning Pramodh's interactive session. The updated CLI also prints generation stage times and machine time for recheck and scoring on the next run; his transcript predates that display change.
