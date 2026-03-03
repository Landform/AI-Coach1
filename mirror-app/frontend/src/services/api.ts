import type { BirthData, BirthChart, PersonalityProfile, JournalEntry } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const TOKEN_KEY = 'mirror_token';
const USER_ID_KEY = 'mirror_user_id';

// Types
export interface AuthResponse {
  token: string;
  userId: string;
}

export interface UserProgress {
  conversation_count: number;
  insight_moments: number;
  streak_days: number;
  total_days: number;
  avatar_level: number;
  avatar_xp: number;
  last_active: string;
}

export interface UserProfileResponse {
  profile: PersonalityProfile;
  progress: UserProgress;
  chart: BirthChart;
}

// API returns snake_case, frontend uses camelCase
export interface ApiJournalEntry {
  id: string;
  date: string;
  content: string;
  reflection: string | null;
  created_at: string;
  updated_at: string;
}

export interface JournalEntriesResponse {
  entries: ApiJournalEntry[];
  total: number;
  limit: number;
  offset: number;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

class ApiService {
  private token: string | null = null;
  private userId: string | null = null;

  constructor() {
    // Load token and userId from localStorage on init
    this.token = localStorage.getItem(TOKEN_KEY);
    this.userId = localStorage.getItem(USER_ID_KEY);
  }

  // Token management
  setToken(token: string): void {
    this.token = token;
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.token;
  }

  setUserId(userId: string): void {
    this.userId = userId;
    localStorage.setItem(USER_ID_KEY, userId);
  }

  getUserId(): string | null {
    return this.userId;
  }

  clearToken(): void {
    this.token = null;
    this.userId = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_ID_KEY);
  }

  isAuthenticated(): boolean {
    return this.token !== null;
  }

  // Request wrapper with auth headers
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Request failed' }));

      // Clear token on 401 (expired/invalid)
      if (response.status === 401) {
        this.clearToken();
      }

      throw new ApiError(response.status, errorData.error || 'Request failed');
    }

    return response.json();
  }

  // Health check
  async checkHealth(): Promise<boolean> {
    try {
      await this.request<{ status: string }>('/health');
      return true;
    } catch {
      return false;
    }
  }

  // ============ Auth endpoints ============

  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(response.token);
    this.setUserId(response.userId);
    return response;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(response.token);
    this.setUserId(response.userId);
    return response;
  }

  logout(): void {
    this.clearToken();
  }

  // ============ User endpoints ============

  async saveProfile(
    birthData: BirthData,
    chart: BirthChart,
    profile: PersonalityProfile
  ): Promise<void> {
    await this.request('/user/profile', {
      method: 'POST',
      body: JSON.stringify({
        birthData: {
          date: birthData.date?.toISOString().split('T')[0],
          time: birthData.time,
          place: birthData.place,
          latitude: birthData.latitude,
          longitude: birthData.longitude,
          timezone: birthData.timezone,
        },
        chart: {
          lagna: chart.lagna,
          lagnaLord: chart.lagnaLord,
          moonSign: chart.moonSign,
          sunSign: chart.sunSign,
          nakshatra: chart.nakshatra,
          nakshatraPada: chart.nakshatraPada,
        },
        profile,
      }),
    });
  }

  async getProfile(): Promise<UserProfileResponse | null> {
    try {
      return await this.request<UserProfileResponse>('/user/profile');
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        return null;
      }
      throw err;
    }
  }

  async updateProgress(avatarXP?: number, insightMoment?: boolean): Promise<void> {
    await this.request('/user/progress', {
      method: 'PATCH',
      body: JSON.stringify({ avatarXP, insightMoment }),
    });
  }

  // ============ Journal endpoints ============

  async saveEntry(entry: {
    date: string;
    content: string;
    reflection?: string | null;
  }): Promise<JournalEntry> {
    return this.request<JournalEntry>('/journal/entry', {
      method: 'POST',
      body: JSON.stringify(entry),
    });
  }

  async getEntries(limit = 30, offset = 0): Promise<JournalEntriesResponse> {
    return this.request<JournalEntriesResponse>(
      `/journal/entries?limit=${limit}&offset=${offset}`
    );
  }

  async getEntry(date: string): Promise<JournalEntry | null> {
    try {
      return await this.request<JournalEntry>(`/journal/entry/${date}`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        return null;
      }
      throw err;
    }
  }

  async deleteEntry(date: string): Promise<void> {
    await this.request(`/journal/entry/${date}`, {
      method: 'DELETE',
    });
  }

  // ============ Chat/Conversation endpoints ============

  async createConversation(): Promise<{ id: string; started_at: string }> {
    return this.request('/chat/conversation', {
      method: 'POST',
    });
  }

  async saveMessage(
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    insightFlag = false
  ): Promise<{ id: string; created_at: string }> {
    return this.request('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ conversationId, role, content, insightFlag }),
    });
  }

  async getConversation(id: string): Promise<{ messages: Array<{
    id: string;
    role: 'user' | 'assistant';
    content: string;
    insight_flag: boolean;
    created_at: string;
  }> }> {
    return this.request(`/chat/conversation/${id}`);
  }

  async getConversations(limit = 20): Promise<{ conversations: Array<{
    id: string;
    started_at: string;
    summary: string | null;
    themes: string[] | null;
    last_message: string | null;
  }> }> {
    return this.request(`/chat/conversations?limit=${limit}`);
  }
}

// Singleton instance
export const api = new ApiService();
export { ApiError };
