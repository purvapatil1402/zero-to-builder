import { BADGES, getBadgeById } from '../data/badges';
import { CHALLENGES } from '../data/challenges';
import { HACKATHON_CHECKLIST } from '../data/hackathonGuide';
import { PROJECT_TEMPLATES } from '../data/projectTemplates';
import { AppState, Badge, DifficultyTier, MiniProjectDraft, MiniProjectTemplate, ModuleId, ReadmeDraft } from '../types';

export type AppAction =
  | { type: 'SET_MODULE'; module: ModuleId }
  | { type: 'ANSWER_CHALLENGE'; challengeId: string; isCorrect: boolean }
  | { type: 'MARK_HUB_EXPLORED'; conceptId: string }
  | { type: 'RECORD_DECODER_USE' }
  | { type: 'LOAD_PROJECT_TEMPLATE'; template: MiniProjectTemplate }
  | { type: 'UPDATE_PROJECT_DRAFT'; patch: Partial<MiniProjectDraft> }
  | { type: 'COMPLETE_BLUEPRINT' }
  | { type: 'TOGGLE_CHECKLIST_ITEM'; itemId: string }
  | { type: 'UPDATE_README_DRAFT'; patch: Partial<ReadmeDraft> }
  | { type: 'SYNC_README_FROM_BUILDER' }
  | { type: 'DISMISS_REWARD_BANNER' }
  | { type: 'RESET_PROGRESS' };

export function getLearnerRank(xp: number): {
  title: string;
  level: number;
  nextLevelXp: number;
  currentLevelFloor: number;
} {
  if (xp < 100) {
    return { title: 'Day-0 Explorer', level: 1, currentLevelFloor: 0, nextLevelXp: 100 };
  }
  if (xp < 250) {
    return { title: 'Logic Apprentice', level: 2, currentLevelFloor: 100, nextLevelXp: 250 };
  }
  if (xp < 450) {
    return { title: 'Bug Buster', level: 3, currentLevelFloor: 250, nextLevelXp: 450 };
  }
  if (xp < 700) {
    return { title: 'Prototype Crafter', level: 4, currentLevelFloor: 450, nextLevelXp: 700 };
  }
  return { title: 'Campus Builder', level: 5, currentLevelFloor: 700, nextLevelXp: 1000 };
}

function templateToDraft(template: MiniProjectTemplate): MiniProjectDraft {
  return {
    templateId: template.id,
    title: template.title,
    campusProblem: template.campusProblem,
    targetLanguage: template.targetLanguage,
    inputs: template.inputs.map((i) => ({ ...i })),
    logicSteps: [...template.logicSteps],
    outputDescription: template.outputDescription,
    testCases: template.testCases.map((t) => ({ ...t })),
    blueprintCompleted: false,
  };
}

export function createInitialState(): AppState {
  const defaultTemplate = PROJECT_TEMPLATES[0];
  return {
    activeModule: 'arena',
    xp: 0,
    streak: 0,
    bestStreak: 0,
    completedChallengeIds: [],
    wrongAttemptCounts: {},
    unlockedBadgeIds: [],
    unlockedTips: [],
    decoderUses: 0,
    hubExploredIds: [],
    projectDraft: templateToDraft(defaultTemplate),
    checklistDoneIds: [],
    readmeDraft: {
      projectTitle: defaultTemplate.title,
      vertical: 'Campus',
      problem: defaultTemplate.campusProblem,
      solution:
        'A beginner-friendly tool that takes simple student inputs and instantly computes accurate results with edge-case checks.',
      approach: defaultTemplate.logicSteps.join(' -> '),
      techStack:
        defaultTemplate.targetLanguage === 'python'
          ? 'Python 3 (or React + TypeScript web UI)'
          : 'C (GCC) / Lightweight Web UI',
      assumptions:
        'Users enter valid numeric counts (with guard checks for 0 or negative inputs); all calculations run locally with zero external dependencies.',
      deployedUrl: 'https://your-app-name.vercel.app',
      repoUrl: 'https://github.com/your-username/your-campus-repo',
    },
    lastRewardBanner: null,
  };
}

function isTierCompleted(tier: DifficultyTier, completedIds: string[]): boolean {
  const tierChallenges = CHALLENGES.filter((c) => c.tier === tier);
  return tierChallenges.length > 0 && tierChallenges.every((c) => completedIds.includes(c.id));
}

function unlockNewBadges(
  existingBadgeIds: string[],
  candidateIds: string[]
): { updatedBadgeIds: string[]; newlyUnlocked: Badge[] } {
  const updated = [...existingBadgeIds];
  const newlyUnlocked: Badge[] = [];
  for (const id of candidateIds) {
    if (!updated.includes(id)) {
      const badge = getBadgeById(id);
      if (badge) {
        updated.push(id);
        newlyUnlocked.push(badge);
      }
    }
  }
  return { updatedBadgeIds: updated, newlyUnlocked };
}

export function gameReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_MODULE':
      return { ...state, activeModule: action.module };

    case 'ANSWER_CHALLENGE': {
      const challenge = CHALLENGES.find((c) => c.id === action.challengeId);
      if (!challenge) return state;

      if (!action.isCorrect) {
        return {
          ...state,
          streak: 0,
          wrongAttemptCounts: {
            ...state.wrongAttemptCounts,
            [challenge.id]: (state.wrongAttemptCounts[challenge.id] ?? 0) + 1,
          },
          lastRewardBanner: null,
        };
      }

      const alreadyDone = state.completedChallengeIds.includes(challenge.id);
      if (alreadyDone) {
        return {
          ...state,
          lastRewardBanner: {
            xpGained: 0,
            tipUnlocked: challenge.unlockedTip,
            message: `Reviewed "${challenge.title}"! (XP already claimed on first completion.)`,
          },
        };
      }

      const newStreak = state.streak + 1;
      const bestStreak = Math.max(state.bestStreak, newStreak);
      const streakBonus = newStreak >= 3 ? 10 : 0;
      const xpGained = challenge.xpReward + streakBonus;
      const completedChallengeIds = [...state.completedChallengeIds, challenge.id];

      const tipExists = state.unlockedTips.some((t) => t.id === challenge.unlockedTip.id);
      const unlockedTips = tipExists
        ? state.unlockedTips
        : [challenge.unlockedTip, ...state.unlockedTips];

      const badgeCandidates: string[] = ['first-spark'];
      if (newStreak >= 3) badgeCandidates.push('streak-3');
      if (isTierCompleted('easy', completedChallengeIds)) badgeCandidates.push('easy-explorer');
      if (isTierCompleted('middle', completedChallengeIds)) badgeCandidates.push('middle-mover');
      if (isTierCompleted('hard', completedChallengeIds)) badgeCandidates.push('hard-hacker');
      if (isTierCompleted('expert', completedChallengeIds)) badgeCandidates.push('expert-builder');

      const { updatedBadgeIds, newlyUnlocked } = unlockNewBadges(
        state.unlockedBadgeIds,
        badgeCandidates
      );

      return {
        ...state,
        xp: state.xp + xpGained,
        streak: newStreak,
        bestStreak,
        completedChallengeIds,
        unlockedBadgeIds: updatedBadgeIds,
        unlockedTips,
        lastRewardBanner: {
          xpGained,
          badgeUnlocked: newlyUnlocked[0],
          tipUnlocked: challenge.unlockedTip,
          message:
            streakBonus > 0
              ? `Solved "${challenge.title}" with a ${newStreak}x Streak (+${streakBonus} bonus XP)!`
              : `Solved "${challenge.title}"! Unlocked a new Beginner Tip.`,
        },
      };
    }

    case 'MARK_HUB_EXPLORED': {
      if (state.hubExploredIds.includes(action.conceptId)) {
        return state;
      }
      return {
        ...state,
        xp: state.xp + 10,
        hubExploredIds: [...state.hubExploredIds, action.conceptId],
      };
    }

    case 'RECORD_DECODER_USE': {
      const nextCount = state.decoderUses + 1;
      const isFirstUse = state.decoderUses === 0;
      const { updatedBadgeIds, newlyUnlocked } = unlockNewBadges(
        state.unlockedBadgeIds,
        ['error-detective']
      );

      return {
        ...state,
        decoderUses: nextCount,
        xp: isFirstUse ? state.xp + 15 : state.xp,
        unlockedBadgeIds: updatedBadgeIds,
        lastRewardBanner:
          newlyUnlocked.length > 0
            ? {
                xpGained: 15,
                badgeUnlocked: newlyUnlocked[0],
                message: 'Decoded your first bug! Earned the Error Detective badge.',
              }
            : state.lastRewardBanner,
      };
    }

    case 'LOAD_PROJECT_TEMPLATE':
      return {
        ...state,
        projectDraft: templateToDraft(action.template),
      };

    case 'UPDATE_PROJECT_DRAFT':
      return {
        ...state,
        projectDraft: {
          ...state.projectDraft,
          ...action.patch,
        },
      };

    case 'COMPLETE_BLUEPRINT': {
      const firstCompletion = !state.unlockedBadgeIds.includes('blueprint-creator');
      const { updatedBadgeIds, newlyUnlocked } = unlockNewBadges(
        state.unlockedBadgeIds,
        ['blueprint-creator']
      );
      const xpGained = firstCompletion ? 40 : 0;

      return {
        ...state,
        xp: state.xp + xpGained,
        unlockedBadgeIds: updatedBadgeIds,
        projectDraft: {
          ...state.projectDraft,
          blueprintCompleted: true,
        },
        lastRewardBanner: firstCompletion
          ? {
              xpGained,
              badgeUnlocked: newlyUnlocked[0],
              message:
                'Mini-Project Blueprint completed! Your inputs, logic, and test cases are ready to code.',
            }
          : state.lastRewardBanner,
      };
    }

    case 'TOGGLE_CHECKLIST_ITEM': {
      const exists = state.checklistDoneIds.includes(action.itemId);
      const nextIds = exists
        ? state.checklistDoneIds.filter((id) => id !== action.itemId)
        : [...state.checklistDoneIds, action.itemId];

      const allDone = HACKATHON_CHECKLIST.every((item) => nextIds.includes(item.id));
      const { updatedBadgeIds, newlyUnlocked } = allDone
        ? unlockNewBadges(state.unlockedBadgeIds, ['submission-ready'])
        : { updatedBadgeIds: state.unlockedBadgeIds, newlyUnlocked: [] };

      const xpGained = newlyUnlocked.length > 0 ? 50 : 0;

      return {
        ...state,
        checklistDoneIds: nextIds,
        xp: state.xp + xpGained,
        unlockedBadgeIds: updatedBadgeIds,
        lastRewardBanner:
          newlyUnlocked.length > 0
            ? {
                xpGained,
                badgeUnlocked: newlyUnlocked[0],
                message: 'All Hackathon submission checks passed! You are Submission Ready.',
              }
            : state.lastRewardBanner,
      };
    }

    case 'UPDATE_README_DRAFT':
      return {
        ...state,
        readmeDraft: {
          ...state.readmeDraft,
          ...action.patch,
        },
      };

    case 'SYNC_README_FROM_BUILDER': {
      const d = state.projectDraft;
      return {
        ...state,
        readmeDraft: {
          ...state.readmeDraft,
          projectTitle: d.title || state.readmeDraft.projectTitle,
          problem: d.campusProblem || state.readmeDraft.problem,
          approach: d.logicSteps.filter((s) => s.trim()).join(' -> ') || state.readmeDraft.approach,
          techStack:
            d.targetLanguage === 'python'
              ? 'Python 3 (CLI / Lightweight Web App)'
              : 'C (GCC) / Lightweight Web App',
        },
      };
    }

    case 'DISMISS_REWARD_BANNER':
      return {
        ...state,
        lastRewardBanner: null,
      };

    case 'RESET_PROGRESS':
      return createInitialState();

    default:
      return state;
  }
}

export const ALL_BADGE_COUNT = BADGES.length;
