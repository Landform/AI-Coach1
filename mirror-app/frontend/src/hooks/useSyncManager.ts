import { useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../services/api';
import {
  loadPendingChanges,
  removePendingChange,
  incrementRetryCount,
  hasPendingChanges,
  type PendingChange,
} from '../services/storage';
import type { SyncStatus } from '../types';

const MAX_RETRIES = 3;
const SYNC_INTERVAL = 10000; // 10 seconds

interface UseSyncManagerReturn {
  syncStatus: SyncStatus;
  pendingCount: number;
  lastSynced: Date | null;
  isSyncing: boolean;
  syncNow: () => Promise<void>;
}

export function useSyncManager(isOnline: boolean): UseSyncManagerReturn {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('synced');
  const [pendingCount, setPendingCount] = useState(0);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const syncInProgress = useRef(false);

  // Update pending count
  const updatePendingCount = useCallback(() => {
    const changes = loadPendingChanges();
    setPendingCount(changes.length);
    return changes.length;
  }, []);

  // Process a single pending change
  const processChange = async (change: PendingChange): Promise<boolean> => {
    try {
      switch (change.type) {
        case 'profile': {
          const data = change.data as {
            birthData: Parameters<typeof api.saveProfile>[0];
            chart: Parameters<typeof api.saveProfile>[1];
            profile: Parameters<typeof api.saveProfile>[2];
          };
          await api.saveProfile(data.birthData, data.chart, data.profile);
          break;
        }
        case 'entry': {
          const data = change.data as {
            date: string;
            content: string;
            reflection?: string | null;
          };
          await api.saveEntry(data);
          break;
        }
        case 'progress': {
          const data = change.data as {
            avatarXP?: number;
            insightMoment?: boolean;
          };
          await api.updateProgress(data.avatarXP, data.insightMoment);
          break;
        }
        default:
          console.warn('Unknown change type:', change.type);
          return false;
      }
      return true;
    } catch (err) {
      console.error('Failed to sync change:', err);
      return false;
    }
  };

  // Sync all pending changes
  const syncNow = useCallback(async () => {
    if (syncInProgress.current || !isOnline || !api.isAuthenticated()) {
      return;
    }

    const changes = loadPendingChanges();
    if (changes.length === 0) {
      setSyncStatus('synced');
      return;
    }

    syncInProgress.current = true;
    setIsSyncing(true);
    setSyncStatus('syncing');

    let successCount = 0;

    for (const change of changes) {
      if (change.retryCount >= MAX_RETRIES) {
        // Remove changes that have exceeded max retries
        removePendingChange(change.id);
        continue;
      }

      const success = await processChange(change);

      if (success) {
        removePendingChange(change.id);
        successCount++;
      } else {
        incrementRetryCount(change.id);
      }
    }

    // Update state after sync
    const remaining = updatePendingCount();

    if (remaining === 0) {
      setSyncStatus('synced');
      setLastSynced(new Date());
    } else {
      setSyncStatus('pending');
    }

    setIsSyncing(false);
    syncInProgress.current = false;
  }, [isOnline, updatePendingCount]);

  // Update status based on online state and pending changes
  useEffect(() => {
    const count = updatePendingCount();

    if (!isOnline) {
      setSyncStatus('offline');
    } else if (isSyncing) {
      setSyncStatus('syncing');
    } else if (count > 0) {
      setSyncStatus('pending');
    } else {
      setSyncStatus('synced');
    }
  }, [isOnline, isSyncing, updatePendingCount]);

  // Auto-sync when online and there are pending changes
  useEffect(() => {
    if (!isOnline) return;

    // Initial sync attempt
    if (hasPendingChanges()) {
      syncNow();
    }

    // Periodic sync
    const interval = setInterval(() => {
      if (hasPendingChanges() && !syncInProgress.current) {
        syncNow();
      }
    }, SYNC_INTERVAL);

    return () => clearInterval(interval);
  }, [isOnline, syncNow]);

  // Listen for storage changes (from other tabs)
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'mirror_pending_sync') {
        updatePendingCount();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [updatePendingCount]);

  return {
    syncStatus,
    pendingCount,
    lastSynced,
    isSyncing,
    syncNow,
  };
}
