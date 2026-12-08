import { HackathonChecklistItem } from '../types';

export const HACKATHON_STAGES = [
  {
    hour: 'Hour 0–2',
    phase: 'Pick 1 Real Campus Pain',
    detail:
      'Avoid vague mega-ideas ("AI for everything"). Pick one specific problem first-years actually face: mess bills, lab attendance, study groups, shuttle timings.',
  },
  {
    hour: 'Hour 2–4',
    phase: 'Slice to an MVP',
    detail:
      'Write down 1 core input -> logic -> output loop. Cut login pages, chat feeds, and fancy dashboards until the core works end-to-end.',
  },
  {
    hour: 'Hour 4–16',
    phase: 'Build & Test Early',
    detail:
      'Commit working checkpoints on a single `main` branch. Test weird inputs (0, empty text, negative numbers) before styling.',
  },
  {
    hour: 'Hour 16–24',
    phase: 'Deploy & Polish README',
    detail:
      'Deploy to a public URL, verify repo size is < 10 MB, and write a crisp README explaining Problem, Campus vertical, Solution, Approach, Tech Stack, and Assumptions.',
  },
];

export const SCOPE_SLICER_EXAMPLES = [
  {
    bloated: 'Full university social network with auth, real-time chat, AI tutor, and payment gateway.',
    mvp: 'Campus Study Buddy Finder: pick subject + free time slot -> filters matching peers & shows study room.',
  },
  {
    bloated: 'Smart cafeteria ERP with inventory ML forecasting, QR scanner app, and payroll.',
    mvp: 'Hostel Bill & Split Tracker: enter group items -> computes per-student share + flags budget limit.',
  },
  {
    bloated: 'Automated college timetable optimizer across 12 departments with PDF OCR.',
    mvp: '75% Attendance Safety Calculator: enter attended & total classes -> shows exact classes you can miss or must attend.',
  },
];

export const HACKATHON_CHECKLIST: HackathonChecklistItem[] = [
  {
    id: 'public-repo',
    title: 'Public GitHub Repository',
    category: 'GitHub',
    whyItMatters:
      'Judges and automated checks cannot open private repositories during evaluation.',
    howToVerify:
      'Open your GitHub repo URL in an Incognito/Private browser window and confirm code loads without signing in.',
  },
  {
    id: 'single-branch',
    title: 'Single Branch Only (e.g. main)',
    category: 'GitHub',
    whyItMatters:
      'Keeping a single clean branch ensures judges inspect the exact final code without branch confusion.',
    howToVerify:
      'Check the branch dropdown on GitHub (or run `git branch -a`) to confirm only 1 branch exists.',
  },
  {
    id: 'under-10mb',
    title: 'Repository Size Under 10 MB',
    category: 'GitHub',
    whyItMatters:
      'Uploading `node_modules`, build zips, datasets, or large videos bloats repos past the 10 MB limit.',
    howToVerify:
      'Ensure `.gitignore` excludes `node_modules/`, `dist/`, `.venv/`, and check repo size in GitHub settings or API.',
  },
  {
    id: 'public-url',
    title: 'Working Public Deployed Link',
    category: 'Deployment',
    whyItMatters:
      'Judges click your live link first—a `localhost:5173` link will not work on their laptop.',
    howToVerify:
      'Deploy to Vercel, Netlify, Cloudflare Pages, or GitHub Pages and test the live URL on your phone or incognito tab.',
  },
  {
    id: 'readme-complete',
    title: 'Complete README.md (Problem, Campus Vertical, Solution, Approach, Tech Stack, Assumptions)',
    category: 'Documentation',
    whyItMatters:
      'A clear README tells evaluators what you built in 30 seconds even before they click through every screen.',
    howToVerify:
      'Verify README.md includes: Problem, Campus Vertical, Solution, Approach, Tech Stack, Assumptions, and Live Link.',
  },
  {
    id: 'mvp-edge-tested',
    title: 'Core Flows Tested with Edge Cases (0, Empty, Reset)',
    category: 'Scope',
    whyItMatters:
      'Prevents embarrassing crashes when a judge tests blank forms or zero values during demo.',
    howToVerify:
      'Click through every interactive module once, try blank/zero inputs, and verify real state updates.',
  },
];
