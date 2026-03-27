import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { clearRun, loadProfile, saveProfile } from '@/lib/storage';
import type { PlayerProfile } from '@/lib/types';

function createMockStorage(options?: { throwOnSet?: boolean }) {
  const values = new Map<string, string>();

  return {
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      if (options?.throwOnSet) {
        throw new Error('storage blocked');
      }

      values.set(key, value);
    },
    removeItem(key: string) {
      values.delete(key);
    }
  };
}

const profile: PlayerProfile = {
  id: 'profile-test',
  createdAt: '2026-03-27T00:00:00.000Z',
  name: 'Learner',
  coreValues: {
    wellBeing: 25,
    relationships: 25,
    finance: 25,
    fulfillment: 25
  },
  lifeGoals: ['work_life_balance'],
  career: {
    clinicHours: 'full-time',
    erCoverage: 'none',
    hospitalCoverage: 'none',
    obstetrics: 'none'
  },
  personal: {
    relationshipStatus: 'single',
    childrenCount: 0,
    hasDependents: false
  }
};

describe('storage helpers', () => {
  const originalWindow = globalThis.window;

  beforeEach(() => {
    const localStorage = createMockStorage();
    const sessionStorage = createMockStorage();

    globalThis.window = {
      localStorage,
      sessionStorage
    } as Window & typeof globalThis;
  });

  afterEach(() => {
    globalThis.window = originalWindow;
  });

  it('saves and loads a profile from local storage when available', () => {
    expect(saveProfile(profile)).toBe(true);
    expect(loadProfile()).toEqual(profile);
  });

  it('falls back to session storage when local storage is blocked', () => {
    globalThis.window = {
      localStorage: createMockStorage({ throwOnSet: true }),
      sessionStorage: createMockStorage()
    } as Window & typeof globalThis;

    expect(saveProfile(profile)).toBe(true);
    expect(loadProfile()).toEqual(profile);
  });

  it('reports failure when both browser storage options are unavailable', () => {
    globalThis.window = {
      localStorage: createMockStorage({ throwOnSet: true }),
      sessionStorage: createMockStorage({ throwOnSet: true })
    } as Window & typeof globalThis;

    expect(saveProfile(profile)).toBe(false);
    expect(clearRun()).toBe(false);
  });
});
