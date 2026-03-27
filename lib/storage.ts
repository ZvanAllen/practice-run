import type { GameState, PlayerProfile } from '@/lib/types';

const PROFILE_KEY = 'practice-run/profile';
const GAME_KEY = 'practice-run/game';
const STORAGE_CHECK_KEY = 'practice-run/storage-check';

function hasWindow() {
  return typeof window !== 'undefined';
}

function getAvailableStorage() {
  if (!hasWindow()) {
    return null;
  }

  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      storage.setItem(STORAGE_CHECK_KEY, 'ok');
      storage.removeItem(STORAGE_CHECK_KEY);
      return storage;
    } catch {
      continue;
    }
  }

  return null;
}

function readJson<T>(key: string): T | null {
  const storage = getAvailableStorage();
  if (!storage) {
    return null;
  }

  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson<T>(key: string, value: T) {
  const storage = getAvailableStorage();
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadProfile() {
  return readJson<PlayerProfile>(PROFILE_KEY);
}

export function saveProfile(profile: PlayerProfile) {
  return writeJson(PROFILE_KEY, profile);
}

export function loadGameState() {
  return readJson<GameState>(GAME_KEY);
}

export function saveGameState(state: GameState) {
  return writeJson(GAME_KEY, state);
}

export function clearRun() {
  const storage = getAvailableStorage();
  if (!storage) {
    return false;
  }

  try {
    storage.removeItem(PROFILE_KEY);
    storage.removeItem(GAME_KEY);
    return true;
  } catch {
    return false;
  }
}
