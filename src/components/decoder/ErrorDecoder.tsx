import { AlertTriangle, CheckCircle2, Eye, Lightbulb, Sparkles, Terminal, Wrench } from 'lucide-react';
import { useState } from 'react';
import { ERROR_SAMPLES } from '../../data/errorPatterns';
import { useAppState } from '../../state/AppContext';
import { DecodedErrorResult } from '../../types';
import { decodeErrorText } from '../../utils/errorDecoder';

export function ErrorDecoder() {
  const { state, dispatch } = useAppState();
  const [inputText, setInputText] = useState<string>(ERROR_SAMPLES[0].rawInput);
  const [languageHint, setLanguageHint] = useState<'auto' | 'c' | 'python'>('auto');
  const [result, setResult] = useState<DecodedErrorResult>(() =>
    decodeErrorText(ERROR_SAMPLES[0].rawInput, 'auto')
  );
  const [showHint, setShowHint] = useState(false);

  const runDecode = (text: string, hint: 'auto' | 'c' | 'python') => {
    const decoded = decodeErrorText(text, hint);
    setResult(decoded);
    setShowHint(false);
    if (text.trim().length > 0) {
      dispatch({ type: 'RECORD_DECODER_USE' });
    }
  };

  const handleSampleClick = (raw: string, lang: 'c' | 'python') => {
    setInputText(raw);
    setLanguageHint(lang);
    runDecode(raw, lang);
  };

  return (
    <div className="space-y-6">
      {/* Input Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-cyan-700">
              <Wrench className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                &ldquo;I&apos;m Stuck&rdquo; Error &amp; Problem-Solving Decoder
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900">
              Translate Scary C &amp; Python Errors Into Plain English
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Paste any compiler/terminal error or describe what broke in your own words, or click a
              common beginner sample below.
            </p>
          </div>
          <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
            Decoded: {state.decoderUses} {state.decoderUses === 1 ? 'issue' : 'issues'}
          </span>
        </div>

        {/* One-Click Samples */}
        <div className="mt-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            One-Click Sample Issues
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {ERROR_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSampleClick(sample.rawInput, sample.language)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  inputText === sample.rawInput
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-900 ring-1 ring-cyan-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Textarea + Language Selector */}
        <div className="mt-4 space-y-3">
          <label htmlFor="error-decoder-input" className="block text-xs font-bold text-slate-700">
            Paste Error Message or Describe Your Problem
          </label>
          <textarea
            id="error-decoder-input"
            rows={3}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g. TypeError: can only concatenate str (not 'int') to str — or 'my while loop never stops'"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200 sm:text-sm"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">Language Hint:</span>
              {(['auto', 'c', 'python'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguageHint(lang)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase ${
                    languageHint === lang
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => runDecode(inputText, languageHint)}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-cyan-700"
            >
              <Sparkles className="h-4 w-4" />
              Decode Error
            </button>
          </div>
        </div>
      </section>

      {/* Diagnostic Output */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-cyan-600" />
            <h3 className="text-lg font-extrabold text-slate-900">{result.title}</h3>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              result.matchedRule
                ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
            }`}
          >
            {result.languageLabel}
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="text-xs font-extrabold uppercase tracking-wide text-cyan-900">
              In Plain English
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{result.plainEnglish}</p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Why Beginners Hit This
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{result.whyItHappens}</p>
          </div>
        </div>

        {/* Collapsible Quick Hint */}
        <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-indigo-950">
              <Lightbulb className="h-4 w-4 text-indigo-600" />
              Want a quick nudge before seeing the full steps?
            </div>
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1 text-xs font-bold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-100"
            >
              <Eye className="h-3.5 w-3.5" />
              {showHint ? 'Hide Hint' : 'Reveal Hint'}
            </button>
          </div>
          {showHint && <p className="mt-2 text-sm font-medium text-indigo-950">{result.hint}</p>}
        </div>

        {/* Step-by-Step Troubleshooting */}
        <div className="mt-5">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
            Step-by-Step Fix Checklist
          </h4>
          <ol className="mt-2.5 space-y-2">
            {result.steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Broken vs Fixed Snippet */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-rose-300 bg-slate-950">
            <div className="border-b border-slate-800 bg-rose-950/70 px-3.5 py-2 text-xs font-bold text-rose-200">
              Broken Pattern
            </div>
            <pre className="code-scroll overflow-x-auto p-3.5 text-xs text-rose-100">
              <code>{result.beforeCode}</code>
            </pre>
          </div>
          <div className="overflow-hidden rounded-xl border border-emerald-300 bg-slate-950">
            <div className="flex items-center gap-1.5 border-b border-slate-800 bg-emerald-950/70 px-3.5 py-2 text-xs font-bold text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Fixed Pattern
            </div>
            <pre className="code-scroll overflow-x-auto p-3.5 text-xs text-emerald-100">
              <code>{result.afterCode}</code>
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
