import {
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  FileText,
  RefreshCw,
  Rocket,
  Scissors,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  HACKATHON_CHECKLIST,
  HACKATHON_STAGES,
  SCOPE_SLICER_EXAMPLES,
} from '../../data/hackathonGuide';
import { useAppState } from '../../state/AppContext';

export function HackathonCompanion() {
  const { state, dispatch } = useAppState();
  const [copiedReadme, setCopiedReadme] = useState(false);

  const doneCount = state.checklistDoneIds.length;
  const totalCount = HACKATHON_CHECKLIST.length;
  const readinessPct = Math.round((doneCount / totalCount) * 100);
  const r = state.readmeDraft;

  const generatedReadme = useMemo(() => {
    return `# ${r.projectTitle}

**Vertical:** ${r.vertical}  
**Live Deployed URL:** ${r.deployedUrl}  
**Public Repository:** ${r.repoUrl}

## Problem
${r.problem}

## Solution
${r.solution}

## Approach
${r.approach}

## Tech Stack
${r.techStack}

## Assumptions
${r.assumptions}

## Submission Hygiene
- Public GitHub repository
- Single branch (\`main\`)
- Repository size strictly under 10 MB
`;
  }, [r]);

  const handleCopyReadme = async () => {
    try {
      await navigator.clipboard.writeText(generatedReadme);
      setCopiedReadme(true);
      setTimeout(() => setCopiedReadme(false), 1800);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Hackathon 101 & Scope Slicer */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex items-center gap-2 text-indigo-600">
          <Rocket className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Beginner Hackathon Readiness &amp; Submission Companion
          </span>
        </div>
        <h2 className="mt-1 text-lg font-extrabold text-slate-900">
          How First-Time Builders Win: Scope Small, Ship Clean, Verify Everything
        </h2>
        <p className="text-xs text-slate-500 sm:text-sm">
          Judges prefer a simple Campus tool that works reliably at a public URL over an unfinished
          mega-app stuck on localhost.
        </p>

        {/* 24-Hour Timeline */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HACKATHON_STAGES.map((stage) => (
            <div
              key={stage.hour}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
            >
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-700">
                <Clock className="h-3.5 w-3.5" />
                {stage.hour}
              </div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">{stage.phase}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{stage.detail}</p>
            </div>
          ))}
        </div>

        {/* Scope Slicer */}
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
            <Scissors className="h-4 w-4 text-amber-600" />
            MVP Scope Slicer (Cut Bloat, Ship On Time)
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {SCOPE_SLICER_EXAMPLES.map((ex, i) => (
              <div key={i} className="rounded-xl border border-amber-200 bg-white p-3 text-xs">
                <div className="font-bold text-rose-700">Too Big for 1 Hackathon:</div>
                <p className="mt-0.5 text-slate-600">{ex.bloated}</p>
                <div className="mt-2 font-bold text-emerald-700">Smart Campus MVP:</div>
                <p className="mt-0.5 text-slate-800">{ex.mvp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Pre-Submission Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-emerald-700">
              <ClipboardList className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Pre-Submission Checklist
              </span>
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900">
              Complete All {totalCount} Checks to Unlock &ldquo;Submission Ready&rdquo; (+50 XP)
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${readinessPct}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-slate-800">
              {doneCount}/{totalCount} ({readinessPct}%)
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {HACKATHON_CHECKLIST.map((item) => {
            const checked = state.checklistDoneIds.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                  checked
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => dispatch({ type: 'TOGGLE_CHECKLIST_ITEM', itemId: item.id })}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm font-extrabold ${
                        checked ? 'text-emerald-950' : 'text-slate-900'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                      {item.category}
                    </span>
                    {checked && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    <strong>Why it matters:</strong> {item.whyItMatters}
                  </p>
                  <p className="mt-0.5 text-xs text-indigo-700">
                    <strong>How to verify:</strong> {item.howToVerify}
                  </p>
                </div>
              </label>
            );
          })}
        </div>

        {doneCount === totalCount && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-sm font-bold text-emerald-900">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
            All submission requirements verified! Your Campus hackathon entry is ready to submit.
          </div>
        )}
      </section>

      {/* README.md Generator */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600">
              <FileText className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Instant README.md Companion
              </span>
            </div>
            <h3 className="mt-1 text-base font-extrabold text-slate-900">
              Generate Your Submission-Ready README.md
            </h3>
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: 'SYNC_README_FROM_BUILDER' })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Pull from Mini-Project Builder
          </button>
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {/* Form */}
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-700">Project Name</label>
                <input
                  type="text"
                  value={r.projectTitle}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_README_DRAFT',
                      patch: { projectTitle: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Hackathon Vertical</label>
                <input
                  type="text"
                  value={r.vertical}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_README_DRAFT',
                      patch: { vertical: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Problem</label>
              <textarea
                rows={2}
                value={r.problem}
                onChange={(e) =>
                  dispatch({ type: 'UPDATE_README_DRAFT', patch: { problem: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Solution</label>
              <textarea
                rows={2}
                value={r.solution}
                onChange={(e) =>
                  dispatch({ type: 'UPDATE_README_DRAFT', patch: { solution: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Approach</label>
              <textarea
                rows={2}
                value={r.approach}
                onChange={(e) =>
                  dispatch({ type: 'UPDATE_README_DRAFT', patch: { approach: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-700">Tech Stack</label>
                <input
                  type="text"
                  value={r.techStack}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_README_DRAFT',
                      patch: { techStack: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Public Deployed URL</label>
                <input
                  type="text"
                  value={r.deployedUrl}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_README_DRAFT',
                      patch: { deployedUrl: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Assumptions</label>
              <textarea
                rows={2}
                value={r.assumptions}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_README_DRAFT',
                    patch: { assumptions: e.target.value },
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
              <span className="text-xs font-bold text-slate-200">README.md Preview</span>
              <button
                type="button"
                onClick={handleCopyReadme}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-700"
              >
                {copiedReadme ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy README.md
                  </>
                )}
              </button>
            </div>
            <pre className="code-scroll flex-1 overflow-auto whitespace-pre-wrap p-4 text-xs leading-relaxed text-slate-100">
              {generatedReadme}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
