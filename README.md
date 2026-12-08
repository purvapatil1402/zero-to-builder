# Zero-to-Builder

**Hackathon Vertical:** Campus  
**Target Audience:** Complete beginners (first-year and non-CS students with zero prior experience in C, Python, debugging, mini-projects, or hackathons).

---

## Problem
Many first-year and non-CS campus students want to join hackathons and start building, but hit immediate walls:
- Cryptic compiler and Python errors (`Segmentation fault`, `IndentationError`, missing `;`) without plain-English explanations.
- Confusion over how C and Python relate when switching between college labs and rapid prototyping.
- Practice platforms that mark answers wrong without explaining *why* or offering beginner logic guidance.
- "Blank editor paralysis" when trying to turn a small campus idea into inputs, logic steps, outputs, and test cases.
- Last-minute hackathon submission mistakes (oversized repos, multiple branches, missing README sections, or no live deployed URL).

## Solution
**Zero-to-Builder** is a lightweight, game-like web companion tailored for the **Campus** vertical that guides absolute beginners from Day-0 syntax to a submission-ready hackathon project across five interactive modules:

1. **Game-Like Practice Arena (Easy → Middle → Hard → Expert)**:
   - 16 Campus-themed C & Python challenges across 4 freely selectable difficulty tiers.
   - Every challenge includes a **Problem Brief** (*What This Means*, *What to Watch Out For*, and *Beginner Logic Guidance*).
   - Wrong answers display option-specific explanations of *why* the choice failed, reveal the correct answer with reasoning, and provide a next-step tip and retry option.
   - Rewards system with XP, level ranks, answer streaks, 9 unlockable badges, and collectible beginner/hackathon tips persisted in `localStorage`.
2. **C & Python Starter Hub ("Day 0" Logic & Comparison)**:
   - 6 plain-language concept cards with analogies, line-by-line notes, and side-by-side / toggleable C vs. Python examples.
3. **"I'm Stuck" Error & Problem-Solving Decoder**:
   - Paste any C or Python error/symptom or pick one-click sample issues to get a plain-English translation, root cause, collapsible hint, fix checklist, and before/after code comparison.
4. **Guided Mini-Project Builder**:
   - 5-step wizard with Campus starter templates (*Cafeteria Bill Splitter*, *75% Attendance Safety Calculator*, *Event Seat & Waitlist Checker*) that turns an idea into inputs, ordered logic steps, outputs, test cases, and copyable C/Python starter code + Markdown spec.
5. **Beginner Hackathon Readiness & Submission Companion**:
   - 24-hour hackathon roadmap, MVP Scope Slicer, interactive Pre-Submission Checklist, and a live `README.md` generator that syncs directly with the Mini-Project Builder.

## Approach
- **Zero-Backend Static Architecture**: All curriculum data, pattern-matching rules, templates, and checklist guides live in typed local TypeScript modules. State updates run through a pure React `useReducer` store (`src/state/gameReducer.ts`) persisted in `localStorage`.
- **Under 10 MB, Single-Branch Hygiene**: Uses `lucide-react` vector icons and Tailwind CSS with zero heavy media assets or large datasets so the repository remains tiny and deploys cleanly from `main`.

## Tech Stack
- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react`
- **Testing:** Vitest

## Assumptions
- All progression, rewards, project drafts, and checklist states are stored locally in the browser's `localStorage` (no login or backend database required for first-time learners).
- The Error Decoder uses deterministic client-side pattern matching and triage rules so it works reliably offline and in public demos without API keys.

---

## Local Development & Verification

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests
npm run build    # Typecheck (tsc --noEmit) and build static dist/
```

## Deployment (Public URL)
Deploy the repository directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:
- **Build command:** `npm run build`
- **Output directory:** `dist`
- Keep all commits on a single `main` branch and ensure `node_modules/` and `dist/` remain in `.gitignore` so the GitHub repo stays well under 10 MB.
