import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const stringValue = await resolveValue("It's the same string!");
    const numberValue = await resolveValue(50);
    expect(stringValue).toBe("It's the same string!");
    expect(numberValue).toBe(50);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    try {
      throwError('The error!!!');
    } catch (error) {
      expect((error as Error).message).toBe('The error!!!');
    }
  });

  test('should throw error with default message if message is not provided', () => {
    try {
      throwError();
    } catch (error) {
      expect((error as Error).message).toBe('Oops!');
    }
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    try {
      throwCustomError();
    } catch (error) {
      expect((error as MyAwesomeError).message).toBe(
        'This is my awesome custom error!',
      );
    }
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError()).rejects.toBeInstanceOf(MyAwesomeError);
  });
});
