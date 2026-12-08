import {
  ArrowRight,
  Award,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppState } from '../../state/AppContext';
import { Challenge, ChallengeOption } from '../../types';

interface QuestionPlayerProps {
  challenge: Challenge;
  hasNext: boolean;
  onNextChallenge: () => void;
}

export function QuestionPlayer({ challenge, hasNext, onNextChallenge }: QuestionPlayerProps) {
  const { state, dispatch } = useAppState();
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submittedOption, setSubmittedOption] = useState<ChallengeOption | null>(null);

  useEffect(() => {
    setSelectedOptionId(null);
    setSubmittedOption(null);
  }, [challenge.id]);

  const isAlreadySolved = state.completedChallengeIds.includes(challenge.id);
  const correctOption = challenge.options.find((o) => o.isCorrect);

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    const option = challenge.options.find((o) => o.id === selectedOptionId);
    if (!option) return;
    setSubmittedOption(option);
    dispatch({
      type: 'ANSWER_CHALLENGE',
      challengeId: challenge.id,
      isCorrect: option.isCorrect,
    });
  };

  const handleRetry = () => {
    setSelectedOptionId(null);
    setSubmittedOption(null);
    dispatch({ type: 'DISMISS_REWARD_BANNER' });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      {/* Prompt */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Interactive Challenge
        </span>
        {isAlreadySolved && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Completed
          </span>
        )}
      </div>

      <h3 className="mt-2 text-lg font-extrabold text-slate-900">{challenge.questionPrompt}</h3>

      {challenge.codeSnippet && (
        <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
              {challenge.codeSnippet.language === 'c' ? 'C Code' : 'Python Code'}
            </span>
            <span className="text-[11px] text-slate-400">Read line by line</span>
          </div>
          <pre className="code-scroll overflow-x-auto p-4 text-xs leading-relaxed text-slate-100 sm:text-sm">
            <code>{challenge.codeSnippet.code}</code>
          </pre>
        </div>
      )}

      {/* Options */}
      <div className="mt-4 space-y-2.5">
        {challenge.options.map((opt, idx) => {
          const isSelected = selectedOptionId === opt.id;
          const letter = String.fromCharCode(65 + idx);
          const showResult = submittedOption !== null;
          let borderStyle = 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40';

          if (!showResult && isSelected) {
            borderStyle = 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200';
          } else if (showResult && submittedOption.id === opt.id && !opt.isCorrect) {
            borderStyle = 'border-rose-400 bg-rose-50 ring-2 ring-rose-200';
          } else if (showResult && opt.isCorrect) {
            borderStyle = 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={showResult}
              onClick={() => setSelectedOptionId(opt.id)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${borderStyle} disabled:cursor-default`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                  showResult && opt.isCorrect
                    ? 'bg-emerald-600 text-white'
                    : showResult && submittedOption?.id === opt.id && !opt.isCorrect
                      ? 'bg-rose-600 text-white'
                      : isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                }`}
              >
                {letter}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-800 sm:text-sm">
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Action Bar before submission */}
      {!submittedOption && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Select an option above and submit. Wrong answers show full explanations!
          </p>
          <button
            type="button"
            disabled={!selectedOptionId}
            onClick={handleSubmit}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Check Answer
          </button>
        </div>
      )}

      {/* WRONG ANSWER COACHING PANEL */}
      {submittedOption && !submittedOption.isCorrect && (
        <div className="mt-5 space-y-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
          <div className="flex items-start gap-2.5">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <h4 className="text-sm font-extrabold text-rose-950">
                Not quite — here is why &ldquo;{submittedOption.label}&rdquo; is incorrect:
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-rose-900 sm:text-sm">
                {submittedOption.explanation}
              </p>
            </div>
          </div>

          {correctOption && (
            <div className="rounded-xl border border-emerald-200 bg-white p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Correct Answer: {correctOption.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {correctOption.explanation}
              </p>
            </div>
          )}

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
              <Lightbulb className="h-4 w-4 text-amber-600" />
              Next-Step Tip
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-950">{challenge.nextStepTip}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retry Question
            </button>
            {hasNext && (
              <button
                type="button"
                onClick={onNextChallenge}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                Skip to Next Challenge
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* CORRECT ANSWER & REWARD PANEL */}
      {submittedOption && submittedOption.isCorrect && (
        <div className="mt-5 space-y-3 rounded-2xl border border-emerald-300 bg-emerald-50/80 p-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <h4 className="text-sm font-extrabold text-emerald-950">
                Spot on! {submittedOption.explanation}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-emerald-900 sm:text-sm">
                <strong>Takeaway:</strong> {challenge.correctSummary}
              </p>
            </div>
          </div>

          {state.lastRewardBanner && (
            <div className="rounded-xl border border-indigo-200 bg-white p-3.5 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  <Sparkles className="h-3.5 w-3.5" />+
                  {state.lastRewardBanner.xpGained} XP
                </span>
                {state.lastRewardBanner.badgeUnlocked && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-300">
                    <Award className="h-3.5 w-3.5 text-amber-600" />
                    Badge Unlocked: {state.lastRewardBanner.badgeUnlocked.title}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-700">
                {state.lastRewardBanner.message}
              </p>
              {state.lastRewardBanner.tipUnlocked && (
                <div className="mt-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-950 ring-1 ring-amber-200">
                  <strong>Unlocked {state.lastRewardBanner.tipUnlocked.category} Tip:</strong>{' '}
                  {state.lastRewardBanner.tipUnlocked.title} —{' '}
                  {state.lastRewardBanner.tipUnlocked.summary}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {hasNext && (
              <button
                type="button"
                onClick={onNextChallenge}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
              >
                Next Challenge
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Practice Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
