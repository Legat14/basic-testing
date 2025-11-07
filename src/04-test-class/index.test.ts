import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

import lodash from 'lodash';

afterEach(() => {
  jest.restoreAllMocks();
});

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(10000);

    expect(account.getBalance()).toBe(10000);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(10000);
    try {
      account.withdraw(10001);
    } catch (error) {
      expect(error).toBeInstanceOf(InsufficientFundsError);
    }
  });

  test('should throw error when transferring more than balance', () => {
    const account = getBankAccount(10000);
    const otherAccount = getBankAccount(0);
    try {
      account.transfer(10001, otherAccount);
    } catch (error) {
      expect(error).toBeInstanceOf(InsufficientFundsError);
    }
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(10000);
    try {
      account.transfer(10001, account);
    } catch (error) {
      expect(error).toBeInstanceOf(TransferFailedError);
    }
  });

  test('should deposit money', () => {
    const account = getBankAccount(10000);
    account.deposit(394);
    expect(account.getBalance()).toBe(10394);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(10000);
    account.withdraw(394);
    expect(account.getBalance()).toBe(9606);
  });

  test('should transfer money', () => {
    const account = getBankAccount(10000);
    const otherAccount = getBankAccount(0);
    account.transfer(9999, otherAccount);
    expect(account.getBalance()).toBe(1);
    expect(otherAccount.getBalance()).toBe(9999);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const account = getBankAccount(10000);
    const randomSpy = jest
      .spyOn(lodash, 'random')
      .mockImplementationOnce(() => 50) // for balance
      .mockImplementationOnce(() => 1); // for requestFailed
    const balance = await account.fetchBalance();
    expect(typeof balance).toBe('number');
    randomSpy.mockRestore();
  });

  test('synchronizeBalance should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(10000);
    const notRandomNumber = 50;
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(notRandomNumber);
    await account.synchronizeBalance();
    expect(account.getBalance()).toBe(notRandomNumber);
  });

  test('synchronizeBalance should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(10000);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);
    try {
      await account.synchronizeBalance();
    } catch (error) {
      expect(error).toBeInstanceOf(SynchronizationFailedError);
    }
  });
});
