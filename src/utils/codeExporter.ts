import { MiniProjectDraft } from '../types';

function sanitizeIdentifier(raw: string, fallback: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
  if (!cleaned) return fallback;
  return /^[0-9]/.test(cleaned) ? `v_${cleaned}` : cleaned;
}

export function generateStarterCode(draft: MiniProjectDraft): string {
  const title = draft.title.trim() || 'Campus Mini-Project';
  const problem = draft.campusProblem.trim() || 'Solve a Campus student workflow.';
  const steps = draft.logicSteps.filter((s) => s.trim().length > 0);

  if (draft.targetLanguage === 'python') {
    const inputLines = draft.inputs.map((inp) => {
      const varName = sanitizeIdentifier(inp.name || inp.label, 'value');
      const prompt = inp.label || varName;
      if (inp.type === 'number') {
        return `    ${varName} = int(input("${prompt}: "))`;
      }
      if (inp.type === 'decimal') {
        return `    ${varName} = float(input("${prompt}: "))`;
      }
      return `    ${varName} = input("${prompt}: ").strip()`;
    });

    const stepComments =
      steps.length > 0
        ? steps.map((step, i) => `    # Step ${i + 1}: ${step}`).join('\n')
        : '    # Step 1: Add your calculation or decision logic here';

    return `# ${title}
# Campus Problem: ${problem}

def run_project():
    print("=== ${title} ===")
${inputLines.length > 0 ? inputLines.join('\n') : '    # Add inputs here'}

${stepComments}

    # Output
    print("Result:", "${draft.outputDescription.replace(/"/g, '\\"') || 'Done!'}")

if __name__ == "__main__":
    run_project()
`;
  }

  // C starter code
  const declarations: string[] = [];
  const scanfLines: string[] = [];

  draft.inputs.forEach((inp, idx) => {
    const varName = sanitizeIdentifier(inp.name || inp.label, `input_${idx + 1}`);
    const prompt = inp.label || varName;
    if (inp.type === 'number') {
      declarations.push(`    int ${varName} = 0;`);
      scanfLines.push(`    printf("${prompt}: ");\n    scanf("%d", &${varName});`);
    } else if (inp.type === 'decimal') {
      declarations.push(`    float ${varName} = 0.0f;`);
      scanfLines.push(`    printf("${prompt}: ");\n    scanf("%f", &${varName});`);
    } else {
      declarations.push(`    char ${varName}[64] = "";`);
      scanfLines.push(`    printf("${prompt}: ");\n    scanf("%63s", ${varName});`);
    }
  });

  const cSteps =
    steps.length > 0
      ? steps.map((step, i) => `    // Step ${i + 1}: ${step}`).join('\n')
      : '    // Step 1: Add your calculation or if/else logic here';

  return `// ${title}
// Campus Problem: ${problem}
#include <stdio.h>

int main() {
${declarations.length > 0 ? declarations.join('\n') : '    // Declare input variables here'}

    printf("=== ${title} ===\\n");
${scanfLines.length > 0 ? scanfLines.join('\n') : '    // Read inputs here'}

${cSteps}

    // Output
    printf("Result: ${draft.outputDescription.replace(/"/g, '\\"') || 'Done!'}\\n");
    return 0;
}
`;
}

export function generateProjectMarkdown(draft: MiniProjectDraft): string {
  const inputsList = draft.inputs
    .map((i) => `- **${i.label || i.name}** (\`${i.type}\`) — e.g. \`${i.exampleValue || 'N/A'}\``)
    .join('\n');
  const logicList = draft.logicSteps
    .filter((s) => s.trim())
    .map((s, idx) => `${idx + 1}. ${s}`)
    .join('\n');
  const testsList = draft.testCases
    .map((t) => `- **${t.description}**: Input \`${t.sampleInput}\` -> Expected \`${t.expectedOutput}\``)
    .join('\n');

  return `# ${draft.title || 'Campus Mini-Project'}

**Vertical:** Campus  
**Starter Language:** ${draft.targetLanguage === 'c' ? 'C' : 'Python'}

## Problem
${draft.campusProblem}

## Inputs
${inputsList || '- None defined yet'}

## Logic Steps
${logicList || '1. Define logic steps'}

## Expected Output
${draft.outputDescription}

## Test Cases
${testsList || '- Add at least 2 test cases (1 normal, 1 edge case)'}
`;
}
