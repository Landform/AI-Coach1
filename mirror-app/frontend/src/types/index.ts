// Astrology types
export type Nakshatra =
  | "Ashwini" | "Bharani" | "Krittika" | "Rohini" | "Mrigashira" | "Ardra"
  | "Punarvasu" | "Pushya" | "Ashlesha" | "Magha" | "Purva Phalguni" | "Uttara Phalguni"
  | "Hasta" | "Chitra" | "Swati" | "Vishakha" | "Anuradha" | "Jyeshtha"
  | "Mula" | "Purva Ashadha" | "Uttara Ashadha" | "Shravana" | "Dhanishta" | "Shatabhisha"
  | "Purva Bhadrapada" | "Uttara Bhadrapada" | "Revati";

export type Planet = "Sun" | "Moon" | "Mars" | "Mercury" | "Jupiter" | "Venus" | "Saturn" | "Rahu" | "Ketu";

export type Rashi =
  | "Aries" | "Taurus" | "Gemini" | "Cancer" | "Leo" | "Virgo"
  | "Libra" | "Scorpio" | "Sagittarius" | "Capricorn" | "Aquarius" | "Pisces";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface BirthData {
  date: Date | null;
  time: string | null; // HH:MM or null if unknown
  timeIsApproximate: boolean;
  place: string;
  latitude: number;
  longitude: number;
  timezone: number;
}

export interface BirthChart {
  lagna: string;
  lagnaLord: string;
  moonSign: string;
  sunSign: string;
  nakshatra: string;
  nakshatraPada: number;
}

export interface Creature {
  name: string;
  essence: string;
  description: string;
  element: "fire" | "water" | "air" | "earth" | "ether";
}

export interface PersonalityProfile {
  chart: BirthChart;
  creature: Creature;
  avatar: {
    animal: string;
    element: "fire" | "water" | "air" | "earth" | "ether";
  };

  conversationStyle: {
    preferred: string;
    avoids: string;
    pacePreference: string;
  };

  emotionalPattern: {
    primaryNeed: string;
    underStress: string;
    blindSpots: string[];
    naturalTensions: string[];
  };

  driveStructure: {
    coreHunger: string;
    fearUnderneath: string;
    satisfactionSource: string;
  };

  promptingAngles: string[];
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  content: string;
  reflection: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserState {
  id: string;
  birthData: BirthData;
  profile: PersonalityProfile;
  entries: JournalEntry[];
  creatureLevel: number;
  creatureXP: number;
  createdAt: Date;
}

// Auth types
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  userId: string | null;
  error: string | null;
}

// Sync types
export interface SyncState {
  lastSynced: Date | null;
  pendingChanges: number;
  isOnline: boolean;
  isSyncing: boolean;
}

export type SyncStatus = 'synced' | 'pending' | 'offline' | 'syncing';

// Conversation state types
export type ConversationPhase = "warmup" | "building" | "deep";

export interface ConversationState {
  messageCount: number;
  phase: ConversationPhase;
  vulnerabilityScore: number; // 0-1 cumulative
}
