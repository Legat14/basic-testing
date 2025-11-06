import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 4, b: 10, action: Action.Add })).toBe(14);
    expect(simpleCalculator({ a: 7, b: 3, action: '+' })).toBe(10);
    expect(simpleCalculator({ a: -5, b: 5, action: Action.Add })).toBe(0);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 11, b: 3, action: Action.Subtract })).toBe(8);
    expect(simpleCalculator({ a: 5, b: 6, action: '-' })).toBe(-1);
    expect(simpleCalculator({ a: 100, b: -80, action: Action.Subtract })).toBe(
      180,
    );
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 15, action: Action.Multiply })).toBe(30);
    expect(simpleCalculator({ a: 4, b: 3, action: '*' })).toBe(12);
    expect(simpleCalculator({ a: -6, b: 3, action: Action.Multiply })).toBe(
      -18,
    );
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 30, b: 3, action: Action.Divide })).toBe(10);
    expect(simpleCalculator({ a: 3000, b: 1, action: '/' })).toBe(3000);
    expect(simpleCalculator({ a: -20, b: -4, action: Action.Divide })).toBe(5);
  });

  test('should exponentiate two numbers', () => {
    expect(simpleCalculator({ a: 3, b: 3, action: Action.Exponentiate })).toBe(
      27,
    );
    expect(simpleCalculator({ a: 5, b: 4, action: '^' })).toBe(625);
    expect(
      simpleCalculator({ a: 50000000000, b: 0, action: Action.Exponentiate }),
    ).toBe(1);
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 2, b: 4, action: '++' })).toBeNull();
    expect(simpleCalculator({ a: 5, b: 6, action: 'add' })).toBeNull();
    expect(simpleCalculator({ a: -5, b: 7, action: 1000 })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(simpleCalculator({ a: '5', b: 2, action: Action.Add })).toBeNull();
    expect(simpleCalculator({ a: 5, b: null, action: '-' })).toBeNull();
    expect(
      simpleCalculator({ a: true, b: 0, action: Action.Exponentiate }),
    ).toBeNull();
  });
});
