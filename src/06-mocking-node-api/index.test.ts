import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

const timeout = 100;

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const callback = jest.fn();
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');

    doStuffByTimeout(callback, timeout);

    expect(setTimeoutSpy).toHaveBeenCalledWith(callback, timeout);

    setTimeoutSpy.mockRestore();
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();
    doStuffByTimeout(callback, timeout);

    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const callback = jest.fn();
    const setIntervalSpy = jest.spyOn(global, 'setInterval');

    doStuffByInterval(callback, timeout);

    expect(setIntervalSpy).toHaveBeenCalledWith(callback, timeout);

    setIntervalSpy.mockRestore();
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();

    doStuffByInterval(callback, timeout);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(2);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(3);
  });
});

jest.mock('fs');
jest.mock('fs/promises');
jest.mock('path');

describe('readFileAsynchronously', () => {
  const mockedExistsSync = jest.mocked(existsSync);
  const mockedReadFile = jest.mocked(readFile);
  const mockedJoin = jest.mocked(join);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should call join with pathToFile', async () => {
    mockedExistsSync.mockReturnValue(false);
    mockedJoin.mockReturnValue('/full/path/to/someFile.sts');

    await readFileAsynchronously('someFile.sts');

    expect(mockedJoin).toHaveBeenCalledWith(__dirname, 'someFile.sts');
  });

  test('should return null if file does not exist', async () => {
    mockedExistsSync.mockReturnValue(false);

    const result = await readFileAsynchronously('someNonExistingFile.sts');

    expect(result).toBeNull();
    expect(mockedReadFile).not.toHaveBeenCalled();
  });

  test('should return file content if file exists', async () => {
    const buffer = Buffer.from('Some text content');
    const path = '/full/path/to/existingFile.sts';
    mockedExistsSync.mockReturnValue(true);
    mockedJoin.mockReturnValue(path);
    mockedReadFile.mockResolvedValue(buffer);

    const result = await readFileAsynchronously('existingFile.sts');

    expect(result).toBe('Some text content');
    expect(mockedReadFile).toHaveBeenCalledWith(path);
  });
});
