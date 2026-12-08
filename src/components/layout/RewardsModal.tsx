import { Award, CheckCircle2, Lightbulb, Lock, RotateCcw, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { BADGES } from '../../data/badges';
import { useAppState } from '../../state/AppContext';
import { getLearnerRank } from '../../state/gameReducer';

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ACCENT_CLASSES: Record<string, string> = {
  emerald: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  indigo: 'border-indigo-300 bg-indigo-50 text-indigo-900',
  amber: 'border-amber-300 bg-amber-50 text-amber-900',
  rose: 'border-rose-300 bg-rose-50 text-rose-900',
  violet: 'border-violet-300 bg-violet-50 text-violet-900',
  cyan: 'border-cyan-300 bg-cyan-50 text-cyan-900',
};

export function RewardsModal({ isOpen, onClose }: RewardsModalProps) {
  const { state, dispatch } = useAppState();
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const rank = getLearnerRank(state.xp);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rewards-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600">
              <Sparkles className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Builder Trophy Room</span>
            </div>
            <h2 id="rewards-modal-title" className="mt-1 text-xl font-extrabold text-slate-900">
              Lv.{rank.level} {rank.title} · {state.xp} XP
            </h2>
            <p className="text-sm text-slate-500">
              Best Streak: {state.bestStreak} · Challenges Solved:{' '}
              {state.completedChallengeIds.length} · Unlocked Tips: {state.unlockedTips.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rewards modal"
            className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="mt-5">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700">
            <Award className="h-4 w-4 text-indigo-600" />
            Badges ({state.unlockedBadgeIds.length} / {BADGES.length})
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {BADGES.map((badge) => {
              const unlocked = state.unlockedBadgeIds.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-3.5 transition ${
                    unlocked
                      ? ACCENT_CLASSES[badge.accent]
                      : 'border-slate-200 bg-slate-50 text-slate-500 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{badge.title}</span>
                    {unlocked ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <Lock className="h-4 w-4 shrink-0" />
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed">{badge.description}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide opacity-80">
                    {unlocked ? 'Unlocked' : badge.requirementLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unlocked Beginner & Hackathon Tips */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            Unlocked Builder &amp; Hackathon Tips ({state.unlockedTips.length})
          </h3>
          {state.unlockedTips.length === 0 ? (
            <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
              Solve any challenge in the Practice Arena to unlock practical C, Python, debugging,
              and hackathon survival tips here!
            </div>
          ) : (
            <div className="mt-3 space-y-2.5">
              {state.unlockedTips.map((tip) => (
                <div
                  key={tip.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{tip.title}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                      {tip.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">{tip.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Reset Demo Option */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">Clear all XP &amp; badges?</span>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'RESET_PROGRESS' });
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
          >
            Back to Learning
          </button>
        </div>
      </div>
    </div>
  );
}
