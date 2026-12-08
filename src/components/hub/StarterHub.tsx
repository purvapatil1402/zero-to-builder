import { AlertCircle, ArrowLeftRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { STARTER_CONCEPTS } from '../../data/starterHub';
import { useAppState } from '../../state/AppContext';

type ViewMode = 'side-by-side' | 'c' | 'python';

export function StarterHub() {
  const { state, dispatch } = useAppState();
  const [selectedId, setSelectedId] = useState<string>(STARTER_CONCEPTS[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('side-by-side');

  const concept = STARTER_CONCEPTS.find((c) => c.id === selectedId) ?? STARTER_CONCEPTS[0];
  const isExplored = state.hubExploredIds.includes(concept.id);

  const handleSelectConcept = (id: string) => {
    setSelectedId(id);
    dispatch({ type: 'MARK_HUB_EXPLORED', conceptId: id });
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600">
              <BookOpen className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Day-0 Starter Hub
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900">
              C vs. Python: Same Brainpower, Different Punctuation
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Zero jargon. Click each concept card to earn +10 Explorer XP and compare how C and
              Python solve the exact same Campus task.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'side-by-side'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Side-by-Side
            </button>
            <button
              type="button"
              onClick={() => setViewMode('c')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'c'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              C Only
            </button>
            <button
              type="button"
              onClick={() => setViewMode('python')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'python'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Python Only
            </button>
          </div>
        </div>

        {/* Concept Pill Selector */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {STARTER_CONCEPTS.map((item) => {
            const active = item.id === concept.id;
            const explored = state.hubExploredIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectConcept(item.id)}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-200'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold text-slate-900">{item.title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">{item.dayZeroAnalogy}</div>
                </div>
                {explored && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Concept Explanation + Code Comparison */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">{concept.title}</h3>
            <p className="mt-1 text-sm text-slate-700">{concept.plainSummary}</p>
          </div>
          {!isExplored ? (
            <button
              type="button"
              onClick={() => dispatch({ type: 'MARK_HUB_EXPLORED', conceptId: concept.id })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Mark Read (+10 XP)
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Explored (+10 XP)
            </span>
          )}
        </div>

        <div
          className={`mt-5 grid gap-4 ${
            viewMode === 'side-by-side' ? 'lg:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {(viewMode === 'side-by-side' || viewMode === 'c') && (
            <div className="flex flex-col overflow-hidden rounded-2xl border border-sky-200 bg-slate-950">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
                <span className="rounded-md bg-sky-500/20 px-2 py-0.5 text-xs font-extrabold text-sky-300">
                  C Language
                </span>
                <span className="text-[11px] text-slate-400">Compiled · Explicit Types</span>
              </div>
              <pre className="code-scroll overflow-x-auto p-4 text-xs leading-relaxed text-slate-100 sm:text-sm">
                <code>{concept.cCode}</code>
              </pre>
              <div className="mt-auto border-t border-slate-800 bg-slate-900/80 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  How to Read the C Code
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                  {concept.cLineNotes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {(viewMode === 'side-by-side' || viewMode === 'python') && (
            <div className="flex flex-col overflow-hidden rounded-2xl border border-emerald-200 bg-slate-950">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
                <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-extrabold text-emerald-300">
                  Python 3
                </span>
                <span className="text-[11px] text-slate-400">Readable · Rapid Prototyping</span>
              </div>
              <pre className="code-scroll overflow-x-auto p-4 text-xs leading-relaxed text-slate-100 sm:text-sm">
                <code>{concept.pythonCode}</code>
              </pre>
              <div className="mt-auto border-t border-slate-800 bg-slate-900/80 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  How to Read the Python Code
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                  {concept.pythonLineNotes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Key Takeaways */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5">
            <div className="text-xs font-extrabold uppercase tracking-wide text-indigo-900">
              Key Difference to Remember
            </div>
            <p className="mt-1 text-xs leading-relaxed text-indigo-950">{concept.keyDifference}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              Common Beginner Trap
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-950">{concept.beginnerTrap}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
