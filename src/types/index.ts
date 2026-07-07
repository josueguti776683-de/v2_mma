export interface Word {
  num: number;
  en: string; // Uppercase technical English word
  es: string; // Translation in Spanish
  ctx: string; // Technical English example sentence in uppercase
  ctxEs: string; // Translation of context sentence in Spanish
}

export interface WordState {
  lastSeen: string | null; // ISO Date String "YYYY-MM-DD"
  errors: number;
  streak: number;
  mastered: boolean;
  hard: boolean;
}

export interface Streak {
  current: number;
  best: number;
  lastDate: string | null; // ISO Date String "YYYY-MM-DD"
}

export interface Stats {
  aviadorSessions: number[]; // Session numbers with 0 errors
  copaSessions: number[];    // Session numbers with 1-3 errors
  medallaSessions: number[]; // Session numbers with 4-6 errors
  peligroSessions: number[];  // Session numbers with 7+ errors
  totalSessions: number;
}

export interface SessionStats {
  correct: number;
  wrong: number;
  penalties: number;
  totalAttempts: number;
}

export interface CurrentSession {
  playId: string;
  mode: 'game' | 'hard' | 'errors' | 'test';
  gameQueue: number[]; // Array of word numbers (num) in current session queue
  currentIndex: number;
  stats: SessionStats;
  levelId?: number; // for level selector in Play 8
}

export interface AppState {
  wordStates: Record<string, WordState>;
  errorWords: string[];
  stats: Stats;
  streak: Streak;
  currentSession: CurrentSession | null;
  screenHistory: string[];
  customWords?: Word[];
  selectedModule?: 'mma1' | 'mma2' | 'mma3' | 'mma4';
}
