import {
  Award,
  BookOpen,
  Compass,
  Flame,
  Hammer,
  Rocket,
  Sparkles,
  Swords,
  Wrench,
} from 'lucide-react';
import { CHALLENGES } from '../../data/challenges';
import { ALL_BADGE_COUNT, getLearnerRank } from '../../state/gameReducer';
import { useAppState } from '../../state/AppContext';
import { ModuleId } from '../../types';

interface HeaderHUDProps {
  onOpenRewards: () => void;
}

const NAV_ITEMS: {
  id: ModuleId;
  label: string;
  shortLabel: string;
  icon: typeof Swords;
}[] = [
  { id: 'arena', label: 'Practice Arena', shortLabel: 'Arena', icon: Swords },
  { id: 'hub', label: 'Day-0 C & Python', shortLabel: 'Day-0 Hub', icon: BookOpen },
  { id: 'decoder', label: '"I\'m Stuck" Decoder', shortLabel: 'Decoder', icon: Wrench },
  { id: 'builder', label: 'Mini-Project Builder', shortLabel: 'Builder', icon: Hammer },
  { id: 'hackathon', label: 'Hackathon Companion', shortLabel: 'Hackathon', icon: Rocket },
];

export function HeaderHUD({ onOpenRewards }: HeaderHUDProps) {
  const { state, dispatch } = useAppState();
  const rank = getLearnerRank(state.xp);
  const levelSpan = Math.max(1, rank.nextLevelXp - rank.currentLevelFloor);
  const levelProgressPct = Math.min(
    100,
    Math.round(((state.xp - rank.currentLevelFloor) / levelSpan) * 100)
  );

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  Zero-to-Builder
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200">
                  Campus Vertical
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Beginner Coding Quest · C, Python, Debugging &amp; Hackathon Prep
              </p>
            </div>
          </div>

          {/* Game HUD Stats */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Level & XP Bar */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                  <span>
                    Lv.{rank.level} · {rank.title}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300"
                      style={{ width: `${levelProgressPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600">{state.xp} XP</span>
                </div>
              </div>
            </div>

            {/* Streak */}
            <div
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                state.streak >= 3
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
              title={`Best streak: ${state.bestStreak}`}
            >
              <Flame
                className={`h-4 w-4 ${state.streak > 0 ? 'text-amber-500' : 'text-slate-400'}`}
              />
              <span>{state.streak} Streak</span>
            </div>

            {/* Rewards & Badges Button */}
            <button
              type="button"
              onClick={onOpenRewards}
              className="flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
            >
              <Award className="h-4 w-4" />
              <span>
                Rewards ({state.unlockedBadgeIds.length}/{ALL_BADGE_COUNT})
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5" aria-label="Primary modules">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = state.activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => dispatch({ type: 'SET_MODULE', module: item.id })}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
                {item.id === 'arena' && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-700'
                    }`}
                  >
                    {state.completedChallengeIds.length}/{CHALLENGES.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
