import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 11, b: 3, action: Action.Subtract, expected: 8 },
  { a: 5, b: 6, action: '-', expected: -1 },
  { a: 100, b: -80, action: Action.Subtract, expected: 180 },
  { a: 2, b: 15, action: Action.Multiply, expected: 30 },
  { a: 4, b: 3, action: '*', expected: 12 },
  { a: -6, b: 3, action: Action.Multiply, expected: -18 },
  { a: 30, b: 3, action: Action.Divide, expected: 10 },
  { a: 3000, b: 1, action: '/', expected: 3000 },
  { a: -20, b: -4, action: Action.Divide, expected: 5 },
  { a: 3, b: 3, action: Action.Exponentiate, expected: 27 },
  { a: 5, b: 4, action: '^', expected: 625 },
  { a: 50000000000, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 2, b: 4, action: '++', expected: null },
  { a: 5, b: 6, action: 'add', expected: null },
  { a: -5, b: 7, action: 1000, expected: null },
  { a: '5', b: 2, action: Action.Add, expected: null },
  { a: 5, b: null, action: '-', expected: null },
  { a: true, b: 0, action: Action.Exponentiate, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'a action b === expected',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
