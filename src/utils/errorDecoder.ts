import { ERROR_PATTERN_RULES } from '../data/errorPatterns';
import { DecodedErrorResult } from '../types';

export function decodeErrorText(
  rawInput: string,
  languageHint: 'auto' | 'c' | 'python' = 'auto'
): DecodedErrorResult {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return {
      id: 'empty-input',
      title: 'Paste an Error or Describe What Went Wrong',
      languageLabel: 'Waiting for Input',
      plainEnglish:
        'Paste a compiler message, Python traceback, or describe what happened (e.g., "my loop never stops") to get a plain-English diagnosis.',
      whyItHappens: 'No error text has been entered yet.',
      hint: 'Click one of the sample issue chips above to see how the decoder works right away.',
      steps: [
        'Copy the last 1–3 lines from your terminal or compiler output.',
        'Paste them into the box and click "Decode Error".',
      ],
      beforeCode: '// Paste your error or select a sample above',
      afterCode: '// Fix example will appear here',
      matchedRule: false,
    };
  }

  for (const rule of ERROR_PATTERN_RULES) {
    if (rule.keywords.some((regex) => regex.test(trimmed))) {
      return {
        id: rule.id,
        ...rule.result,
        matchedRule: true,
      };
    }
  }

  const looksLikeC =
    languageHint === 'c' ||
    /\b(gcc|clang|main\.c|printf|scanf|stdio|int main|token)\b/i.test(trimmed);
  const looksLikePython =
    languageHint === 'python' ||
    /\b(traceback|line \d+|python|\.py|def |print\(|none)\b/i.test(trimmed);

  const inferredLang = looksLikeC && !looksLikePython ? 'C' : looksLikePython ? 'Python' : 'C / Python';

  return {
    id: 'general-triage',
    title: 'Custom Issue: 4-Step Beginner Triage',
    languageLabel: `${inferredLang} Diagnostic Guide`,
    plainEnglish:
      'This exact error phrase is custom or uncommon, so let\'s break it down using the same 4-step checklist senior engineers use when debugging.',
    whyItHappens:
      'Most beginner errors come from one of 4 culprits: 1) syntax typo (missing `:`, `;`, quotes, or brackets), 2) variable name/type mismatch, 3) wrong indentation/braces, or 4) unexpected input like 0 or empty text.',
    hint: 'Read the LAST line of the error message first—and look at the line number just BEFORE it in your file.',
    steps: [
      'Locate the exact file & line number mentioned (and inspect the line right ABOVE it too).',
      'Check matching pairs: `( )`, `{ }`, `[ ]`, and `" "` quotes.',
      'Add a temporary `print(...)` / `printf(...)` right before the failing line to inspect your variable values.',
      'Re-run with a tiny simple input (like `2` or `"test"`) to isolate whether it is a syntax issue or a data issue.',
    ],
    beforeCode:
      inferredLang === 'C'
        ? `// Debug trick in C:\nprintf("DEBUG x=%d\\n", x);`
        : `# Debug trick in Python:\nprint("DEBUG x =", x, type(x))`,
    afterCode:
      inferredLang === 'C'
        ? `// Verify inputs before math:\nif (count <= 0) return 1;`
        : `# Verify inputs before math:\nif not items: print("Empty list!")`,
    matchedRule: false,
  };
}
