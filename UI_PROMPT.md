# UI generation prompt for Grill Me on My Code

Paste the prompt below into Lovable or Vercel v0. Generate the interface and export its source code for review. Do not publish it yet.

---

Build a polished, responsive **frontend only** for a web app called **Grill Me on My Code**. The product helps developers prepare to defend a public GitHub codebase in an interview. A user pastes a public GitHub repository URL, chooses an interview lens, answers five questions about hidden implementation facts, and sees a deterministic, evidence-backed score. This is an interview workspace, **not a chat interface**.

Use React + TypeScript and straightforward styling (Tailwind is fine). Keep components small, accessible, and easy for an engineer to read. Create the UI and typed API adapter only. Do not create a new backend, database, authentication system, server function, payment integration, or AI call. Do not deploy or publish. Do not place API keys in browser code or generated files. The existing Python prototype owns GitHub fetching, fact discovery, Fireworks question wording, source-line verification, and scoring; it currently runs as a CLI and has **no HTTP API yet**. Provide a clearly isolated API adapter with mock fixtures for preview and a visible **Demo data** badge wherever mocks are used. Do not show a pretend real score or claim live integration.

## User journey

1. **Setup:** Hero headline ?Know what your code actually does.? One-sentence explanation. A repository URL input accepting only public `https://github.com/owner/repo` links; inline validation and an example link. Interview lens cards: General, Backend, Frontend, Security, and System Design. Show a short explanation of each lens. A five-question session is the default. Start action with a clear loading state and a progress breakdown for fetch, scan, question selection, evidence checks. Display elapsed time after generation. No login wall.
2. **Interview:** One question at a time with a visible 1/5 progress indicator, an answer textarea, Back/Next, and a Submit interview action. Every question has a file path and line number linking to its pinned GitHub commit. Show the citation without displaying the hidden answer value. Offer a small ?View source? link. Make mode, repo, and pinned commit visible in a compact header. Never ask the user to paste secrets or private code.
3. **Results:** Show `facts surfaced / facts asked` and the percentage computed by the server. For each question, show the user's answer, surfaced or missed, the verified fact, and its pinned source citation. Explain that grading counts exact facts, not writing style or model opinion. Offer Try again and Change lens. Include clear error states for invalid/private repo, GitHub rate limit, no supported code files, insufficient verified facts, provider failure, and a partially scanned large repo. Never silently skip an error.

## Lens behavior and honesty

- General focuses on concrete defaults, limits, thresholds, fallbacks, and timeouts.
- Backend focuses on server behavior and configuration. Frontend focuses on UI behavior and client defaults. Security focuses on verified controls and security-relevant behavior; **never label a vulnerability without evidence**.
- System Design should be labeled **Design defense**: ask about architecture choices visible in code, then invite follow-up discussion. A broad design tradeoff is not objectively scorable from one literal source line. Only line-verified factual questions receive points; label open-ended design reflection as ungraded.
- The current CLI does not implement lens-specific selection or an HTTP endpoint. Show those modes as UI previews until backend support exists; do not imply they are active. Keep the mode parameter in the proposed adapter so it can be wired later.

## Proposed integration boundary (types and stub; do not pretend it already exists)

`startInterview({ repoUrl, lens, questionCount: 5 })` should eventually call a server endpoint and receive `{ sessionId, commit, elapsedSeconds, partialScan, questions: [{ id, text, citation, path, line }] }`. The response sent to the browser must **not** include the expected fact values or scoring keys. `gradeInterview({ sessionId, answers: [{ questionId, text }] })` should eventually return `{ surfaced, asked, score, details: [{ questionId, surfaced, fact, citation }] }`. The backend must recheck each fact against the pinned source before scoring, and compute the ratio in code. Until those endpoints exist, the adapter uses explicit demo fixtures and does not post to external services.

## Visual direction

Use an editorial code-review feel: warm off-white or deep charcoal surface, precise monospace labels for paths and timings, high-contrast readable body text, restrained accent color, generous space, and subtle line-number styling. Avoid a generic chat bubble layout, stock dashboard charts, and decorative code that is not real evidence. Design for mobile and desktop, with accessible keyboard focus, form labels, and status announcements. Make the first screen useful in under a few seconds. Include realistic preview fixture questions about a retry setting, a timeout, and a validation minimum, with source links clearly labeled as demonstration data.

Deliver the working frontend source, a short component map, and notes showing where to connect the two backend operations. Include a local preview, but do not publish or deploy anything.
