import { DecodedErrorResult, ErrorSample } from '../types';

export const ERROR_SAMPLES: ErrorSample[] = [
  {
    id: 'c-semicolon',
    language: 'c',
    label: "C: expected ';' before '}' token",
    rawInput: "main.c:6:5: error: expected ';' before 'return' token",
  },
  {
    id: 'c-segfault',
    language: 'c',
    label: 'C: Segmentation fault (scanf missing &)',
    rawInput: 'Segmentation fault (core dumped) right after scanf("%d", marks)',
  },
  {
    id: 'py-indent',
    language: 'python',
    label: 'Python: IndentationError',
    rawInput: 'IndentationError: expected an indented block after \'if\' statement on line 3',
  },
  {
    id: 'py-typeerror',
    language: 'python',
    label: 'Python: TypeError str + int',
    rawInput: 'TypeError: can only concatenate str (not "int") to str',
  },
  {
    id: 'py-indexerror',
    language: 'python',
    label: 'Python: IndexError out of range',
    rawInput: 'IndexError: list index out of range',
  },
  {
    id: 'py-nameerror',
    language: 'python',
    label: 'Python: NameError not defined',
    rawInput: "NameError: name 'total_bill' is not defined",
  },
  {
    id: 'c-undeclared',
    language: 'c',
    label: 'C: undeclared identifier',
    rawInput: "error: 'count' undeclared (first use in this function)",
  },
  {
    id: 'infinite-loop',
    language: 'python',
    label: 'Logic: My loop runs forever / freezes',
    rawInput: 'My while loop keeps printing the same line and never stops',
  },
];

export interface ErrorPatternRule {
  id: string;
  keywords: RegExp[];
  result: Omit<DecodedErrorResult, 'id' | 'matchedRule'>;
}

export const ERROR_PATTERN_RULES: ErrorPatternRule[] = [
  {
    id: 'rule-c-semicolon',
    keywords: [/expected\s*['"]?;['"]?/i, /missing\s+semicolon/i],
    result: {
      title: 'Missing Semicolon (;) in C',
      languageLabel: 'C Compiler Error',
      plainEnglish:
        'C reached a new command or closing brace before seeing the semicolon (;) that finishes the previous line.',
      whyItHappens:
        'In C, every statement inside `{ }` must end with `;`. Because the compiler keeps scanning until it hits the next statement, it often blames the line BELOW the actual mistake.',
      hint: 'Check the line immediately ABOVE the line number shown in the error message.',
      steps: [
        'Find the line number mentioned in the error (e.g., line 6).',
        'Look at the line right above it (line 5).',
        'Add `;` at the very end of that statement (after `)` or a value).',
        'Make sure you did NOT accidentally put `;` after `#include <stdio.h>` or `int main()`.',
      ],
      beforeCode: `int seats = 40\nreturn 0;`,
      afterCode: `int seats = 40;\nreturn 0;`,
    },
  },
  {
    id: 'rule-c-segfault',
    keywords: [/segmentation\s+fault/i, /segfault/i, /core\s+dumped/i, /scanf.*&/i],
    result: {
      title: 'Memory Access Crash (Segmentation Fault)',
      languageLabel: 'C Runtime Error',
      plainEnglish:
        'Your C program tried to touch memory it does not own—most often from a missing `&` in `scanf` or going past the end of an array.',
      whyItHappens:
        'C trusts you with raw memory addresses. Passing `marks` instead of `&marks` to `scanf("%d", ...)` tells C to write into an invalid random address.',
      hint: 'Search your code for every `scanf` call and every array `[index]` access.',
      steps: [
        'For every `scanf("%d", var)` or `scanf("%f", var)`, verify `&` is before `var` (except `char[]` strings).',
        'Check every `for` loop over an array of size `N`: make sure it stops at `i < N`, NOT `i <= N`.',
        'Check any pointer variables to ensure they point to a real variable before reading `*ptr`.',
      ],
      beforeCode: `int age;\nscanf("%d", age); // Missing &`,
      afterCode: `int age;\nscanf("%d", &age); // Passes address`,
    },
  },
  {
    id: 'rule-py-indent',
    keywords: [/indentationerror/i, /expected an indented block/i, /unexpected indent/i],
    result: {
      title: 'Python Indentation Misalignment',
      languageLabel: 'Python Syntax Error',
      plainEnglish:
        'Python uses leading spaces to group code inside `if`, `for`, `while`, or `def`. One or more lines are shifted the wrong amount.',
      whyItHappens:
        'Either the line right after a colon (`:`) was not indented, or spaces and Tab characters were mixed in the same file.',
      hint: 'Look at the line ending with `:` right above the error—does the next line start 4 spaces to the right?',
      steps: [
        'Check every line ending with `:` (`if`, `elif`, `else`, `for`, `while`, `def`).',
        'Indent the lines belonging inside that block by exactly 4 spaces.',
        'Remove extra stray spaces on normal top-level lines.',
        'Use spaces consistently instead of mixing Tabs and Spaces.',
      ],
      beforeCode: `if score >= 50:\nprint("Pass")`,
      afterCode: `if score >= 50:\n    print("Pass")`,
    },
  },
  {
    id: 'rule-py-typeerror-str',
    keywords: [
      /can only concatenate str/i,
      /unsupported operand type.*str.*int/i,
      /typeerror.*str/i,
      /int\(\)\s*input/i,
    ],
    result: {
      title: 'Mixing Text (str) and Numbers (int/float)',
      languageLabel: 'Python Runtime Error',
      plainEnglish:
        'You tried to join or add text (`"Total: "`) with a number (`50`) using `+`, or do math on raw `input()` text.',
      whyItHappens:
        '`+` means "glue text" for strings and "add math" for numbers. Python refuses to guess which one you meant when both meet.',
      hint: 'Wrap numbers with `str(...)` when printing, or wrap `input(...)` with `int(...)` / `float(...)` before doing math.',
      steps: [
        'Use an f-string like `print(f"Total: {total}")` instead of `"Total: " + total`.',
        'Or pass comma-separated arguments: `print("Total:", total)`.',
        'If the error comes from math on user input, convert it first: `qty = int(input("Qty: "))`.',
      ],
      beforeCode: `score = 90\nprint("Your score is " + score)`,
      afterCode: `score = 90\nprint(f"Your score is {score}")`,
    },
  },
  {
    id: 'rule-py-indexerror',
    keywords: [/indexerror/i, /list index out of range/i, /out of bounds/i],
    result: {
      title: 'List Index Out of Range',
      languageLabel: 'Python Runtime Error',
      plainEnglish:
        'You asked for a position in a list that does not exist (for example, asking for item `[3]` in a 3-item list whose positions are `0, 1, 2`).',
      whyItHappens:
        'Lists start counting at `0`, so the last valid index is always `len(my_list) - 1`. Also happens when a list is empty `[]` and you read `my_list[0]`.',
      hint: 'Print `len(my_list)` right before the failing line to see how many items are actually inside.',
      steps: [
        'Remember valid indices are `0` up to `len(items) - 1`.',
        'Use `items[-1]` to safely grab the last element instead of guessing its index.',
        'Before reading `items[0]`, guard with `if len(items) > 0:`.',
        'Prefer `for item in items:` over manual index loops when possible.',
      ],
      beforeCode: `names = ["Asha", "Dev", "Zoya"]\nprint(names[3])`,
      afterCode: `names = ["Asha", "Dev", "Zoya"]\nprint(names[2]) # or names[-1]`,
    },
  },
  {
    id: 'rule-py-nameerror',
    keywords: [/nameerror/i, /is not defined/i],
    result: {
      title: 'Variable or Function Name Not Recognized',
      languageLabel: 'Python Runtime Error',
      plainEnglish:
        'Python saw a word it has never heard of before—usually a spelling typo, wrong capitalization, or missing quotes around text.',
      whyItHappens:
        'Variables must be assigned BEFORE they are used, and spelling is case-sensitive (`Total` != `total`).',
      hint: 'Check spelling letter-by-letter against where you first created the variable.',
      steps: [
        'Verify the variable was created on a line ABOVE where it is used.',
        'Check exact spelling and uppercase/lowercase letters.',
        'If you meant literal text (like a student name), wrap it in quotes: `"Maya"`.',
        'Check if the variable was only created inside an `if` branch that did not run.',
      ],
      beforeCode: `total_bill = 150\nprint(totalBill)`,
      afterCode: `total_bill = 150\nprint(total_bill)`,
    },
  },
  {
    id: 'rule-c-undeclared',
    keywords: [/undeclared/i, /was not declared/i, /implicit declaration/i],
    result: {
      title: 'Undeclared Variable or Missing Header in C',
      languageLabel: 'C Compiler Error',
      plainEnglish:
        'C encountered a variable or function name you haven\'t introduced yet.',
      whyItHappens:
        'Unlike Python, C requires you to declare every variable with its type (`int count = 0;`) before using it, and `#include <stdio.h>` for `printf`/`scanf`.',
      hint: 'Check if you forgot `int`/`float` before the variable name, misspelled it, or created it inside `{ }` braces.',
      steps: [
        'Make sure `#include <stdio.h>` is at line 1 if `printf` or `scanf` is flagged.',
        'Declare the variable with a type (`int count = 0;`) before its first use.',
        'If declared inside a `for` loop or `if { }`, move the declaration outside `{ }` if you need it afterward.',
      ],
      beforeCode: `count = 0;\nprintf("%d", count);`,
      afterCode: `int count = 0;\nprintf("%d", count);`,
    },
  },
  {
    id: 'rule-infinite-loop',
    keywords: [/infinite/i, /never stops/i, /keeps printing/i, /freezes/i, /hangs/i],
    result: {
      title: 'Infinite Loop (Program Never Ends)',
      languageLabel: 'C & Python Logic Issue',
      plainEnglish:
        'Your `while` or `for` loop condition never becomes False, so the computer repeats it endlessly.',
      whyItHappens:
        'The counter variable either isn\'t changing inside the loop, or is moving in the wrong direction (`+ 1` instead of `- 1`).',
      hint: 'Press Ctrl+C in your terminal to stop it, then print your loop variable inside the loop to watch how it changes.',
      steps: [
        'Stop the running program with `Ctrl + C` in the terminal.',
        'Look at your `while` condition (e.g., `while count > 0:`).',
        'Confirm a line INSIDE the loop moves `count` closer to stopping (`count -= 1`).',
        'In C, check you didn\'t put an accidental semicolon right after `while (cond);` or `for (...);`.',
      ],
      beforeCode: `n = 3\nwhile n > 0:\n    print(n)\n    # forgot n -= 1`,
      afterCode: `n = 3\nwhile n > 0:\n    print(n)\n    n -= 1`,
    },
  },
  {
    id: 'rule-zero-division',
    keywords: [/zerodivisionerror/i, /division by zero/i, /divide by zero/i],
    result: {
      title: 'Division by Zero',
      languageLabel: 'C & Python Runtime Error',
      plainEnglish:
        'Your math formula tried to divide by `0` (for example, splitting a bill among `0` people or averaging an empty list).',
      whyItHappens:
        'When input is `0` or a list has length `0`, `total / count` fails mathematically.',
      hint: 'Add an `if count == 0:` check right before the `/` operation.',
      steps: [
        'Find the `/` or `%` line mentioned in the error.',
        'Print the variable on the right side of `/` right before dividing.',
        'Add a guard check: `if count <= 0: print("Need at least 1")` before dividing.',
      ],
      beforeCode: `avg = total / count`,
      afterCode: `if count > 0:\n    avg = total / count\nelse:\n    avg = 0`,
    },
  },
];
