import { AlertTriangle, BookOpen, Compass, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { Challenge } from '../../types';

interface ProblemBriefCardProps {
  challenge: Challenge;
}

export function ProblemBriefCard({ challenge }: ProblemBriefCardProps) {
  const [showBrief, setShowBrief] = useState(true);

  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-indigo-600" />
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-indigo-950">
            Problem Brief (Read Before Answering)
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowBrief((v) => !v)}
          className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-100"
        >
          {showBrief ? 'Hide Brief' : 'Show Brief'}
        </button>
      </div>

      {showBrief && (
        <div className="mt-3.5 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200/70">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <BookOpen className="h-4 w-4 text-indigo-600" />
              <span>What This Problem Means</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {challenge.brief.whatItMeans}
            </p>
          </div>

          <div className="rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-amber-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span>What to Watch Out For</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {challenge.brief.watchOutFor}
            </p>
          </div>

          <div className="rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200/70 md:col-span-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <Lightbulb className="h-4 w-4 text-emerald-600" />
              <span>Beginner Logic Guidance (C &amp; Python Concepts)</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {challenge.brief.logicGuide}
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-900 px-3 py-2 text-[11px] text-slate-100">
                <span className="mr-1.5 rounded bg-sky-500/20 px-1.5 py-0.5 font-bold text-sky-300">
                  C
                </span>
                <code className="break-all">{challenge.brief.cConcept}</code>
              </div>
              <div className="rounded-lg bg-slate-900 px-3 py-2 text-[11px] text-slate-100">
                <span className="mr-1.5 rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
                  Python
                </span>
                <code className="break-all">{challenge.brief.pythonConcept}</code>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
