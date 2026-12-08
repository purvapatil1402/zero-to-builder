import { Badge } from '../types';

export const BADGES: Badge[] = [
  {
    id: 'first-spark',
    title: 'First Spark',
    description: 'Solved your very first coding challenge in the Practice Arena.',
    requirementLabel: 'Complete 1 challenge',
    accent: 'emerald',
  },
  {
    id: 'easy-explorer',
    title: 'Easy Explorer',
    description: 'Mastered all Easy-tier Day-0 concepts without giving up.',
    requirementLabel: 'Complete all Easy challenges',
    accent: 'emerald',
  },
  {
    id: 'middle-mover',
    title: 'Logic Apprentice',
    description: 'Conquered all Middle-tier challenges on loops, lists, and conditionals.',
    requirementLabel: 'Complete all Middle challenges',
    accent: 'indigo',
  },
  {
    id: 'hard-hacker',
    title: 'Bug Buster',
    description: 'Cleared all Hard-tier debugging and edge-case challenges.',
    requirementLabel: 'Complete all Hard challenges',
    accent: 'amber',
  },
  {
    id: 'expert-builder',
    title: 'Campus Expert',
    description: 'Completed every Expert-tier challenge across C and Python.',
    requirementLabel: 'Complete all Expert challenges',
    accent: 'rose',
  },
  {
    id: 'streak-3',
    title: 'On Fire (3x)',
    description: 'Answered 3 challenges correctly in a row.',
    requirementLabel: 'Reach a 3-answer streak',
    accent: 'amber',
  },
  {
    id: 'error-detective',
    title: 'Error Detective',
    description: 'Used the "I\'m Stuck" Decoder to diagnose a compiler or runtime error.',
    requirementLabel: 'Decode 1 error or issue',
    accent: 'cyan',
  },
  {
    id: 'blueprint-creator',
    title: 'Blueprint Creator',
    description: 'Turned a Campus problem into inputs, logic steps, outputs, and test cases.',
    requirementLabel: 'Complete a Mini-Project Blueprint',
    accent: 'violet',
  },
  {
    id: 'submission-ready',
    title: 'Submission Ready',
    description: 'Checked off every item in the Beginner Hackathon Submission Checklist.',
    requirementLabel: 'Complete all checklist items',
    accent: 'indigo',
  },
];

export function getBadgeById(id: string): Badge | undefined {
  return BADGES.find((b) => b.id === id);
}
