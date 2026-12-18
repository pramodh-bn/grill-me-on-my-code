# Shipmas integration plan — December 16, 2026

Project: `all-vibes`, the same Grill Me on My Code product and public UI. The Shipmas project has joined Fetch.ai (main), Nebius (power-up), and Luxor (power-up). This is a plan, not proof that any sponsor service has run.

## One product, three useful actions

1. **Five-question interview:** A user enters a public GitHub repository in the UI. The backend fetches a pinned commit, scans a bounded set of code files, lets a model select and phrase the questions, and checks each cited literal in code. A server environment choice makes Fireworks inference available for the Fireworks demo and Nebius Token Factory inference available for Shipmas. On the Nebius path show actual model ID and measured latency, derived from the live response. Keep the fact verifier and scorer as code, independent of provider. Never show an unverified question or grade.
2. **ASI:One specialist agent:** A registered, reachable Fetch.ai uAgent accepts a public GitHub URL, immediately acknowledges the chat message, selects which repository evidence to inspect with the shared bounded tools, and asks a verified code-path question. On the builder's answer it chooses a relevant follow-up about an edge case, alternative, or validation step. Deterministic code verifies factual claims and computes the objective score; the agent must do real evidence selection and follow-up planning, not merely wrap the fixed five-question output. Return a clear timeout error if the bounded response cannot finish. The agent has a direct ASI:One handle and Agentverse identity; linking to the web UI alone does not satisfy this challenge. Hash sender identity locally before an authorized telemetry ping. Do not send raw addresses to the Shipmas endpoint. See [PRODUCT_VISION.md](PRODUCT_VISION.md) for the interview contract.
3. **Optional build/test in a sandbox:** After the five-question interview starts, a user may choose **Run in sandbox** to download a bounded archive of the pinned public commit into a fresh Luxor Linux VM and run one supported build or test command there. Return the real command, pinned SHA, exit status, duration, and bounded stdout/stderr as runtime evidence. A failed build or missing dependency is a visible result, never a fabricated success. Questions and grades continue to require verified source file:line facts; runtime logs are supplementary evidence. Keep this action separate from the under-20-second question-generation target; repository installation and test durations are unpredictable. This step must execute a real VM command or the Luxor power-up is not demonstrated.

## Sandbox execution boundaries

Validate the public GitHub URL and pin a commit first. Bound the transferred archive, extracted bytes, file count, and output size; refuse huge repositories before VM creation. Keep the Luxor key only on the server and never inject Nebius, Fireworks, GitHub, or user credentials into the guest. Transfer the pinned archive from the backend into a VM created with outbound networking disabled for execution. Run only an explicit supported command for the detected stack, with strict wall-clock and resource caps; treat package scripts and tests as untrusted code even inside the VM. Capture exit code and bounded stdout/stderr, then terminate the VM in a guaranteed cleanup path. Return a clear unsupported, dependency-missing, timeout, or execution-failed status rather than claiming every repository can compile.

No Luxor sandbox has run. Pramodh reports an existing $100 Luxor credit and an API key, correcting the earlier assumption that no credit or key was available. This Codex process and the current project .env do not contain LUXOR_API_KEY; a usable workspace, SDK connection, execution, and remaining balance have not been verified. Do not start a metered VM until Pramodh authorizes a bounded credit-consuming test. Nebius credits are separate from Luxor credits.

## Deployment boundary

Cloudflare can serve the public UI without a login wall. The current Next rewrite points to loopback and the Python API stores sessions in process memory: neither can simply be published as-is. Test Workers compatibility and CPU limits locally before selecting a free hosting path. Keep server-side API credentials out of browser bundles and git. For a free all-Cloudflare route, the interview backend needs a Workers-compatible implementation and persistent or signed session state. Keep the pinned-source verification and code scoring behavior identical in tests. An Agentverse-hosted agent may avoid maintaining a second always-on host, but verify that its external API calls, acknowledgements, and timeouts work before registration.

## Required proof and current status

| Integration | Proof to collect | Current status |
| --- | --- | --- |
| Fetch.ai | Valid Agentverse agent address, direct ASI:One handle link, immediate acknowledgement, real external API call and under-20-second response, hashed outside-user telemetry | Not built or verified |
| Nebius | Active model ID from account catalog, real inference/token use, UI badge from actual model ID and latency, public GitHub repo URL saved on the Shipmas project | Live Nebius CLI run succeeded using the catalog-listed -fast model in 4.906s; UI proof badge wired but unverified live; $25 existing credit authorized for limited tests |
| Luxor | VM actually runs a pinned repository build or test; real command, exit code, bounded output, cleanup and public proof link | No key/workspace configured or VM run tested; event credit availability unknown |
| Public UI | HTTP 200 without login, real interview and scoring, visible error states, feedback from outside users | Local only; no public URL or version |

## Order and reasons

1. Register or host the Fetch agent identity early because discovery takes time; prove a live ASI:One request before polishing the website.
2. Prepare one browser-facing interview API with server-side secrets and reliable sessions. Exercise the same endpoint from the UI and Fetch agent.
3. The Nebius inference path is wired to a server environment switch. A live call with the catalog-listed -fast model succeeded; display its actual model and latency from the response. Reject unavailable paths instead of silently switching.
4. Add the optional Luxor build/test action after the core interview is stable. Test real command output, bounded runtime, and teardown using confirmed available event credits.
5. Test the full flow locally. Request explicit approval before any push or publication; test the public URL in a clean browser and then record a Shipmas version and the peer-feedback loop.

Pramodh authorized limited Nebius testing from his existing $25 credit on December 16, 2026. No account creation, top-up, paid installation, Luxor charges, remote push, or publication has been authorized.


