import type { UserState, JournalEntry, BirthData, PersonalityProfile, BirthChart } from '../types';

const STORAGE_KEY = 'mirror_state';
const PENDING_SYNC_KEY = 'mirror_pending_sync';

export interface PendingChange {
  id: string;
  type: 'profile' | 'entry' | 'progress';
  data: unknown;
  timestamp: number;
  retryCount: number;
}

export interface SyncState {
  lastSynced: Date | null;
  pendingChanges: PendingChange[];
  isOnline: boolean;
}

// ============ User State Storage ============

export function loadUserState(): UserState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const state = JSON.parse(stored);

    // Parse dates
    if (state.birthData?.date) {
      state.birthData.date = new Date(state.birthData.date);
    }
    if (state.createdAt) {
      state.createdAt = new Date(state.createdAt);
    }
    state.entries = (state.entries || []).map((e: JournalEntry) => ({
      ...e,
      createdAt: new Date(e.createdAt),
      updatedAt: new Date(e.updatedAt),
    }));

    return state as UserState;
  } catch (err) {
    console.error('Failed to load user state:', err);
    return null;
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save user state:', err);
  }
}

export function clearUserState(): void {
  localStorage.removeItem(STORAGE_KEY);
}

// ============ Pending Sync Queue ============

export function loadPendingChanges(): PendingChange[] {
  try {
    const stored = localStorage.getItem(PENDING_SYNC_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function savePendingChanges(changes: PendingChange[]): void {
  try {
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(changes));
  } catch (err) {
    console.error('Failed to save pending changes:', err);
  }
}

export function addPendingChange(change: Omit<PendingChange, 'id' | 'timestamp' | 'retryCount'>): void {
  const changes = loadPendingChanges();

  // Check for existing change of same type with same key (for entries, check date)
  const existingIndex = changes.findIndex((c) => {
    if (c.type !== change.type) return false;
    if (c.type === 'entry' && change.type === 'entry') {
      return (c.data as { date: string }).date === (change.data as { date: string }).date;
    }
    return c.type === 'profile' || c.type === 'progress';
  });

  const newChange: PendingChange = {
    id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    type: change.type,
    data: change.data,
    timestamp: Date.now(),
    retryCount: 0,
  };

  if (existingIndex >= 0) {
    // Replace existing change with new one
    changes[existingIndex] = newChange;
  } else {
    changes.push(newChange);
  }

  savePendingChanges(changes);
}

export function removePendingChange(id: string): void {
  const changes = loadPendingChanges().filter((c) => c.id !== id);
  savePendingChanges(changes);
}

export function incrementRetryCount(id: string): void {
  const changes = loadPendingChanges();
  const change = changes.find((c) => c.id === id);
  if (change) {
    change.retryCount++;
    savePendingChanges(changes);
  }
}

export function clearPendingChanges(): void {
  localStorage.removeItem(PENDING_SYNC_KEY);
}

export function hasPendingChanges(): boolean {
  return loadPendingChanges().length > 0;
}

// ============ Migration Helper ============

export interface MigrationData {
  birthData: BirthData;
  profile: PersonalityProfile;
  chart: BirthChart;
  entries: JournalEntry[];
  creatureLevel: number;
  creatureXP: number;
}

export function getLocalDataForMigration(): MigrationData | null {
  const state = loadUserState();
  if (!state || !state.profile) return null;

  return {
    birthData: state.birthData,
    profile: state.profile,
    chart: state.profile.chart,
    entries: state.entries || [],
    creatureLevel: state.creatureLevel || 1,
    creatureXP: state.creatureXP || 0,
  };
}
