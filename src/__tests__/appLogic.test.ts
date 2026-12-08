import { describe, expect, it } from 'vitest';
import { CHALLENGES } from '../data/challenges';
import { HACKATHON_CHECKLIST } from '../data/hackathonGuide';
import { PROJECT_TEMPLATES } from '../data/projectTemplates';
import { createInitialState, gameReducer } from '../state/gameReducer';
import { generateProjectMarkdown, generateStarterCode } from '../utils/codeExporter';
import { decodeErrorText } from '../utils/errorDecoder';

describe('Curriculum Data Integrity', () => {
  it('organizes challenges across all four tiers with valid briefs and explanations', () => {
    const tiers = ['easy', 'middle', 'hard', 'expert'] as const;
    for (const tier of tiers) {
      const items = CHALLENGES.filter((c) => c.tier === tier);
      expect(items.length).toBeGreaterThanOrEqual(4);
      for (const item of items) {
        expect(item.brief.whatItMeans.length).toBeGreaterThan(10);
        expect(item.brief.watchOutFor.length).toBeGreaterThan(10);
        expect(item.brief.logicGuide.length).toBeGreaterThan(10);
        const correctOptions = item.options.filter((o) => o.isCorrect);
        expect(correctOptions).toHaveLength(1);
        for (const opt of item.options) {
          expect(opt.explanation.length).toBeGreaterThan(10);
        }
      }
    }
  });
});

describe('Game Reducer Progression & Rewards', () => {
  it('handles wrong answers by resetting streak without awarding XP', () => {
    let state = createInitialState();
    state = gameReducer(state, {
      type: 'ANSWER_CHALLENGE',
      challengeId: 'easy-1',
      isCorrect: true,
    });
    expect(state.xp).toBeGreaterThan(0);
    expect(state.streak).toBe(1);

    const prevXp = state.xp;
    state = gameReducer(state, {
      type: 'ANSWER_CHALLENGE',
      challengeId: 'easy-2',
      isCorrect: false,
    });
    expect(state.xp).toBe(prevXp);
    expect(state.streak).toBe(0);
    expect(state.wrongAttemptCounts['easy-2']).toBe(1);
  });

  it('awards XP, streak bonus, tips, and tier badges on completion without duplicate farming', () => {
    let state = createInitialState();
    const easyIds = CHALLENGES.filter((c) => c.tier === 'easy').map((c) => c.id);

    for (const id of easyIds) {
      state = gameReducer(state, {
        type: 'ANSWER_CHALLENGE',
        challengeId: id,
        isCorrect: true,
      });
    }

    expect(state.completedChallengeIds).toHaveLength(easyIds.length);
    expect(state.unlockedBadgeIds).toContain('first-spark');
    expect(state.unlockedBadgeIds).toContain('streak-3');
    expect(state.unlockedBadgeIds).toContain('easy-explorer');
    expect(state.unlockedTips.length).toBe(easyIds.length);

    const xpAfterEasy = state.xp;
    state = gameReducer(state, {
      type: 'ANSWER_CHALLENGE',
      challengeId: easyIds[0],
      isCorrect: true,
    });
    expect(state.xp).toBe(xpAfterEasy);
  });

  it('unlocks badges across Decoder, Builder, and Hackathon Checklist modules', () => {
    let state = createInitialState();

    state = gameReducer(state, { type: 'RECORD_DECODER_USE' });
    expect(state.unlockedBadgeIds).toContain('error-detective');

    state = gameReducer(state, { type: 'COMPLETE_BLUEPRINT' });
    expect(state.unlockedBadgeIds).toContain('blueprint-creator');
    expect(state.projectDraft.blueprintCompleted).toBe(true);

    for (const item of HACKATHON_CHECKLIST) {
      state = gameReducer(state, { type: 'TOGGLE_CHECKLIST_ITEM', itemId: item.id });
    }
    expect(state.unlockedBadgeIds).toContain('submission-ready');
  });
});

describe('Error Decoder Engine', () => {
  it('matches known C, Python, and logic patterns in plain English', () => {
    const cSemi = decodeErrorText("main.c:4: error: expected ';' before 'return'");
    expect(cSemi.matchedRule).toBe(true);
    expect(cSemi.title).toContain('Semicolon');

    const pyType = decodeErrorText('TypeError: can only concatenate str (not "int") to str');
    expect(pyType.matchedRule).toBe(true);
    expect(pyType.title).toContain('Text');

    const loopIssue = decodeErrorText('My while loop freezes and never stops');
    expect(loopIssue.matchedRule).toBe(true);
    expect(loopIssue.title).toContain('Infinite Loop');
  });

  it('falls back to 4-step beginner triage for unknown custom errors', () => {
    const unknown = decodeErrorText('Weird custom traceback on line 12 in main.py', 'python');
    expect(unknown.matchedRule).toBe(false);
    expect(unknown.steps.length).toBeGreaterThanOrEqual(3);
  });
});

describe('Mini-Project Code & Markdown Exporter', () => {
  const toDraft = (
    tpl: (typeof PROJECT_TEMPLATES)[number],
    blueprintCompleted: boolean
  ) => ({
    templateId: tpl.id,
    title: tpl.title,
    campusProblem: tpl.campusProblem,
    targetLanguage: tpl.targetLanguage,
    inputs: tpl.inputs,
    logicSteps: tpl.logicSteps,
    outputDescription: tpl.outputDescription,
    testCases: tpl.testCases,
    blueprintCompleted,
  });

  it('generates Python and C starter code plus Markdown spec from templates', () => {
    const pyTemplate = PROJECT_TEMPLATES[0];
    const pyCode = generateStarterCode(toDraft(pyTemplate, false));
    expect(pyCode).toContain('def run_project():');
    expect(pyCode).toContain(pyTemplate.title);

    const cTemplate = PROJECT_TEMPLATES[1];
    const cCode = generateStarterCode(toDraft(cTemplate, false));
    expect(cCode).toContain('#include <stdio.h>');
    expect(cCode).toContain('scanf(');

    const md = generateProjectMarkdown(toDraft(pyTemplate, true));
    expect(md).toContain('**Vertical:** Campus');
    expect(md).toContain('## Test Cases');
  });
});
