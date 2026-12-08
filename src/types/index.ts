export type ModuleId = 'arena' | 'hub' | 'decoder' | 'builder' | 'hackathon';

export type DifficultyTier = 'easy' | 'middle' | 'hard' | 'expert';

export type CodeLanguage = 'c' | 'python' | 'both';

export interface ProblemBrief {
  whatItMeans: string;
  watchOutFor: string;
  logicGuide: string;
  cConcept: string;
  pythonConcept: string;
}

export interface ChallengeOption {
  id: string;
  label: string;
  code?: string;
  isCorrect: boolean;
  explanation: string;
}

export interface UnlockedTip {
  id: string;
  title: string;
  category: 'Coding' | 'Debugging' | 'Hackathon';
  summary: string;
}

export interface Challenge {
  id: string;
  tier: DifficultyTier;
  title: string;
  language: CodeLanguage;
  xpReward: number;
  campusTag: string;
  brief: ProblemBrief;
  questionPrompt: string;
  codeSnippet?: {
    language: 'c' | 'python';
    code: string;
  };
  options: ChallengeOption[];
  correctSummary: string;
  nextStepTip: string;
  unlockedTip: UnlockedTip;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  requirementLabel: string;
  accent: 'emerald' | 'indigo' | 'amber' | 'rose' | 'violet' | 'cyan';
}

export interface StarterConcept {
  id: string;
  title: string;
  dayZeroAnalogy: string;
  plainSummary: string;
  cCode: string;
  pythonCode: string;
  cLineNotes: string[];
  pythonLineNotes: string[];
  keyDifference: string;
  beginnerTrap: string;
}

export interface ErrorSample {
  id: string;
  language: 'c' | 'python';
  label: string;
  rawInput: string;
}

export interface DecodedErrorResult {
  id: string;
  title: string;
  languageLabel: string;
  plainEnglish: string;
  whyItHappens: string;
  hint: string;
  steps: string[];
  beforeCode: string;
  afterCode: string;
  matchedRule: boolean;
}

export interface ProjectInputField {
  id: string;
  name: string;
  label: string;
  type: 'number' | 'decimal' | 'text';
  exampleValue: string;
}

export interface ProjectTestCase {
  id: string;
  description: string;
  sampleInput: string;
  expectedOutput: string;
}

export interface MiniProjectTemplate {
  id: string;
  title: string;
  campusProblem: string;
  difficulty: 'Beginner' | 'Day-1 Ready';
  targetLanguage: 'c' | 'python';
  inputs: ProjectInputField[];
  logicSteps: string[];
  outputDescription: string;
  testCases: ProjectTestCase[];
}

export interface MiniProjectDraft {
  templateId: string;
  title: string;
  campusProblem: string;
  targetLanguage: 'c' | 'python';
  inputs: ProjectInputField[];
  logicSteps: string[];
  outputDescription: string;
  testCases: ProjectTestCase[];
  blueprintCompleted: boolean;
}

export interface HackathonChecklistItem {
  id: string;
  title: string;
  category: 'GitHub' | 'Deployment' | 'Documentation' | 'Scope';
  whyItMatters: string;
  howToVerify: string;
}

export interface ReadmeDraft {
  projectTitle: string;
  vertical: string;
  problem: string;
  solution: string;
  approach: string;
  techStack: string;
  assumptions: string;
  deployedUrl: string;
  repoUrl: string;
}

export interface AppState {
  activeModule: ModuleId;
  xp: number;
  streak: number;
  bestStreak: number;
  completedChallengeIds: string[];
  wrongAttemptCounts: Record<string, number>;
  unlockedBadgeIds: string[];
  unlockedTips: UnlockedTip[];
  decoderUses: number;
  hubExploredIds: string[];
  projectDraft: MiniProjectDraft;
  checklistDoneIds: string[];
  readmeDraft: ReadmeDraft;
  lastRewardBanner: {
    xpGained: number;
    badgeUnlocked?: Badge;
    tipUnlocked?: UnlockedTip;
    message: string;
  } | null;
}
