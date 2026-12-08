import { Award, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { PracticeArena } from './components/arena/PracticeArena';
import { MiniProjectBuilder } from './components/builder/MiniProjectBuilder';
import { ErrorDecoder } from './components/decoder/ErrorDecoder';
import { HackathonCompanion } from './components/hackathon/HackathonCompanion';
import { StarterHub } from './components/hub/StarterHub';
import { HeaderHUD } from './components/layout/HeaderHUD';
import { OverviewHero } from './components/layout/OverviewHero';
import { RewardsModal } from './components/layout/RewardsModal';
import { AppProvider, useAppState } from './state/AppContext';

function AppShell() {
  const { state, dispatch } = useAppState();
  const [rewardsOpen, setRewardsOpen] = useState(false);

  const showFloatingRewardToast =
    state.lastRewardBanner !== null && state.activeModule !== 'arena';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <HeaderHUD onOpenRewards={() => setRewardsOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 py-6">
        <OverviewHero />

        {showFloatingRewardToast && state.lastRewardBanner && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-300 bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-950 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 font-bold text-white">
                <Sparkles className="h-3.5 w-3.5" />+{state.lastRewardBanner.xpGained} XP
              </span>
              {state.lastRewardBanner.badgeUnlocked && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-900 ring-1 ring-amber-300">
                  <Award className="h-3.5 w-3.5 text-amber-600" />
                  {state.lastRewardBanner.badgeUnlocked.title}
                </span>
              )}
              <span>{state.lastRewardBanner.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dispatch({ type: 'DISMISS_REWARD_BANNER' })}
              aria-label="Dismiss reward notification"
              className="rounded-lg p-1 text-indigo-700 hover:bg-indigo-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {state.activeModule === 'arena' && <PracticeArena />}
        {state.activeModule === 'hub' && <StarterHub />}
        {state.activeModule === 'decoder' && <ErrorDecoder />}
        {state.activeModule === 'builder' && <MiniProjectBuilder />}
        {state.activeModule === 'hackathon' && <HackathonCompanion />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        Zero-to-Builder · Campus Vertical Beginner Coding &amp; Hackathon Companion · Built to run
        lightweight on a single branch (&lt; 10 MB)
      </footer>

      <RewardsModal isOpen={rewardsOpen} onClose={() => setRewardsOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
