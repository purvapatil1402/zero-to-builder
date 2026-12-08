import { StarterConcept } from '../types';

export const STARTER_CONCEPTS: StarterConcept[] = [
  {
    id: 'variables',
    title: '1. Variables & Types',
    dayZeroAnalogy: 'Labeled storage boxes on a hostel shelf.',
    plainSummary:
      'A variable stores one piece of information under a clear name. C asks you to label the box type upfront (int, float, char); Python figures out the type automatically.',
    cCode: `#include <stdio.h>

int main() {
    int credits = 4;          // whole number
    float gpa = 8.75;         // decimal number
    char grade = 'A';         // single character
    printf("Credits: %d, GPA: %.2f\\n", credits, gpa);
    return 0;
}`,
    pythonCode: `# No imports or main() needed!
credits = 4          # whole number (int)
gpa = 8.75           # decimal number (float)
grade = "A"          # text (str)
print(f"Credits: {credits}, GPA: {gpa:.2f}")`,
    cLineNotes: [
      'int, float, and char tell C how much memory to reserve.',
      'printf needs format codes: %d for int, %.2f for 2-decimal float.',
      'Every statement ends with a semicolon (;).',
    ],
    pythonLineNotes: [
      'No type keyword needed—just write name = value.',
      'f"..." (f-strings) let you drop variables straight inside { }.',
      'No semicolons needed at the end of lines.',
    ],
    keyDifference:
      'C is statically typed (pick int/float first and stick to it). Python is dynamically typed (assign values directly).',
    beginnerTrap:
      'Putting quotes around numbers ("4") makes them text, not math numbers, in both languages.',
  },
  {
    id: 'input-output',
    title: '2. Input & Output',
    dayZeroAnalogy: 'A canteen kiosk asking your order and printing a receipt.',
    plainSummary:
      'Programs talk to users by printing prompts and reading typed answers back into variables.',
    cCode: `#include <stdio.h>

int main() {
    int cups;
    printf("How many coffees? ");
    scanf("%d", &cups); // & gives the variable's address
    printf("Total: Rs %d\\n", cups * 20);
    return 0;
}`,
    pythonCode: `# input() always returns text, so wrap with int() for math
cups = int(input("How many coffees? "))
print("Total: Rs", cups * 20)`,
    cLineNotes: [
      'printf prints the question; scanf waits for the user to press Enter.',
      'Notice &cups in scanf—forgetting & is the #1 beginner C crash.',
    ],
    pythonLineNotes: [
      'input("...") shows the question AND reads the answer in one line.',
      'Wrap input() in int(...) or float(...) before multiplying or adding.',
    ],
    keyDifference:
      'C separates prompt (printf) and read (scanf + &). Python combines both in input(), which returns text by default.',
    beginnerTrap:
      'In Python, `cups * 20` on un-converted `input()` repeats text 20 times ("2222...") instead of multiplying!',
  },
  {
    id: 'conditionals',
    title: '3. Decisions (if / else)',
    dayZeroAnalogy: 'Campus gate security checking if you have your ID card.',
    plainSummary:
      'Conditionals let your program choose different paths depending on whether a test is True or False.',
    cCode: `int attendance = 72;

if (attendance >= 75) {
    printf("Allowed in exam hall\\n");
} else if (attendance >= 65) {
    printf("Submit medical form\\n");
} else {
    printf("Detained\\n");
}`,
    pythonCode: `attendance = 72

if attendance >= 75:
    print("Allowed in exam hall")
elif attendance >= 65:
    print("Submit medical form")
else:
    print("Detained")`,
    cLineNotes: [
      'Condition goes inside parentheses ( ... ).',
      'Curly braces { } mark what belongs inside each branch.',
      'Second check uses `else if`.',
    ],
    pythonLineNotes: [
      'Condition ends with a colon (:).',
      '4-space indentation replaces { } braces.',
      'Second check is shortened to `elif`.',
    ],
    keyDifference:
      'C uses `(condition) { ... }` and `else if`; Python uses `condition:` with indentation and `elif`.',
    beginnerTrap:
      'Using single `=` (assignment) instead of `==` (comparison) when checking equality.',
  },
  {
    id: 'loops',
    title: '4. Repeating Work (Loops)',
    dayZeroAnalogy: 'Stamping 30 library passes one by one without writing 30 lines.',
    plainSummary:
      'Loops repeat an action automatically. Use `for` when you know how many times, and `while` when you wait for a condition to change.',
    cCode: `// Print days 1 to 5
for (int day = 1; day <= 5; day++) {
    printf("Study Day %d\\n", day);
}`,
    pythonCode: `# range(1, 6) counts 1, 2, 3, 4, 5 (stops before 6)
for day in range(1, 6):
    print("Study Day", day)`,
    cLineNotes: [
      'for has 3 parts: start (day = 1), keep-going test (day <= 5), step (day++).',
      'day++ is shorthand for day = day + 1.',
    ],
    pythonLineNotes: [
      'range(start, stop) includes start and stops right before stop.',
      'No manual counter increment needed.',
    ],
    keyDifference:
      'C makes you write start, stop-check, and increment explicitly; Python\'s `range()` handles the counter for you.',
    beginnerTrap:
      'Writing `range(1, 5)` expecting 5 to be printed—it stops at 4!',
  },
  {
    id: 'lists-arrays',
    title: '5. Arrays & Lists',
    dayZeroAnalogy: 'A numbered locker row where locker #1 is labeled 0.',
    plainSummary:
      'Instead of making `score1, score2, score3`, store a whole collection under one name and pick items by index starting at 0.',
    cCode: `int marks[3] = {18, 20, 15};

printf("First: %d\\n", marks[0]);
marks[2] = 19; // update third score`,
    pythonCode: `marks = [18, 20, 15]

print("First:", marks[0])
marks.append(22) # Python lists can grow!`,
    cLineNotes: [
      'Fixed size [3] chosen upfront—cannot easily grow later.',
      'All items must share the same type (all int).',
    ],
    pythonLineNotes: [
      'Lists grow/shrink anytime with .append() or .pop().',
      'marks[-1] grabs the last item easily.',
    ],
    keyDifference:
      'C arrays have a fixed size and one data type. Python lists are flexible and can grow dynamically.',
    beginnerTrap:
      'Accessing `marks[3]` on a 3-item collection—valid indices are 0, 1, and 2.',
  },
  {
    id: 'functions',
    title: '6. Functions (Mini-Recipes)',
    dayZeroAnalogy: 'A reusable calculator button you press with different numbers.',
    plainSummary:
      'Functions bundle a repeatable task so you write it once and call it anywhere with inputs (parameters) and an output (`return`).',
    cCode: `int splitBill(int total, int friends) {
    return total / friends;
}

int main() {
    int each = splitBill(600, 3);
    printf("Each pays: %d\\n", each);
    return 0;
}`,
    pythonCode: `def split_bill(total, friends):
    return total / friends

each = split_bill(600, 3)
print("Each pays:", each)`,
    cLineNotes: [
      'Declare the return type (`int`) and each parameter\'s type (`int total`).',
      'Must be defined (or declared) above `main()` where it is called.',
    ],
    pythonLineNotes: [
      '`def` starts a function—no parameter or return type labels required.',
      '`return` hands the result back so `each` can store it.',
    ],
    keyDifference:
      'C requires explicit return and parameter types; Python uses `def name(args):` and infers types.',
    beginnerTrap:
      'Using `print()` inside a function when you meant `return`—causing the caller to receive nothing (`None`).',
  },
];
