import { ArrowRight, BookOpen, Hammer, Rocket, Swords, X } from 'lucide-react';
import { useState } from 'react';
import { useAppState } from '../../state/AppContext';

export function OverviewHero() {
  const { state, dispatch } = useAppState();
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <div className="mb-4 flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2 text-xs font-medium text-indigo-800">
        <span>
          <strong>First time coding?</strong> Follow the Day-0 Campus Quest: Learn Syntax → Solve
          Levels → Decode Errors → Build MVP.
        </span>
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="ml-3 shrink-0 font-bold underline hover:text-indigo-950"
        >
          Show Guide
        </button>
      </div>
    );
  }

  return (
    <section className="mb-6 rounded-2xl border border-indigo-200/80 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 p-5 text-white shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            Zero Prior Experience Needed · Built for First-Year &amp; Non-CS Campus Students
          </span>
          <h1 className="mt-2.5 text-xl font-extrabold tracking-tight sm:text-2xl">
            Go from &ldquo;What is a variable?&rdquo; to shipping your first Campus Hackathon MVP.
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-indigo-100">
            Pick any difficulty tier in the Practice Arena, compare C &amp; Python side-by-side,
            decode scary compiler errors in plain English, and blueprint a real project in minutes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Minimize welcome guide"
          className="rounded-lg p-1.5 text-indigo-100 transition hover:bg-white/15 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => dispatch({ type: 'SET_MODULE', module: 'hub' })}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
            state.activeModule === 'hub'
              ? 'bg-white text-indigo-900 shadow-sm'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <span className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>1. Day-0 C vs. Python</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
        </button>

        <button
          type="button"
          onClick={() => dispatch({ type: 'SET_MODULE', module: 'arena' })}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
            state.activeModule === 'arena'
              ? 'bg-white text-indigo-900 shadow-sm'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <span className="flex items-center gap-2">
            <Swords className="h-4 w-4 shrink-0" />
            <span>2. Level Quest Arena</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
        </button>

        <button
          type="button"
          onClick={() => dispatch({ type: 'SET_MODULE', module: 'builder' })}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
            state.activeModule === 'builder'
              ? 'bg-white text-indigo-900 shadow-sm'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <span className="flex items-center gap-2">
            <Hammer className="h-4 w-4 shrink-0" />
            <span>3. Build Mini-Project</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
        </button>

        <button
          type="button"
          onClick={() => dispatch({ type: 'SET_MODULE', module: 'hackathon' })}
          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
            state.activeModule === 'hackathon'
              ? 'bg-white text-indigo-900 shadow-sm'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <span className="flex items-center gap-2">
            <Rocket className="h-4 w-4 shrink-0" />
            <span>4. Hackathon Checklist</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
        </button>
      </div>
    </section>
  );
}
