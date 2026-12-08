import { Challenge } from '../types';

export const CHALLENGES: Challenge[] = [
  // ==================== EASY TIER ====================
  {
    id: 'easy-1',
    tier: 'easy',
    title: 'Cafeteria Coffee Total',
    language: 'python',
    xpReward: 25,
    campusTag: 'Campus Cafe',
    brief: {
      whatItMeans:
        'You want to store the price of two snacks and print their combined cost. In code, variables act like labeled boxes holding values.',
      watchOutFor:
        'Putting quotes around numbers (like "20") turns them into text instead of math numbers!',
      logicGuide:
        '1) Create two number variables. 2) Add them using +. 3) Print the numeric result without quotes around the variable name.',
      cConcept: 'int tea = 15; int bun = 20; printf("%d", tea + bun);',
      pythonConcept: 'tea = 15; bun = 20; print(tea + bun)',
    },
    questionPrompt: 'What does this Python snippet print on screen?',
    codeSnippet: {
      language: 'python',
      code: 'chai = "15"\nsamosa = "20"\nprint(chai + samosa)',
    },
    options: [
      {
        id: 'a',
        label: '35',
        isCorrect: false,
        explanation:
          'Because "15" and "20" have quotes around them, Python treats them as text strings, not numbers—so + glues them together instead of doing math.',
      },
      {
        id: 'b',
        label: '1520',
        isCorrect: true,
        explanation:
          'Correct! Quotes make "15" and "20" text strings. Joining two strings with + produces "1520". Removing the quotes (15 + 20) gives 35.',
      },
      {
        id: 'c',
        label: 'chai + samosa',
        isCorrect: false,
        explanation:
          'print(chai + samosa) has no quotes around the variable names, so Python looks inside the variables rather than printing their names literally.',
      },
      {
        id: 'd',
        label: 'An error because you cannot add quotes',
        isCorrect: false,
        explanation:
          'Python allows + between two strings (concatenation). Errors only happen when you mix text and a real number like "15" + 20.',
      },
    ],
    correctSummary:
      'Quotes turn digits into text! Always drop quotes when storing numbers you plan to add, multiply, or compare.',
    nextStepTip:
      'Whenever input() gives you text in Python, wrap it in int(...) before doing math.',
    unlockedTip: {
      id: 'tip-easy-1',
      title: 'Numbers vs. Text ("15" != 15)',
      category: 'Coding',
      summary:
        'If your math produces weird glued-together digits like "1520", check whether quotes or raw input() turned your numbers into text.',
    },
  },
  {
    id: 'easy-2',
    tier: 'easy',
    title: 'Missing Semicolon Hunt',
    language: 'c',
    xpReward: 25,
    campusTag: 'First C Lab',
    brief: {
      whatItMeans:
        'C needs a semicolon (;) at the end of every statement—just like a period at the end of an English sentence.',
      watchOutFor:
        'The compiler error often points to the line AFTER the missing semicolon, because C only realizes the sentence never ended when it bumps into the next line.',
      logicGuide:
        'Scan every instruction inside main()—variable declarations, assignments, printf, and return—and check that each ends with ;.',
      cConcept: 'Every statement ends with ; (but #include lines and { } blocks do not).',
      pythonConcept: 'Python uses new lines instead of semicolons to end statements.',
    },
    questionPrompt: 'Why will this short C program fail to compile?',
    codeSnippet: {
      language: 'c',
      code: '#include <stdio.h>\n\nint main() {\n    int hostelRoom = 204\n    printf("Room: %d\\n", hostelRoom);\n    return 0;\n}',
    },
    options: [
      {
        id: 'a',
        label: 'printf cannot print numbers with %d',
        isCorrect: false,
        explanation:
          '%d is actually the exact placeholder C uses for whole integers (int). The printf line itself is valid.',
      },
      {
        id: 'b',
        label: 'Line 4 is missing a semicolon after 204',
        isCorrect: true,
        explanation:
          'Spot on! "int hostelRoom = 204" is a statement and must end with a semicolon (;). Without it, the compiler gets confused when it reaches printf.',
      },
      {
        id: 'c',
        label: '#include <stdio.h> needs a semicolon at the end',
        isCorrect: false,
        explanation:
          'Lines starting with # are preprocessor directives, not C statements—adding a semicolon after <stdio.h> would actually cause a warning or error.',
      },
      {
        id: 'd',
        label: 'Variable names in C cannot have capital letters',
        isCorrect: false,
        explanation:
          'C is case-sensitive, meaning hostelRoom and hostelroom are different names, but camelCase capital letters like hostelRoom are 100% legal.',
      },
    ],
    correctSummary:
      'In C, statements inside { } end with a semicolon (;), while #include directives and function headers ending in { do not.',
    nextStepTip:
      'When gcc says "expected \';\' before printf", look one line ABOVE printf.',
    unlockedTip: {
      id: 'tip-easy-2',
      title: 'Look One Line Above in C Errors',
      category: 'Debugging',
      summary:
        'C compilers often report a missing semicolon on the next line. Always inspect the line right above the reported error line.',
    },
  },
  {
    id: 'easy-3',
    tier: 'easy',
    title: '75% Attendance Gatekeeper',
    language: 'both',
    xpReward: 30,
    campusTag: 'Exam Eligibility',
    brief: {
      whatItMeans:
        'College rules allow students to sit for exams if attendance is 75% or higher. We need a decision (if/else) that checks this condition.',
      watchOutFor:
        'Using > 75 instead of >= 75 accidentally blocks a student who has exactly 75%!',
      logicGuide:
        'Ask: "Is attendance greater than OR equal to 75?" If yes, print Eligible; otherwise, print Shortage Warning.',
      cConcept: 'if (attendance >= 75) { ... } else { ... }',
      pythonConcept: 'if attendance >= 75: ... else: ...',
    },
    questionPrompt:
      'A student has exactly 75% attendance. Which condition correctly marks them Eligible?',
    codeSnippet: {
      language: 'python',
      code: 'attendance = 75\n# Which condition should go here?\nif CONDITION:\n    print("Eligible for Exam")\nelse:\n    print("Attendance Shortage")',
    },
    options: [
      {
        id: 'a',
        label: 'attendance > 75',
        isCorrect: false,
        explanation:
          '> means strictly greater than 75 (76, 77, ...). At 75, 75 > 75 is False, so the student would wrongly get "Attendance Shortage"!',
      },
      {
        id: 'b',
        label: 'attendance == 75',
        isCorrect: false,
        explanation:
          '== checks ONLY for exact equality. Someone with 90% attendance would fail 90 == 75!',
      },
      {
        id: 'c',
        label: 'attendance >= 75',
        isCorrect: true,
        explanation:
          'Yes! >= means "greater than or equal to". Both 75 and anything above 75 evaluate to True.',
      },
      {
        id: 'd',
        label: 'attendance = 75',
        isCorrect: false,
        explanation:
          'A single = assigns a value rather than comparing! In Python, using = inside an if causes a SyntaxError.',
      },
    ],
    correctSummary:
      'Always test boundary numbers like 75! Choosing between > and >= is one of the most common real-world logic checks.',
    nextStepTip:
      'Remember: = stores a value, == compares values, and >= includes the exact threshold.',
    unlockedTip: {
      id: 'tip-easy-3',
      title: 'Test Boundary Values First',
      category: 'Hackathon',
      summary:
        'Judges love edge cases! If your campus app has a rule like "minimum 75%" or "max 50 seats", test the exact cutoff number.',
    },
  },
  {
    id: 'easy-4',
    tier: 'easy',
    title: 'Printing 5 Shuttle Passes',
    language: 'python',
    xpReward: 30,
    campusTag: 'Campus Shuttle',
    brief: {
      whatItMeans:
        'Instead of writing print() five times, loops let the computer repeat an action automatically.',
      watchOutFor:
        'Python\'s range(5) starts at 0 and stops BEFORE 5, giving 0, 1, 2, 3, 4.',
      logicGuide:
        'Count how many times the loop runs, and check what number the loop variable holds on the first and last turn.',
      cConcept: 'for (int i = 0; i < 5; i++) runs for i = 0, 1, 2, 3, 4.',
      pythonConcept: 'for i in range(5): runs for i = 0, 1, 2, 3, 4.',
    },
    questionPrompt: 'What is the LAST number printed by this Python loop?',
    codeSnippet: {
      language: 'python',
      code: 'for seat in range(1, 5):\n    print("Pass #", seat)',
    },
    options: [
      {
        id: 'a',
        label: 'Pass # 5',
        isCorrect: false,
        explanation:
          'In Python, range(start, stop) NEVER includes the stop number! It stops right before 5.',
      },
      {
        id: 'b',
        label: 'Pass # 4',
        isCorrect: true,
        explanation:
          'Correct! range(1, 5) produces 1, 2, 3, 4. To include 5, you would write range(1, 6).',
      },
      {
        id: 'c',
        label: 'Pass # 0',
        isCorrect: false,
        explanation:
          'Because we wrote range(1, 5), counting starts at 1 instead of 0—and the question asks for the LAST number printed.',
      },
      {
        id: 'd',
        label: 'It prints forever',
        isCorrect: false,
        explanation:
          'for ... in range(...) always has a fixed finish line. Infinite loops typically happen with while loops when the condition never changes.',
      },
    ],
    correctSummary:
      'range(start, stop) starts at `start` and stops one step before `stop`. That matches C\'s `for (int i = 1; i < 5; i++)`.',
    nextStepTip:
      'Whenever you need 1 through N inclusive in Python, write range(1, N + 1).',
    unlockedTip: {
      id: 'tip-easy-4',
      title: 'Why Computers Start at 0',
      category: 'Coding',
      summary:
        'Both range(5) in Python and i < 5 in C count 5 items: 0, 1, 2, 3, 4. Keep that stop-before-end habit in mind!',
    },
  },

  // ==================== MIDDLE TIER ====================
  {
    id: 'middle-1',
    tier: 'middle',
    title: 'C Integer Division Trap',
    language: 'c',
    xpReward: 40,
    campusTag: 'GPA Calculator',
    brief: {
      whatItMeans:
        'When calculating averages or percentages in C, dividing two whole numbers behaves differently than on a pocket calculator.',
      watchOutFor:
        'In C, `int / int` chops off everything after the decimal point—even if you store the answer in a `float`!',
      logicGuide:
        'Check the types on BOTH sides of `/` BEFORE looking at the variable on the left side of `=`.',
      cConcept: '5 / 2 gives 2 in C; 5.0 / 2 gives 2.5.',
      pythonConcept: '5 / 2 gives 2.5 in Python 3; 5 // 2 gives 2.',
    },
    questionPrompt: 'What value gets stored in `avg` in this C snippet?',
    codeSnippet: {
      language: 'c',
      code: 'int total = 5;\nint courses = 2;\nfloat avg = total / courses;\nprintf("%.1f", avg);',
    },
    options: [
      {
        id: 'a',
        label: '2.5',
        isCorrect: false,
        explanation:
          'Making `avg` a float happens TOO LATE! C evaluates `total / courses` first. Since both are `int`, C computes `5 / 2 = 2`, then converts `2` into `2.0`.',
      },
      {
        id: 'b',
        label: '2.0',
        isCorrect: true,
        explanation:
          'Nailed it! Integer division happens before assignment, yielding `2`, which prints as `2.0` with `%.1f`. Fix it with `(float)total / courses`.',
      },
      {
        id: 'c',
        label: '3.0',
        isCorrect: false,
        explanation:
          'C integer division truncates (cuts off the decimal toward zero); it does NOT round 2.5 up to 3.',
      },
      {
        id: 'd',
        label: 'Compiler error: type mismatch',
        isCorrect: false,
        explanation:
          'C silently converts an int result into a float when assigning to `float avg`, so there is no compiler error—just a sneaky logic bug!',
      },
    ],
    correctSummary:
      'In C, `int / int` always drops the remainder. Cast at least one number using `(float)total / courses` to get `2.5`.',
    nextStepTip:
      'In Python, `/` automatically gives decimals (`2.5`), while `//` does integer division (`2`).',
    unlockedTip: {
      id: 'tip-middle-1',
      title: 'The Silent Percentage Bug',
      category: 'Debugging',
      summary:
        'Building an attendance or GPA calculator in C? Always write `(float)attended / total * 100`, otherwise `70 / 100` becomes `0`!',
    },
  },
  {
    id: 'middle-2',
    tier: 'middle',
    title: 'Missing & in C scanf',
    language: 'c',
    xpReward: 40,
    campusTag: 'ID Check-in',
    brief: {
      whatItMeans:
        'To read user input into a variable in C, `scanf` needs to know WHERE in memory that variable lives.',
      watchOutFor:
        'Forgetting the `&` ("address-of") symbol before an `int` or `float` variable in `scanf` causes crashes or garbage values.',
      logicGuide:
        '`printf` only needs the value inside the box; `scanf` needs the box\'s address (`&rollNo`) so it can put the typed number inside.',
      cConcept: 'scanf("%d", &rollNo);',
      pythonConcept: 'roll_no = int(input("Roll No: "))',
    },
    questionPrompt: 'Which C line safely reads an integer `credits` from the user?',
    codeSnippet: {
      language: 'c',
      code: 'int credits;\nprintf("Enter credits: ");\n// Which scanf line is correct?',
    },
    options: [
      {
        id: 'a',
        label: 'scanf("%d", credits);',
        isCorrect: false,
        explanation:
          'Without `&`, you pass the uninitialized value of `credits` instead of its memory address—usually crashing with a Segmentation Fault!',
      },
      {
        id: 'b',
        label: 'scanf("%d", &credits);',
        isCorrect: true,
        explanation:
          'Yes! `&credits` passes the memory address of `credits`, allowing `scanf` to store the user\'s input there.',
      },
      {
        id: 'c',
        label: 'scanf("&d", credits);',
        isCorrect: false,
        explanation:
          '`&d` is not a valid format specifier (it must be `%d`), and `credits` is still missing `&`!',
      },
      {
        id: 'd',
        label: 'credits = scanf("%d");',
        isCorrect: false,
        explanation:
          '`scanf` returns how many inputs succeeded (e.g., `1`), NOT the number the user typed!',
      },
    ],
    correctSummary:
      'Think of `&` as "address of". `printf` reads the value (`credits`), while `scanf` writes to the address (`&credits`).',
    nextStepTip:
      'Note: char arrays (strings like `char name[30]`) already act like addresses, so `scanf("%s", name)` does not need `&`.',
    unlockedTip: {
      id: 'tip-middle-2',
      title: 'printf vs. scanf Golden Rule',
      category: 'Coding',
      summary:
        '`printf` = no `&` (reading the box). `scanf` for int/float/char = needs `&` (delivering to the box\'s address).',
    },
  },
  {
    id: 'middle-3',
    tier: 'middle',
    title: 'List Index Off-By-One',
    language: 'python',
    xpReward: 40,
    campusTag: 'Club Roster',
    brief: {
      whatItMeans:
        'Lists and arrays start counting positions at index 0. A list of 4 items has positions 0, 1, 2, and 3.',
      watchOutFor:
        'Asking for `items[4]` on a 4-item list tries to open a 5th slot that does not exist!',
      logicGuide:
        'If a list has length `N`, the first index is `0` and the last valid index is `N - 1`.',
      cConcept: 'int ids[4] = {10, 20, 30, 40}; // valid: ids[0]..ids[3]',
      pythonConcept: 'members = ["Asha", "Dev", "Zoya", "Sam"] # valid: 0..3',
    },
    questionPrompt: 'What happens when this Python code runs?',
    codeSnippet: {
      language: 'python',
      code: 'clubs = ["Robotics", "Music", "Debate", "Coding"]\nprint(clubs[4])',
    },
    options: [
      {
        id: 'a',
        label: 'Prints "Coding"',
        isCorrect: false,
        explanation:
          '"Coding" is the 4th item, which sits at index 3 (`clubs[3]`), because counting starts at 0!',
      },
      {
        id: 'b',
        label: 'Prints None',
        isCorrect: false,
        explanation:
          'Python does not return None for out-of-bounds list indices—it stops and raises an exception so bugs do not go unnoticed.',
      },
      {
        id: 'c',
        label: 'Raises IndexError: list index out of range',
        isCorrect: true,
        explanation:
          'Correct! With 4 items, valid positive indices are 0, 1, 2, 3. Index 4 is past the end, triggering `IndexError`.',
      },
      {
        id: 'd',
        label: 'Wraps around and prints "Robotics"',
        isCorrect: false,
        explanation:
          'Python supports negative indices like `clubs[-1]` for the last item, but positive indices beyond length-1 do not wrap around.',
      },
    ],
    correctSummary:
      'In both C and Python, valid indices run from `0` to `length - 1`. In Python, `clubs[-1]` is a handy shortcut for the last element.',
    nextStepTip:
      'In C, going past the end of an array does NOT always show a helpful error—it reads garbage memory or crashes!',
    unlockedTip: {
      id: 'tip-middle-3',
      title: 'The Last Index is Always Length - 1',
      category: 'Coding',
      summary:
        'Whether iterating over C arrays or Python lists, always check `< length` (never `<= length`).',
    },
  },
  {
    id: 'middle-4',
    tier: 'middle',
    title: 'Indentation Matters in Python',
    language: 'python',
    xpReward: 40,
    campusTag: 'Library Fine',
    brief: {
      whatItMeans:
        'Python uses spaces (indentation) instead of curly braces `{ }` to know which lines belong inside an `if` or `for` block.',
      watchOutFor:
        'A line that is NOT indented after an `if` runs EVERY single time, regardless of whether the `if` was True or False!',
      logicGuide:
        'Trace which lines are shifted right under `if` vs. flush with the left margin.',
      cConcept: 'if (days > 0) { fine = days * 5; } // { } groups lines',
      pythonConcept: 'if days > 0:\n    fine = days * 5  # indentation groups lines',
    },
    questionPrompt: 'What does this code print when `late_days = 0`?',
    codeSnippet: {
      language: 'python',
      code: 'late_days = 0\nfine = 0\nif late_days > 0:\n    fine = late_days * 10\n    print("Pay fine:")\nprint(fine)',
    },
    options: [
      {
        id: 'a',
        label: 'Nothing is printed',
        isCorrect: false,
        explanation:
          'Look closely at `print(fine)` on the last line—it is NOT indented under the `if`, so it always runs!',
      },
      {
        id: 'b',
        label: 'Pay fine: followed by 0',
        isCorrect: false,
        explanation:
          '`print("Pay fine:")` IS indented inside `if late_days > 0:`, and since `0 > 0` is False, that line is skipped.',
      },
      {
        id: 'c',
        label: '0',
        isCorrect: true,
        explanation:
          'Exactly right! Both indented lines are skipped because `late_days > 0` is False, then the unindented `print(fine)` prints `0`.',
      },
      {
        id: 'd',
        label: 'IndentationError',
        isCorrect: false,
        explanation:
          'The indentation is completely valid Python syntax: 4 spaces for the `if` body, then 0 spaces to exit the `if` block.',
      },
    ],
    correctSummary:
      'Indentation controls program flow in Python. Always check how many spaces sit in front of each line.',
    nextStepTip:
      'Stick to 4 spaces everywhere (never mix tabs and spaces) so Python never throws an IndentationError.',
    unlockedTip: {
      id: 'tip-middle-4',
      title: 'Think of Indentation as Python\'s Curly Braces',
      category: 'Coding',
      summary:
        'If code inside a loop or `if` runs when it shouldn\'t, check its left alignment—it probably slipped one indent level too far left.',
    },
  },

  // ==================== HARD TIER ====================
  {
    id: 'hard-1',
    tier: 'hard',
    title: 'Loop Accumulator Reset Bug',
    language: 'both',
    xpReward: 55,
    campusTag: 'Mess Billing',
    brief: {
      whatItMeans:
        'An accumulator variable adds up values over multiple rounds (like summing 3 days of mess bills).',
      watchOutFor:
        'Resetting `total = 0` INSIDE the loop wipes out previous rounds every time the loop repeats!',
      logicGuide:
        'Initialize totals (`total = 0`) BEFORE the loop begins, update inside the loop (`total += price`), and print AFTER the loop ends.',
      cConcept: 'int total = 0; for (...) { total += bill; }',
      pythonConcept: 'total = 0\nfor bill in bills:\n    total += bill',
    },
    questionPrompt: 'What does `total` print at the end of this buggy code?',
    codeSnippet: {
      language: 'python',
      code: 'bills = [50, 80, 40]\nfor amount in bills:\n    total = 0\n    total = total + amount\nprint(total)',
    },
    options: [
      {
        id: 'a',
        label: '170',
        isCorrect: false,
        explanation:
          '170 would be right if `total = 0` were BEFORE the loop. Here, `total = 0` runs on every turn, erasing 50 and 80!',
      },
      {
        id: 'b',
        label: '40',
        isCorrect: true,
        explanation:
          'Great trace! Turn 1 sets total=50, Turn 2 resets it and sets total=80, Turn 3 resets it and sets total=40. Move `total = 0` above the `for` line to fix it.',
      },
      {
        id: 'c',
        label: '0',
        isCorrect: false,
        explanation:
          'After `total = 0`, the next line immediately runs `total = total + amount`, so on the last turn `total` becomes `0 + 40 = 40`.',
      },
      {
        id: 'd',
        label: '50',
        isCorrect: false,
        explanation:
          '50 is overwritten in the second and third loop iterations; `print(total)` runs after the loop finishes.',
      },
    ],
    correctSummary:
      'Before-Loop = setup (`total = 0`), Inside-Loop = accumulate (`total += amount`), After-Loop = report result.',
    nextStepTip:
      'Trace loops on paper with a tiny 3-item table: Iteration | Variable Value.',
    unlockedTip: {
      id: 'tip-hard-1',
      title: 'The 3-Step Loop Pattern',
      category: 'Coding',
      summary:
        'Almost every summary feature (averages, high scores, totals) follows: 1) Setup before loop, 2) Update inside loop, 3) Output after loop.',
    },
  },
  {
    id: 'hard-2',
    tier: 'hard',
    title: 'Dangling Semicolon on C Loop',
    language: 'c',
    xpReward: 55,
    campusTag: 'Ticket Counter',
    brief: {
      whatItMeans:
        'In C, putting a semicolon immediately after `for (...)` creates an empty loop body that does nothing 5 times, then runs `{ ... }` only once!',
      watchOutFor:
        'Because `{ ... }` is still valid C syntax, the compiler will NOT warn you—it just prints a weird result.',
      logicGuide:
        'Trace what `i` equals AFTER the empty `for` loop finishes, then run the `{ ... }` block once.',
      cConcept: 'for (int i = 0; i < 3; i++) { ... } // NO semicolon after )',
      pythonConcept: 'for i in range(3): # colon starts the block',
    },
    questionPrompt: 'Look closely at line 3. What does this C program print?',
    codeSnippet: {
      language: 'c',
      code: 'int count = 0;\nint i;\nfor (i = 1; i <= 4; i++);\n{\n    count = count + i;\n}\nprintf("%d", count);',
    },
    options: [
      {
        id: 'a',
        label: '10',
        isCorrect: false,
        explanation:
          '1 + 2 + 3 + 4 = 10 would happen if there were NO semicolon after `for (i = 1; i <= 4; i++)`. That semicolon ends the loop early!',
      },
      {
        id: 'b',
        label: '4',
        isCorrect: false,
        explanation:
          'The loop keeps incrementing `i` until `i <= 4` becomes FALSE—which happens when `i` becomes `5`, not `4`!',
      },
      {
        id: 'c',
        label: '5',
        isCorrect: true,
        explanation:
          'Sharp eyes! The `;` makes the `for` loop spin with an empty body until `i` reaches `5`. Then `{ count = count + i; }` runs ONCE, setting `count = 0 + 5 = 5`.',
      },
      {
        id: 'd',
        label: 'Syntax error on line 3',
        isCorrect: false,
        explanation:
          'An empty statement (`;`) is legal in C, which is why this bug tricks even experienced students.',
      },
    ],
    correctSummary:
      'Never put a semicolon right after `if (...)`, `for (...)`, or `while (...)` in C.',
    nextStepTip:
      'If a C loop seems to run only once, check the end of the `for (...)` or `while (...)` line for an accidental `;`.',
    unlockedTip: {
      id: 'tip-hard-2',
      title: 'No Semicolons After if/for/while Headers',
      category: 'Debugging',
      summary:
        'In C, `;` after `for(...)` or `if(...)` silently breaks your logic without a compiler error.',
    },
  },
  {
    id: 'hard-3',
    tier: 'hard',
    title: 'Function Return vs. Print',
    language: 'python',
    xpReward: 55,
    campusTag: 'Discount Coupon',
    brief: {
      whatItMeans:
        '`print()` displays text for humans on screen, while `return` hands a value back to the rest of your program so you can store or reuse it.',
      watchOutFor:
        'A function without `return` automatically hands back `None` in Python (or `void` in C, which cannot be used in math!).',
      logicGuide:
        'Check whether the function uses `return` or only `print()`. Then check what `final_price` receives.',
      cConcept: 'int applyDiscount(int p) { return p - 20; }',
      pythonConcept: 'def apply_discount(p): return p - 20',
    },
    questionPrompt: 'What happens when line 5 runs?',
    codeSnippet: {
      language: 'python',
      code: 'def apply_discount(price):\n    print(price - 20)\n\ndiscounted = apply_discount(100)\nprint(discounted + 5)',
    },
    options: [
      {
        id: 'a',
        label: 'Prints 80 and then 85',
        isCorrect: false,
        explanation:
          'It prints `80`, yes—but because the function used `print` instead of `return`, `discounted` becomes `None`, not `80`!',
      },
      {
        id: 'b',
        label: 'Prints 80, then crashes with TypeError on None + 5',
        isCorrect: true,
        explanation:
          'Spot on! `apply_discount` prints `80` and implicitly returns `None`. Next, `None + 5` raises a `TypeError`. Replace `print` inside the function with `return price - 20`.',
      },
      {
        id: 'c',
        label: 'Prints 85 only',
        isCorrect: false,
        explanation:
          '`print(price - 20)` runs inside the function first, and `discounted` cannot hold `80` without `return`.',
      },
      {
        id: 'd',
        label: 'Prints None',
        isCorrect: false,
        explanation:
          'It crashes at `discounted + 5` before it can print `discounted`.',
      },
    ],
    correctSummary:
      'Use `return` inside helper functions so the caller can keep calculating with the answer!',
    nextStepTip:
      'Rule of thumb for mini-projects: calculate and `return` inside functions, `print` in your main flow.',
    unlockedTip: {
      id: 'tip-hard-3',
      title: 'Return for Data, Print for Humans',
      category: 'Hackathon',
      summary:
        'Keep your hackathon code modular: functions take inputs and `return` results; UI/CLI code formats and prints them.',
    },
  },
  {
    id: 'hard-4',
    tier: 'hard',
    title: 'Infinite While Loop',
    language: 'both',
    xpReward: 55,
    campusTag: 'Queue Kiosk',
    brief: {
      whatItMeans:
        'A `while` loop keeps repeating as long as its condition stays True. Something inside the loop MUST move it toward False.',
      watchOutFor:
        'Checking a condition like `tokens > 0` while accidentally adding `+ 1` (or forgetting to subtract) traps the program forever.',
      logicGuide:
        'Look at the starting value, the `while` test, and how the variable changes inside the loop.',
      cConcept: 'while (tokens > 0) { tokens--; }',
      pythonConcept: 'while tokens > 0:\n    tokens -= 1',
    },
    questionPrompt: 'Which fix stops this `while` loop from running forever and serves all 3 tokens?',
    codeSnippet: {
      language: 'python',
      code: 'tokens = 3\nwhile tokens > 0:\n    print("Serving token", tokens)\n    # Missing update line!',
    },
    options: [
      {
        id: 'a',
        label: 'Add `tokens = tokens + 1` inside the loop',
        isCorrect: false,
        explanation:
          'Adding 1 makes tokens go 3, 4, 5, 6... which is ALWAYS > 0, making the infinite loop even worse!',
      },
      {
        id: 'b',
        label: 'Add `tokens = tokens - 1` inside the loop',
        isCorrect: true,
        explanation:
          'Correct! `tokens` goes 3 -> 2 -> 1 -> 0. When it hits 0, `0 > 0` becomes False and the loop cleanly ends.',
      },
      {
        id: 'c',
        label: 'Change `while tokens > 0:` to `if tokens > 0:`',
        isCorrect: false,
        explanation:
          'An `if` runs only ONCE (serving token 3) and skips tokens 2 and 1.',
      },
      {
        id: 'd',
        label: 'Add `tokens = 0` before the loop',
        isCorrect: false,
        explanation:
          'Setting `tokens = 0` before the loop makes `0 > 0` False immediately, so zero tokens are served!',
      },
    ],
    correctSummary:
      'Every `while` loop needs three parts: 1) Start value, 2) Stop check, 3) Step moving toward the stop check.',
    nextStepTip:
      'If your terminal freezes when running code, press Ctrl+C to stop an accidental infinite loop.',
    unlockedTip: {
      id: 'tip-hard-4',
      title: 'How to Escape a Frozen Terminal',
      category: 'Debugging',
      summary:
        'If your C or Python program hangs with no output or endless lines, press Ctrl+C to kill it, then check your `while` loop update line.',
    },
  },

  // ==================== EXPERT TIER ====================
  {
    id: 'expert-1',
    tier: 'expert',
    title: 'C String Buffer & Null Terminator',
    language: 'c',
    xpReward: 75,
    campusTag: 'Badge Printer',
    brief: {
      whatItMeans:
        'In C, text strings are character arrays that MUST end with a hidden `\\0` (null terminator) byte so `printf("%s")` knows where the word stops.',
      watchOutFor:
        'A 4-letter word like `"CLUB"` actually needs an array of size **5** (4 letters + 1 for `\\0`)!',
      logicGuide:
        'Count characters + 1 extra slot for `\\0` whenever sizing a C `char` array.',
      cConcept: 'char tag[5] = "CLUB"; // C, L, U, B, \\0',
      pythonConcept: 'tag = "CLUB" # Python manages string memory automatically',
    },
    questionPrompt: 'Which C declaration safely holds the 4-letter campus code `"IEEE"` as a valid C string?',
    codeSnippet: {
      language: 'c',
      code: '// Pick the safe C string declaration for "IEEE"',
    },
    options: [
      {
        id: 'a',
        label: 'char code[4] = "IEEE";',
        isCorrect: false,
        explanation:
          'Size 4 fits I, E, E, E—leaving NO room for the `\\0` terminator! Printing `%s` can read stray memory past the array.',
      },
      {
        id: 'b',
        label: 'char code[5] = "IEEE";',
        isCorrect: true,
        explanation:
          'Correct! 4 characters + 1 null terminator (`\\0`) = 5 bytes minimum (`char code[] = "IEEE";` also works automatically).',
      },
      {
        id: 'c',
        label: 'string code = "IEEE";',
        isCorrect: false,
        explanation:
          'Standard C has no built-in `string` keyword (that is C++/Java/C#). C uses `char` arrays.',
      },
      {
        id: 'd',
        label: 'char code = "IEEE";',
        isCorrect: false,
        explanation:
          'A single `char` holds only ONE character (like `\'I\'`), not a whole word.',
      },
    ],
    correctSummary:
      'C strings always need `length + 1` bytes for the invisible `\\0` ending marker.',
    nextStepTip:
      'Writing `char code[] = "IEEE";` lets the C compiler count the +1 byte for you automatically.',
    unlockedTip: {
      id: 'tip-expert-1',
      title: 'Why Python Saves Hours on Text',
      category: 'Hackathon',
      summary:
        'If your hackathon project handles lots of text, names, or JSON, Python avoids manual C `char[]` sizing and buffer bugs.',
    },
  },
  {
    id: 'expert-2',
    tier: 'expert',
    title: 'Mutable List Aliasing Trap',
    language: 'python',
    xpReward: 75,
    campusTag: 'Team Registration',
    brief: {
      whatItMeans:
        'In Python, writing `backup = team` does NOT copy a list—both names point to the exact same list in memory!',
      watchOutFor:
        'Editing `backup` silently edits `team` too, unless you explicitly copy it (`team.copy()` or `team[:]`).',
      logicGuide:
        'Trace whether `=` copies values (like ints) or shares a reference (like lists).',
      cConcept: 'Two pointers pointing to the same array edit the same memory.',
      pythonConcept: 'backup = team.copy() creates an independent list.',
    },
    questionPrompt: 'What does `print(team_a)` display at the end?',
    codeSnippet: {
      language: 'python',
      code: 'team_a = ["Maya", "Rohan"]\nteam_b = team_a\nteam_b.append("Kabir")\nprint(team_a)',
    },
    options: [
      {
        id: 'a',
        label: '["Maya", "Rohan"]',
        isCorrect: false,
        explanation:
          '`team_b = team_a` did not create a separate copy. Both names point to the same list object, so appending to `team_b` changes `team_a` too!',
      },
      {
        id: 'b',
        label: '["Maya", "Rohan", "Kabir"]',
        isCorrect: true,
        explanation:
          'Spot on! Because `team_a` and `team_b` share the same list reference, `team_a` now includes `"Kabir"`. Use `team_b = team_a.copy()` if you want them separate.',
      },
      {
        id: 'c',
        label: '["Kabir"]',
        isCorrect: false,
        explanation:
          '`.append()` adds to the end of the existing list; it does not replace existing members.',
      },
      {
        id: 'd',
        label: 'Error: cannot modify shared list',
        isCorrect: false,
        explanation:
          'Python allows multiple variables to reference and mutate the same list—which is why `.copy()` is so important when making backups.',
      },
    ],
    correctSummary:
      'Use `.copy()` whenever you want a second independent Python list.',
    nextStepTip:
      'Notice how similar this is to C pointers: two variables sharing one memory address affect the same data.',
    unlockedTip: {
      id: 'tip-expert-2',
      title: 'Copy Before Modifying Lists',
      category: 'Coding',
      summary:
        'When filtering or sorting user data while keeping the original order intact, use `items.copy()` or `sorted(items)`.',
    },
  },
  {
    id: 'expert-3',
    tier: 'expert',
    title: 'Out-of-Bounds in C Loop',
    language: 'c',
    xpReward: 75,
    campusTag: 'Marks Ledger',
    brief: {
      whatItMeans:
        'A C array of size 3 has indices 0, 1, 2. Using `i <= 3` reads `marks[3]`, which sits outside the array in unknown memory!',
      watchOutFor:
        'In C, reading `marks[3]` often compiles cleanly and prints random garbage numbers instead of crashing nicely.',
      logicGuide:
        'Always verify the loop upper bound (`i < size` vs `i <= size`) against the declared array size.',
      cConcept: 'for (int i = 0; i < 3; i++) // never i <= 3 for size 3',
      pythonConcept: 'Python immediately throws IndexError if you go past the end.',
    },
    questionPrompt: 'Which fix makes this C loop safely sum all 3 quiz scores?',
    codeSnippet: {
      language: 'c',
      code: 'int marks[3] = {18, 20, 17};\nint sum = 0;\nfor (int i = 0; i <= 3; i++) {\n    sum += marks[i];\n}',
    },
    options: [
      {
        id: 'a',
        label: 'Change `i <= 3` to `i < 3`',
        isCorrect: true,
        explanation:
          'Correct! With `i < 3`, `i` takes values 0, 1, 2—matching `marks[0]`, `marks[1]`, `marks[2]` without touching garbage memory at `marks[3]`.',
      },
      {
        id: 'b',
        label: 'Change `int i = 0` to `int i = 1`',
        isCorrect: false,
        explanation:
          'Starting at 1 skips `marks[0]` (score 18) AND still reads invalid `marks[3]`!',
      },
      {
        id: 'c',
        label: 'Change `marks[3]` to `marks[2]`',
        isCorrect: false,
        explanation:
          'Shrinking the array to size 2 won\'t even hold the 3 scores `{18, 20, 17}`.',
      },
      {
        id: 'd',
        label: 'Nothing is wrong; C arrays are 1-indexed',
        isCorrect: false,
        explanation:
          'C arrays are always 0-indexed (`0` to `size - 1`). Reading `marks[3]` is undefined behavior!',
      },
    ],
    correctSummary:
      'In C, `for (int i = 0; i < N; i++)` is the safest idiomatic pattern for an array of length `N`.',
    nextStepTip:
      'If a C sum prints a wild number like `-842150451` or `32767`, suspect an uninitialized variable or out-of-bounds array read.',
    unlockedTip: {
      id: 'tip-expert-3',
      title: 'Spotting Garbage Numbers in C',
      category: 'Debugging',
      summary:
        'Seeing random huge numbers like `32766` in C? Check two things: 1) Did you initialize `sum = 0`? 2) Did a loop use `<=` instead of `<`?',
    },
  },
  {
    id: 'expert-4',
    tier: 'expert',
    title: 'Validating Empty & Edge Input',
    language: 'both',
    xpReward: 75,
    campusTag: 'Hackathon Demo',
    brief: {
      whatItMeans:
        'During a hackathon demo, judges test what happens when someone enters `0` people, negative numbers, or blank text.',
      watchOutFor:
        'Dividing by `people_count` without checking `people_count <= 0` crashes your entire demo with ZeroDivisionError!',
      logicGuide:
        'Add a guard check ("early return") at the top of your calculation before dividing.',
      cConcept: 'if (people <= 0) { printf("Enter at least 1 person\\n"); return 1; }',
      pythonConcept: 'if people <= 0: return "Enter at least 1 person"',
    },
    questionPrompt:
      'You built a Campus Trip Splitter (`total_cost / people`). Which check should run FIRST before dividing?',
    codeSnippet: {
      language: 'python',
      code: 'def split_cost(total_cost, people):\n    # GUARD CHECK GOES HERE\n    return round(total_cost / people, 2)',
    },
    options: [
      {
        id: 'a',
        label: 'if total_cost == 0: return 0',
        isCorrect: false,
        explanation:
          'Dividing `0 / 4` already works fine (`0.0`). The real crash happens when `people` is `0` or negative!',
      },
      {
        id: 'b',
        label: 'if people <= 0: return "Error: Need at least 1 person"',
        isCorrect: true,
        explanation:
          'Pro move! Checking `people <= 0` prevents division-by-zero crashes AND blocks nonsensical negative-person splits.',
      },
      {
        id: 'c',
        label: 'Put the check AFTER `total_cost / people`',
        isCorrect: false,
        explanation:
          'Python crashes immediately on `total_cost / 0` before ever reaching any line below it.',
      },
      {
        id: 'd',
        label: 'No check needed if you use float()',
        isCorrect: false,
        explanation:
          'Dividing by `0.0` still raises `ZeroDivisionError` in Python (or produces `inf` / `NaN` in C)!',
      },
    ],
    correctSummary:
      'Guard clauses at the top of functions keep your app calm and crash-free when users enter unexpected inputs.',
    nextStepTip:
      'Before any hackathon submission, test: 0, negative numbers, and empty inputs.',
    unlockedTip: {
      id: 'tip-expert-4',
      title: 'Guard Clauses Win Judge Confidence',
      category: 'Hackathon',
      summary:
        'Judges often type `0` or empty text into your app. Adding 2 lines of input validation prevents embarrassing live-demo crashes.',
    },
  },
];
