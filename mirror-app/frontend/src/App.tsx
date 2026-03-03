import { useState, useEffect, useCallback } from 'react';
import { BirthData, UserState, JournalEntry } from './types';
import { calculateBirthChart } from './utils/astrology';
import { generateProfile } from './utils/profile';
import { OnboardingFlow } from './components/Onboarding/OnboardingFlow';
import { JournalView } from './components/Journal/JournalView';
import { useReflection } from './hooks/useChat';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthGuard } from './components/Auth/AuthGuard';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useSyncManager } from './hooks/useSyncManager';
import { api } from './services/api';
import { LanguageSwitcher, useTranslation } from './i18n';
import {
  loadUserState,
  saveUserState,
  clearUserState,
  addPendingChange,
  getLocalDataForMigration,
} from './services/storage';

function AppContent() {
  const { isAuthenticated, logout, userId } = useAuth();
  const { isOnline, isBackendReachable } = useOnlineStatus();
  const { syncStatus, pendingCount, syncNow } = useSyncManager(isBackendReachable);
  const { t } = useTranslation();

  const [userState, setUserState] = useState<UserState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasBackendProfile, setHasBackendProfile] = useState(false);

  // Load data on mount (from backend or localStorage)
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);

      // First, try to load from backend if authenticated and online
      if (isAuthenticated && isBackendReachable) {
        try {
          const backendProfile = await api.getProfile();

          if (backendProfile) {
            setHasBackendProfile(true);

            // Fetch journal entries from backend
            const entriesResponse = await api.getEntries(100);

            // Build user state from backend data
            const state: UserState = {
              id: userId || 'authenticated-user',
              birthData: {
                date: null, // Will need to fetch or derive
                time: null,
                timeIsApproximate: false,
                place: '',
                latitude: 0,
                longitude: 0,
                timezone: 0,
              },
              profile: backendProfile.profile,
              entries: entriesResponse.entries.map((e) => ({
                id: e.id,
                date: e.date,
                content: e.content,
                reflection: e.reflection,
                createdAt: new Date(e.created_at),
                updatedAt: new Date(e.updated_at),
              })),
              creatureLevel: backendProfile.progress.avatar_level,
              creatureXP: backendProfile.progress.avatar_xp,
              createdAt: new Date(),
            };

            setUserState(state);
            saveUserState(state);
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.error('Failed to load from backend:', err);
        }
      }

      // Fall back to localStorage
      const localState = loadUserState();
      if (localState) {
        setUserState(localState);

        // If we're authenticated but backend has no profile, offer to migrate
        if (isAuthenticated && isBackendReachable && !hasBackendProfile) {
          const migrationData = getLocalDataForMigration();
          if (migrationData) {
            try {
              await api.saveProfile(
                migrationData.birthData,
                migrationData.chart,
                migrationData.profile
              );
              // Queue entries for sync
              for (const entry of migrationData.entries) {
                addPendingChange({
                  type: 'entry',
                  data: {
                    date: entry.date,
                    content: entry.content,
                    reflection: entry.reflection,
                  },
                });
              }
              syncNow();
            } catch (err) {
              console.error('Failed to migrate local data:', err);
            }
          }
        }
      }

      setIsLoading(false);
    }

    loadData();
  }, [isAuthenticated, isBackendReachable, userId]);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (userState) {
      saveUserState(userState);
    }
  }, [userState]);

  const handleOnboardingComplete = async (birthData: BirthData) => {
    const chart = calculateBirthChart(birthData);
    if (!chart) {
      alert(t.errors.chartCalculation);
      return;
    }

    const profile = generateProfile(chart);
    if (!profile) {
      alert(t.errors.profileGeneration);
      return;
    }

    const newState: UserState = {
      id: userId || `user-${Date.now()}`,
      birthData,
      profile,
      entries: [],
      creatureLevel: 1,
      creatureXP: 0,
      createdAt: new Date(),
    };

    // Save to localStorage immediately
    setUserState(newState);

    // Queue profile for backend sync
    if (isAuthenticated) {
      addPendingChange({
        type: 'profile',
        data: { birthData, chart, profile },
      });
      syncNow();
    }
  };

  const handleUpdateEntry = useCallback((entry: JournalEntry) => {
    setUserState(prev => {
      if (!prev) return prev;

      const existingIndex = prev.entries.findIndex(e => e.id === entry.id);
      let newEntries: JournalEntry[];

      if (existingIndex >= 0) {
        newEntries = [...prev.entries];
        newEntries[existingIndex] = entry;
      } else {
        newEntries = [...prev.entries, entry];
      }

      // Award XP for writing
      let newXP = prev.creatureXP;
      let newLevel = prev.creatureLevel;

      if (entry.content.length > 50) {
        newXP += 10;
        if (newXP >= newLevel * 100) {
          newXP = newXP - (newLevel * 100);
          newLevel += 1;
        }
      }

      return {
        ...prev,
        entries: newEntries,
        creatureXP: newXP,
        creatureLevel: newLevel,
      };
    });

    // Queue entry for backend sync
    if (isAuthenticated) {
      addPendingChange({
        type: 'entry',
        data: {
          date: entry.date,
          content: entry.content,
          reflection: entry.reflection,
        },
      });

      // Also sync progress if XP was awarded
      if (entry.content.length > 50) {
        addPendingChange({
          type: 'progress',
          data: { avatarXP: 10 },
        });
      }
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    logout();
    clearUserState();
    setUserState(null);
    setHasBackendProfile(false);
  };

  // Show loading
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show onboarding if no profile
  if (!userState?.profile) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  // Main app
  return (
    <MainApp
      userState={userState}
      onUpdateEntry={handleUpdateEntry}
      onLogout={handleLogout}
      syncStatus={syncStatus}
      pendingCount={pendingCount}
      isOnline={isOnline}
    />
  );
}

// Separate component to use hooks
function MainApp({
  userState,
  onUpdateEntry,
  onLogout,
  syncStatus,
  pendingCount,
  isOnline,
}: {
  userState: UserState;
  onUpdateEntry: (entry: JournalEntry) => void;
  onLogout: () => void;
  syncStatus: string;
  pendingCount: number;
  isOnline: boolean;
}) {
  const { getReflection } = useReflection({ profile: userState.profile });
  const { t } = useTranslation();

  const handleNewReflection = async (entryId: string, content: string): Promise<string> => {
    return await getReflection(content);
  };

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case 'offline':
        return t.sync.offline;
      case 'syncing':
        return t.sync.syncing;
      case 'pending':
        return `${pendingCount} ${t.sync.pending}`;
      default:
        return t.sync.synced;
    }
  };

  return (
    <div className="relative">
      {/* Sync status indicator */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
        <LanguageSwitcher />
        <button
          onClick={onLogout}
          className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
        >
          {t.common.logout}
        </button>
        <div className="flex items-center gap-1.5">
          <div
            className={`w-2 h-2 rounded-full ${
              syncStatus === 'synced'
                ? 'bg-green-500'
                : syncStatus === 'syncing'
                ? 'bg-yellow-500 animate-pulse'
                : syncStatus === 'pending'
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
          />
          <span className="text-xs text-[var(--color-text-muted)]">
            {getSyncStatusText()}
          </span>
        </div>
      </div>

      <JournalView
        userState={userState}
        onUpdateEntry={onUpdateEntry}
        onNewReflection={handleNewReflection}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AuthGuard>
        <AppContent />
      </AuthGuard>
    </AuthProvider>
  );
}

export default App;
