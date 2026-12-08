import { MiniProjectTemplate } from '../types';

export const PROJECT_TEMPLATES: MiniProjectTemplate[] = [
  {
    id: 'cafeteria-splitter',
    title: 'Hostel & Cafeteria Bill Splitter',
    campusProblem:
      'Friends share snacks or late-night food orders and always argue over tax, tip, and per-person share.',
    difficulty: 'Beginner',
    targetLanguage: 'python',
    inputs: [
      {
        id: 'in-1',
        name: 'total_bill',
        label: 'Total Food Bill (Rs)',
        type: 'decimal',
        exampleValue: '480',
      },
      {
        id: 'in-2',
        name: 'friends_count',
        label: 'Number of Friends',
        type: 'number',
        exampleValue: '4',
      },
      {
        id: 'in-3',
        name: 'extra_tip',
        label: 'Delivery / Tip (Rs)',
        type: 'decimal',
        exampleValue: '40',
      },
    ],
    logicSteps: [
      'Validate that friends_count is at least 1 (prevent division by zero).',
      'Compute grand_total = total_bill + extra_tip.',
      'Divide grand_total by friends_count to get per_person_share.',
      'Round per_person_share to 2 decimal places and display a clear breakdown.',
    ],
    outputDescription:
      'Prints the grand total and exact amount each friend owes (e.g., Rs 130.00 each).',
    testCases: [
      {
        id: 'tc-1',
        description: 'Normal 4-friend split',
        sampleInput: 'total_bill=480, friends_count=4, extra_tip=40',
        expectedOutput: 'Grand Total: 520.00 | Each pays: 130.00',
      },
      {
        id: 'tc-2',
        description: 'Edge case: 0 friends',
        sampleInput: 'total_bill=200, friends_count=0, extra_tip=0',
        expectedOutput: 'Friendly error: Enter at least 1 friend.',
      },
    ],
  },
  {
    id: 'attendance-guard',
    title: '75% Attendance Safety Calculator',
    campusProblem:
      'First-year students don\'t know if they can skip a lecture or how many straight classes they must attend to stay above 75%.',
    difficulty: 'Beginner',
    targetLanguage: 'c',
    inputs: [
      {
        id: 'in-1',
        name: 'attended',
        label: 'Classes Attended So Far',
        type: 'number',
        exampleValue: '21',
      },
      {
        id: 'in-2',
        name: 'total_held',
        label: 'Total Classes Held',
        type: 'number',
        exampleValue: '30',
      },
    ],
    logicSteps: [
      'Check that total_held > 0 and attended <= total_held.',
      'Calculate current_pct = (attended * 100.0) / total_held.',
      'If current_pct >= 75.0, report "Safe for Exam".',
      'Otherwise, calculate classes needed to reach 75% and display warning.',
    ],
    outputDescription:
      'Shows current attendance percentage and either "Safe" status or classes needed to recover.',
    testCases: [
      {
        id: 'tc-1',
        description: 'Below 75% threshold (21/30 = 70%)',
        sampleInput: 'attended=21, total_held=30',
        expectedOutput: '70.0% — Shortage! Attend next 6 classes to reach 75%.',
      },
      {
        id: 'tc-2',
        description: 'Exact boundary (30/40 = 75%)',
        sampleInput: 'attended=30, total_held=40',
        expectedOutput: '75.0% — Eligible for Exam.',
      },
    ],
  },
  {
    id: 'event-rsvp-checker',
    title: 'Campus Club Event Seat & Waitlist Checker',
    campusProblem:
      'Student clubs overbook seminar rooms because registration forms don\'t track remaining capacity automatically.',
    difficulty: 'Day-1 Ready',
    targetLanguage: 'python',
    inputs: [
      {
        id: 'in-1',
        name: 'room_capacity',
        label: 'Hall Seat Capacity',
        type: 'number',
        exampleValue: '60',
      },
      {
        id: 'in-2',
        name: 'registered_count',
        label: 'Current Registrations',
        type: 'number',
        exampleValue: '54',
      },
      {
        id: 'in-3',
        name: 'group_size',
        label: 'New Student Group Size',
        type: 'number',
        exampleValue: '4',
      },
    ],
    logicSteps: [
      'Ensure capacity and group_size are positive numbers.',
      'Compute seats_left = room_capacity - registered_count.',
      'If group_size <= seats_left, confirm booking and update seats_left.',
      'Otherwise, place the group on the waitlist and show how many seats are short.',
    ],
    outputDescription:
      'Outputs Confirmed vs. Waitlisted status along with exact remaining seats.',
    testCases: [
      {
        id: 'tc-1',
        description: 'Seats available for group',
        sampleInput: 'room_capacity=60, registered_count=54, group_size=4',
        expectedOutput: 'Confirmed! 2 seats remaining.',
      },
      {
        id: 'tc-2',
        description: 'Hall nearly full -> waitlist',
        sampleInput: 'room_capacity=60, registered_count=58, group_size=4',
        expectedOutput: 'Waitlisted: Only 2 seats left (short by 2).',
      },
    ],
  },
];
