import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FlaskConical,
  Hammer,
  Plus,
  Rocket,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROJECT_TEMPLATES } from '../../data/projectTemplates';
import { useAppState } from '../../state/AppContext';
import { ProjectInputField, ProjectTestCase } from '../../types';
import { generateProjectMarkdown, generateStarterCode } from '../../utils/codeExporter';

const BUILDER_STEPS = [
  '1. Idea & Template',
  '2. Inputs',
  '3. Logic Steps',
  '4. Outputs & Tests',
  '5. Starter Blueprint',
];

export function MiniProjectBuilder() {
  const { state, dispatch } = useAppState();
  const draft = state.projectDraft;
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [verifiedTests, setVerifiedTests] = useState<Record<string, boolean>>({});
  const [copiedType, setCopiedType] = useState<'code' | 'markdown' | null>(null);

  const starterCode = useMemo(() => generateStarterCode(draft), [draft]);
  const projectMarkdown = useMemo(() => generateProjectMarkdown(draft), [draft]);

  const handleCopy = async (text: string, type: 'code' | 'markdown') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const addInput = () => {
    const next: ProjectInputField = {
      id: `in-${Date.now()}`,
      name: `input_${draft.inputs.length + 1}`,
      label: 'New Input Field',
      type: 'number',
      exampleValue: '10',
    };
    dispatch({ type: 'UPDATE_PROJECT_DRAFT', patch: { inputs: [...draft.inputs, next] } });
  };

  const updateInput = (id: string, patch: Partial<ProjectInputField>) => {
    dispatch({
      type: 'UPDATE_PROJECT_DRAFT',
      patch: {
        inputs: draft.inputs.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      },
    });
  };

  const removeInput = (id: string) => {
    dispatch({
      type: 'UPDATE_PROJECT_DRAFT',
      patch: { inputs: draft.inputs.filter((item) => item.id !== id) },
    });
  };

  const addLogicStep = () => {
    dispatch({
      type: 'UPDATE_PROJECT_DRAFT',
      patch: { logicSteps: [...draft.logicSteps, 'Describe the next calculation or rule...'] },
    });
  };

  const updateLogicStep = (index: number, value: string) => {
    const next = [...draft.logicSteps];
    next[index] = value;
    dispatch({ type: 'UPDATE_PROJECT_DRAFT', patch: { logicSteps: next } });
  };

  const moveLogicStep = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.logicSteps.length) return;
    const next = [...draft.logicSteps];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    dispatch({ type: 'UPDATE_PROJECT_DRAFT', patch: { logicSteps: next } });
  };

  const removeLogicStep = (index: number) => {
    dispatch({
      type: 'UPDATE_PROJECT_DRAFT',
      patch: { logicSteps: draft.logicSteps.filter((_, i) => i !== index) },
    });
  };

  const addTestCase = () => {
    const next: ProjectTestCase = {
      id: `tc-${Date.now()}`,
      description: 'New Edge / Sample Test',
      sampleInput: 'value=0',
      expectedOutput: 'Handles input gracefully',
    };
    dispatch({ type: 'UPDATE_PROJECT_DRAFT', patch: { testCases: [...draft.testCases, next] } });
  };

  const updateTestCase = (id: string, patch: Partial<ProjectTestCase>) => {
    dispatch({
      type: 'UPDATE_PROJECT_DRAFT',
      patch: {
        testCases: draft.testCases.map((tc) => (tc.id === id ? { ...tc, ...patch } : tc)),
      },
    });
  };

  const removeTestCase = (id: string) => {
    dispatch({
      type: 'UPDATE_PROJECT_DRAFT',
      patch: { testCases: draft.testCases.filter((tc) => tc.id !== id) },
    });
  };

  return (
    <div className="space-y-6">
      {/* Stepper Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-violet-700">
              <Hammer className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Guided Mini-Project Builder
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900">
              Turn a Campus Idea Into Inputs, Logic, Outputs &amp; Test Cases
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Start with a Campus template or customize every step. Finish Step 5 to earn the
              Blueprint Creator badge (+40 XP).
            </p>
          </div>
          {draft.blueprintCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              Blueprint Completed
            </span>
          )}
        </div>

        {/* 5-Step Tabs */}
        <div className="mt-4 grid gap-2 sm:grid-cols-5">
          {BUILDER_STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                stepIndex === idx
                  ? 'border-violet-600 bg-violet-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Active Step Panel */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        {stepIndex === 0 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-600">
                Choose a Campus Starter Template
              </h3>
              <div className="mt-2.5 grid gap-3 md:grid-cols-3">
                {PROJECT_TEMPLATES.map((tpl) => {
                  const active = draft.templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => dispatch({ type: 'LOAD_PROJECT_TEMPLATE', template: tpl })}
                      className={`rounded-xl border p-4 text-left transition ${
                        active
                          ? 'border-violet-500 bg-violet-50/70 ring-2 ring-violet-200'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          {tpl.targetLanguage}
                        </span>
                        <span className="text-[11px] font-semibold text-violet-700">
                          {tpl.difficulty}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-extrabold text-slate-900">{tpl.title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {tpl.campusProblem}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">Project Title</label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) =>
                    dispatch({ type: 'UPDATE_PROJECT_DRAFT', patch: { title: e.target.value } })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Starter Language</label>
                <div className="mt-1 flex gap-2">
                  {(['python', 'c'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() =>
                        dispatch({ type: 'UPDATE_PROJECT_DRAFT', patch: { targetLanguage: lang } })
                      }
                      className={`flex-1 rounded-xl border px-3 py-2 text-xs font-extrabold uppercase ${
                        draft.targetLanguage === lang
                          ? 'border-violet-600 bg-violet-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      {lang === 'python' ? 'Python 3' : 'C Language'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700">
                  Campus Problem Statement (1–2 sentences)
                </label>
                <textarea
                  rows={2}
                  value={draft.campusProblem}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_PROJECT_DRAFT',
                      patch: { campusProblem: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>
            </div>
          </div>
        )}

        {stepIndex === 1 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Step 2: What Inputs Does Your Program Need?
                </h3>
                <p className="text-xs text-slate-500">
                  Think about the 2–4 pieces of data a student types in.
                </p>
              </div>
              <button
                type="button"
                onClick={addInput}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-700"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Input
              </button>
            </div>

            <div className="space-y-3">
              {draft.inputs.map((inp) => (
                <div
                  key={inp.id}
                  className="grid gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-12 sm:items-end"
                >
                  <div className="sm:col-span-3">
                    <label className="text-[11px] font-bold text-slate-600">Variable Name</label>
                    <input
                      type="text"
                      value={inp.name}
                      onChange={(e) => updateInput(inp.id, { name: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="text-[11px] font-bold text-slate-600">Human Label</label>
                    <input
                      type="text"
                      value={inp.label}
                      onChange={(e) => updateInput(inp.id, { label: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600">Type</label>
                    <select
                      value={inp.type}
                      onChange={(e) =>
                        updateInput(inp.id, {
                          type: e.target.value as ProjectInputField['type'],
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                    >
                      <option value="number">Whole Number</option>
                      <option value="decimal">Decimal</option>
                      <option value="text">Text</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600">Example</label>
                    <input
                      type="text"
                      value={inp.exampleValue}
                      onChange={(e) => updateInput(inp.id, { exampleValue: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-1 sm:text-right">
                    <button
                      type="button"
                      onClick={() => removeInput(inp.id)}
                      aria-label="Remove input"
                      className="rounded-lg border border-rose-200 bg-white p-2 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {stepIndex === 2 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Step 3: Ordered Logic Steps (Plain English Algorithm)
                </h3>
                <p className="text-xs text-slate-500">
                  Break the problem into small steps in order—validation first, math/rules next,
                  output last.
                </p>
              </div>
              <button
                type="button"
                onClick={addLogicStep}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-700"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Step
              </button>
            </div>

            <div className="space-y-2.5">
              {draft.logicSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={step}
                    onChange={(e) => updateLogicStep(idx, e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => moveLogicStep(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move step up"
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLogicStep(idx, 1)}
                    disabled={idx === draft.logicSteps.length - 1}
                    aria-label="Move step down"
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeLogicStep(idx)}
                    aria-label="Delete step"
                    className="rounded-lg border border-rose-200 bg-white p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {stepIndex === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Step 4: Expected Output &amp; Test Cases
              </h3>
              <label className="mt-2 block text-xs font-bold text-slate-700">
                What should the user see on screen?
              </label>
              <input
                type="text"
                value={draft.outputDescription}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_PROJECT_DRAFT',
                    patch: { outputDescription: e.target.value },
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  <FlaskConical className="h-4 w-4 text-violet-600" />
                  Test Cases (Dry-Run Before Coding)
                </div>
                <button
                  type="button"
                  onClick={addTestCase}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Test Case
                </button>
              </div>

              <div className="mt-3 space-y-3">
                {draft.testCases.map((tc) => {
                  const checked = Boolean(verifiedTests[tc.id]);
                  return (
                    <div
                      key={tc.id}
                      className={`rounded-xl border p-3.5 ${
                        checked ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        <div>
                          <label className="text-[11px] font-bold text-slate-600">Scenario</label>
                          <input
                            type="text"
                            value={tc.description}
                            onChange={(e) =>
                              updateTestCase(tc.id, { description: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-600">
                            Sample Input
                          </label>
                          <input
                            type="text"
                            value={tc.sampleInput}
                            onChange={(e) =>
                              updateTestCase(tc.id, { sampleInput: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-600">
                            Expected Output
                          </label>
                          <input
                            type="text"
                            value={tc.expectedOutput}
                            onChange={(e) =>
                              updateTestCase(tc.id, { expectedOutput: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                          />
                        </div>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between">
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) =>
                              setVerifiedTests((prev) => ({
                                ...prev,
                                [tc.id]: e.target.checked,
                              }))
                            }
                            className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                          />
                          Logic steps cover this test case
                        </label>
                        <button
                          type="button"
                          onClick={() => removeTestCase(tc.id)}
                          className="text-xs font-semibold text-rose-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {stepIndex === 4 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Step 5: Your Starter Code &amp; Project Blueprint
                </h3>
                <p className="text-xs text-slate-500">
                  Copy this clean {draft.targetLanguage === 'c' ? 'C' : 'Python'} skeleton into
                  your editor and fill in each commented step!
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'COMPLETE_BLUEPRINT' })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {draft.blueprintCompleted ? 'Blueprint Saved!' : 'Complete Blueprint (+40 XP)'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'SYNC_README_FROM_BUILDER' });
                    dispatch({ type: 'SET_MODULE', module: 'hackathon' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  Send to Hackathon README
                </button>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200">
                    <Code2 className="h-4 w-4 text-violet-400" />
                    Starter {draft.targetLanguage === 'c' ? 'main.c' : 'main.py'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(starterCode, 'code')}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-200 hover:bg-slate-700"
                  >
                    {copiedType === 'code' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy Code
                      </>
                    )}
                  </button>
                </div>
                <pre className="code-scroll max-h-96 overflow-auto p-4 text-xs leading-relaxed text-slate-100">
                  <code>{starterCode}</code>
                </pre>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                  <span className="text-xs font-bold text-slate-800">Project Spec (Markdown)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(projectMarkdown, 'markdown')}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                  >
                    {copiedType === 'markdown' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy Spec
                      </>
                    )}
                  </button>
                </div>
                <pre className="code-scroll max-h-96 overflow-auto whitespace-pre-wrap p-4 text-xs leading-relaxed text-slate-700">
                  {projectMarkdown}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Prev / Next Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Previous Step
          </button>
          <span className="text-xs font-semibold text-slate-500">
            Step {stepIndex + 1} of {BUILDER_STEPS.length}
          </span>
          <button
            type="button"
            disabled={stepIndex === BUILDER_STEPS.length - 1}
            onClick={() => setStepIndex((i) => Math.min(BUILDER_STEPS.length - 1, i + 1))}
            className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700 disabled:opacity-40"
          >
            Next Step
          </button>
        </div>
      </section>
    </div>
  );
}
