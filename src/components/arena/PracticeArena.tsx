import { CheckCircle2, Circle, ShieldCheck, Trophy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CHALLENGES } from '../../data/challenges';
import { useAppState } from '../../state/AppContext';
import { DifficultyTier } from '../../types';
import { ProblemBriefCard } from './ProblemBriefCard';
import { QuestionPlayer } from './QuestionPlayer';

const TIERS: {
  id: DifficultyTier;
  label: string;
  subtitle: string;
  xpLabel: string;
  badgeClass: string;
  activeRing: string;
  barClass: string;
}[] = [
  {
    id: 'easy',
    label: 'Easy',
    subtitle: 'Day-0 variables, ; & conditions',
    xpLabel: '25–30 XP',
    badgeClass: 'bg-emerald-100 text-emerald-800',
    activeRing: 'border-emerald-500 ring-2 ring-emerald-200 bg-emerald-50/60',
    barClass: 'bg-emerald-500',
  },
  {
    id: 'middle',
    label: 'Middle',
    subtitle: 'Division, scanf &, lists & indent',
    xpLabel: '40 XP',
    badgeClass: 'bg-sky-100 text-sky-800',
    activeRing: 'border-sky-500 ring-2 ring-sky-200 bg-sky-50/60',
    barClass: 'bg-sky-500',
  },
  {
    id: 'hard',
    label: 'Hard',
    subtitle: 'Loops, return vs print, infinite loops',
    xpLabel: '55 XP',
    badgeClass: 'bg-amber-100 text-amber-900',
    activeRing: 'border-amber-500 ring-2 ring-amber-200 bg-amber-50/60',
    barClass: 'bg-amber-500',
  },
  {
    id: 'expert',
    label: 'Expert',
    subtitle: 'C strings, aliasing, bounds & guards',
    xpLabel: '75 XP',
    badgeClass: 'bg-rose-100 text-rose-900',
    activeRing: 'border-rose-500 ring-2 ring-rose-200 bg-rose-50/60',
    barClass: 'bg-rose-500',
  },
];

export function PracticeArena() {
  const { state } = useAppState();
  const [selectedTier, setSelectedTier] = useState<DifficultyTier>('easy');
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>(CHALLENGES[0].id);

  const tierChallenges = useMemo(
    () => CHALLENGES.filter((c) => c.tier === selectedTier),
    [selectedTier]
  );

  const activeChallenge =
    tierChallenges.find((c) => c.id === selectedChallengeId) ?? tierChallenges[0];

  const activeIndex = tierChallenges.findIndex((c) => c.id === activeChallenge.id);
  const hasNextInTier = activeIndex >= 0 && activeIndex < tierChallenges.length - 1;

  const handleSelectTier = (tier: DifficultyTier) => {
    setSelectedTier(tier);
    const list = CHALLENGES.filter((c) => c.tier === tier);
    const firstUnsolved = list.find((c) => !state.completedChallengeIds.includes(c.id));
    setSelectedChallengeId((firstUnsolved ?? list[0]).id);
  };

  const handleNextChallenge = () => {
    if (hasNextInTier) {
      setSelectedChallengeId(tierChallenges[activeIndex + 1].id);
      return;
    }
    const tierOrder: DifficultyTier[] = ['easy', 'middle', 'hard', 'expert'];
    const nextTierIdx = tierOrder.indexOf(selectedTier) + 1;
    if (nextTierIdx < tierOrder.length) {
      handleSelectTier(tierOrder[nextTierIdx]);
    }
  };

  const overallPct = Math.round(
    (state.completedChallengeIds.length / CHALLENGES.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Overall Progress & Tier Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Level Progression: Easy → Middle → Hard → Expert
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Choose any tier that matches your comfort level. Every solved challenge unlocks XP and
              a beginner tip!
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800">
            <Trophy className="h-4 w-4 text-amber-500" />
            <span>
              Overall: {state.completedChallengeIds.length}/{CHALLENGES.length} ({overallPct}%)
            </span>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier) => {
            const items = CHALLENGES.filter((c) => c.tier === tier.id);
            const doneCount = items.filter((c) =>
              state.completedChallengeIds.includes(c.id)
            ).length;
            const pct = Math.round((doneCount / items.length) * 100);
            const isSelected = selectedTier === tier.id;

            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleSelectTier(tier.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? tier.activeRing
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${tier.badgeClass}`}>
                    {tier.label}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">{tier.xpLabel}</span>
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-700">{tier.subtitle}</p>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                    <span>
                      {doneCount}/{items.length} solved
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${tier.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split: Question Picker + Problem Brief & Player */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Question List Sidebar */}
        <aside className="space-y-2.5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {selectedTier} Tier Quests
            </h3>
            <div className="mt-3 space-y-2">
              {tierChallenges.map((ch, idx) => {
                const isSolved = state.completedChallengeIds.includes(ch.id);
                const isActive = activeChallenge.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedChallengeId(ch.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                      isActive
                        ? 'border-indigo-500 bg-indigo-50/80 ring-1 ring-indigo-300'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {isSolved ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="truncate text-sm font-bold text-slate-900">
                          {idx + 1}. {ch.title}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                          {ch.language === 'both' ? 'C & Python' : ch.language}
                        </span>
                        <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                          {ch.campusTag}
                        </span>
                        <span className="text-[10px] font-bold text-amber-700">
                          +{ch.xpReward} XP
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Streak Bonus Active
              </div>
              <p className="mt-1">
                Answer 3 new questions in a row without mistakes to earn +10 bonus XP per question!
              </p>
            </div>
          </div>
        </aside>

        {/* Active Challenge Detail */}
        <div className="space-y-4 lg:col-span-8">
          <ProblemBriefCard challenge={activeChallenge} />
          <QuestionPlayer
            challenge={activeChallenge}
            hasNext={hasNextInTier || selectedTier !== 'expert'}
            onNextChallenge={handleNextChallenge}
          />
        </div>
      </div>
    </div>
  );
}
