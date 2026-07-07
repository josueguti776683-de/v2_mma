import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AccordionMenu from './components/AccordionMenu';
import PlayCardsList from './components/PlayCardsList';
import PlaySubmenu, { PLAY_INFO } from './components/PlaySubmenu';
import ActiveGame from './components/ActiveGame';
import CompletionScreen from './components/CompletionScreen';
import WordEditor from './components/WordEditor';
import FastTest from './components/FastTest';
import { AppState, WordState, Word } from './types';
import { WORDS } from './data/words';
import { WORDS_MMA2 } from './data/words_mma2';
import { WORDS_MMA3 } from './data/words_mma3';
import { WORDS_MMA4 } from './data/words_mma4';
import { getSrsReviewWords } from './utils/srs';
import { Sparkles, Calendar, BookOpen, AlertCircle, Edit } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'mma_a2_state';

const defaultState: AppState = {
  wordStates: {},
  errorWords: [],
  stats: {
    aviadorSessions: [],
    copaSessions: [],
    medallaSessions: [],
    peligroSessions: [],
    totalSessions: 0,
  },
  streak: {
    current: 0,
    best: 0,
    lastDate: null,
  },
  currentSession: null,
  screenHistory: ['home'],
  customWords: [],
};

export default function App() {
  const [state, setState] = useState<AppState>(defaultState);
  const [isOnline, setIsOnline] = useState<boolean>(() => typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  const [activePlayId, setActivePlayId] = useState<string>(() => {
    try {
      return localStorage.getItem('last_active_play_id') || 'play1';
    } catch {
      return 'play1';
    }
  });

  const [activeGameMode, setActiveGameMode] = useState<'game' | 'hard' | 'errors' | 'test'>(() => {
    try {
      const mode = localStorage.getItem('last_active_game_mode');
      if (mode && ['game', 'hard', 'errors', 'test'].includes(mode)) {
        return mode as 'game' | 'hard' | 'errors' | 'test';
      }
      return 'game';
    } catch {
      return 'game';
    }
  });

  const [selectedLevel, setSelectedLevel] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('last_selected_level');
      return saved ? parseInt(saved, 10) : 1;
    } catch {
      return 1;
    }
  });

  // Sync these temporary session states back to localStorage on change to prevent state-loss on lock/sleep idle reloads:
  useEffect(() => {
    try {
      localStorage.setItem('last_active_play_id', activePlayId);
    } catch (e) {
      console.warn('Failed conserving activePlayId key:', e);
    }
  }, [activePlayId]);

  useEffect(() => {
    try {
      localStorage.setItem('last_active_game_mode', activeGameMode);
    } catch (e) {
      console.warn('Failed conserving activeGameMode:', e);
    }
  }, [activeGameMode]);

  useEffect(() => {
    try {
      localStorage.setItem('last_selected_level', selectedLevel.toString());
    } catch (e) {
      console.warn('Failed conserving selectedLevel:', e);
    }
  }, [selectedLevel]);

  const [currentSessionErrors, setCurrentSessionErrors] = useState<number>(0);
  const [currentSessionSize, setCurrentSessionSize] = useState<number>(0);
  const [showRulesModal, setShowRulesModal] = useState<boolean>(false);
  const [sessionWordsToUse, setSessionWordsToUse] = useState<Word[] | null>(null);
  const [completedWords, setCompletedWords] = useState<Word[]>([]);
  const [fastTestKey, setFastTestKey] = useState<number>(0);
  const [moduleFeedback, setModuleFeedback] = useState<string | null>(null);

  // Load from LocalStorage with deep robust nesting checks
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      let parsed: AppState;
      
      if (stored) {
        parsed = JSON.parse(stored);
      } else {
        parsed = { ...defaultState };
      }

      // 0. Initialize customWords array safely
      if (!parsed.customWords || !Array.isArray(parsed.customWords)) {
        parsed.customWords = [];
      }

      // 1. Initialize parsed wordStates safe collection
      if (!parsed.wordStates) {
        parsed.wordStates = {};
      }
      const updatedWordStates = { ...parsed.wordStates };
      const combinedWords = [...WORDS, ...WORDS_MMA2, ...WORDS_MMA3, ...WORDS_MMA4, ...parsed.customWords];
      combinedWords.forEach((word) => {
        if (!updatedWordStates[word.en]) {
          updatedWordStates[word.en] = {
            lastSeen: null,
            errors: 0,
            streak: 0,
            mastered: false,
            hard: false,
          };
        }
      });
      parsed.wordStates = updatedWordStates;

      // 2. Initialize errorWords array safely
      if (!parsed.errorWords || !Array.isArray(parsed.errorWords)) {
        parsed.errorWords = [];
      }

      // 3. Initialize fully qualified and validated stats structure
      if (!parsed.stats) {
        parsed.stats = {
          aviadorSessions: [],
          copaSessions: [],
          medallaSessions: [],
          peligroSessions: [],
          totalSessions: 0,
        };
      } else {
        if (!parsed.stats.aviadorSessions || !Array.isArray(parsed.stats.aviadorSessions)) {
          parsed.stats.aviadorSessions = [];
        }
        if (!parsed.stats.copaSessions || !Array.isArray(parsed.stats.copaSessions)) {
          parsed.stats.copaSessions = [];
        }
        if (!parsed.stats.medallaSessions || !Array.isArray(parsed.stats.medallaSessions)) {
          parsed.stats.medallaSessions = [];
        }
        if (!parsed.stats.peligroSessions || !Array.isArray(parsed.stats.peligroSessions)) {
          parsed.stats.peligroSessions = [];
        }
        if (typeof parsed.stats.totalSessions !== 'number' || isNaN(parsed.stats.totalSessions)) {
          parsed.stats.totalSessions = 0;
        }
      }

      // 4. Initialize valid streak structure
      if (!parsed.streak) {
        parsed.streak = {
          current: 0,
          best: 0,
          lastDate: null,
        };
      } else {
        if (typeof parsed.streak.current !== 'number' || isNaN(parsed.streak.current)) {
          parsed.streak.current = 0;
        }
        if (typeof parsed.streak.best !== 'number' || isNaN(parsed.streak.best)) {
          parsed.streak.best = 0;
        }
        if (parsed.streak.lastDate === undefined) {
          parsed.streak.lastDate = null;
        }
      }

      // Maintain valid history
      if (!parsed.screenHistory || !Array.isArray(parsed.screenHistory) || parsed.screenHistory.length === 0) {
        parsed.screenHistory = ['home'];
      }

      // Verify streak validity on mount
      evaluateStreakDates(parsed);

      setState(parsed);
    } catch (e) {
      console.error('Error loading localStorage state:', e);
    }
  }, []);

  // Update helper saving to local storage
  const updateStateAndPersist = (updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.error('Failed writing state to localStorage:', err);
      }
      return next;
    });
  };

  // Streak Habit maintenance logic
  const evaluateStreakDates = (currentState: AppState) => {
    if (!currentState.streak.lastDate) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const lastDateStr = currentState.streak.lastDate;

    if (todayStr === lastDateStr) {
      // Habit preserves, already logged today
      return;
    }

    const today = new Date(todayStr);
    const lastSeen = new Date(lastDateStr);
    const diffTime = Math.abs(today.getTime() - lastSeen.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 1) {
      // Technician missed more than 1 day - streak reset
      currentState.streak.current = 0;
    }
  };

  // Navigate & Pop history management
  const navigateToScreen = (screen: string) => {
    updateStateAndPersist((prev) => {
      const history = [...prev.screenHistory];
      if (history[history.length - 1] !== screen) {
        history.push(screen);
      }
      return { ...prev, screenHistory: history };
    });
  };

  const handlePopHistory = () => {
    updateStateAndPersist((prev) => {
      const history = [...prev.screenHistory];
      if (history.length > 1) {
        history.pop();
      }
      return { ...prev, screenHistory: history };
    });
  };

  // Reset progress handlers
  const handleResetProgress = () => {
    updateStateAndPersist(() => {
      const emptyWordStates: Record<string, WordState> = {};
      [...WORDS, ...WORDS_MMA2, ...WORDS_MMA3, ...WORDS_MMA4].forEach((w) => {
        emptyWordStates[w.en] = {
          lastSeen: null,
          errors: 0,
          streak: 0,
          mastered: false,
          hard: false,
        };
      });
      return {
        wordStates: emptyWordStates,
        errorWords: [],
        stats: {
          aviadorSessions: [],
          copaSessions: [],
          medallaSessions: [],
          peligroSessions: [],
          totalSessions: 0,
        },
        streak: {
          current: 0,
          best: 0,
          lastDate: null,
        },
        currentSession: null,
        screenHistory: ['home'],
        customWords: [],
      };
    });
    alert('¡El progreso ha sido borrado e inicializado de cero!');
  };

  const handleImportProgress = (parsedState: AppState) => {
    updateStateAndPersist(() => parsedState);
  };

  // Custom Word Editor Handlers
  const handleAddCustomWord = (word: Word) => {
    updateStateAndPersist((prev) => {
      const custom = prev.customWords || [];
      const wordStates = { ...prev.wordStates };
      if (!wordStates[word.en]) {
        wordStates[word.en] = {
          lastSeen: null,
          errors: 0,
          streak: 0,
          mastered: false,
          hard: false,
        };
      }
      return {
        ...prev,
        customWords: [...custom, word],
        wordStates,
      };
    });
  };

  const handleEditCustomWord = (word: Word) => {
    updateStateAndPersist((prev) => {
      const custom = prev.customWords || [];
      const updated = custom.map((item) => (item.num === word.num ? word : item));
      return { ...prev, customWords: updated };
    });
  };

  const handleDeleteCustomWord = (num: number) => {
    updateStateAndPersist((prev) => {
      const custom = prev.customWords || [];
      const remaining = custom.filter((item) => item.num !== num);
      return { ...prev, customWords: remaining };
    });
  };

  const handleImportCustomWords = (imported: Word[]) => {
    updateStateAndPersist((prev) => {
      const custom = prev.customWords || [];
      const wordStates = { ...prev.wordStates };

      imported.forEach((w) => {
        if (!wordStates[w.en]) {
          wordStates[w.en] = {
            lastSeen: null,
            errors: 0,
            streak: 0,
            mastered: false,
            hard: false,
          };
        }
      });

      return {
        ...prev,
        customWords: [...custom, ...imported],
        wordStates,
      };
    });
  };

  // Selector dynamic mechanics
  const selectedModule = state.selectedModule || 'mma1';
  const baseWords = selectedModule === 'mma4' ? WORDS_MMA4 : (selectedModule === 'mma3' ? WORDS_MMA3 : (selectedModule === 'mma2' ? WORDS_MMA2 : WORDS));
  const allWords = [...baseWords, ...(state.customWords || [])];

  const handleSwitchModule = (mod: 'mma1' | 'mma2' | 'mma3' | 'mma4') => {
    updateStateAndPersist((prev) => ({
      ...prev,
      selectedModule: mod,
      currentSession: null
    }));
    setSelectedLevel(1);
    setModuleFeedback(
      mod === 'mma1' 
        ? "🚀 MÓDULO MMA 1 CARGADO: 180 VERBOS TÉCNICOS ACTIVOS" 
        : mod === 'mma2'
          ? "⚡ MÓDULO MMA 2 CARGADO: 120 ESTADOS Y CONDICIONES ACTIVOS"
          : mod === 'mma3'
            ? "🛡️ MÓDULO MMA 3 CARGADO: 80 TÉRMINOS DE SEGURIDAD ACTIVOS"
            : "✈️ MÓDULO MMA 4 CARGADO: 200 COMPONENTES Y SISTEMAS ACTIVOS"
    );
    setTimeout(() => setModuleFeedback(null), 4000);
  };

  // Selection triggers for Cards
  const handleSelectPlayCard = (playId: string) => {
    setActivePlayId(playId);
    navigateToScreen('submenu');
  };

  // SRS Direct trigger badge
  const srsBadgeCount = getSrsReviewWords(allWords, state.wordStates).length;

  const handleTriggerSrsBadge = () => {
    setActivePlayId('play5');
    setSessionWordsToUse(null);
    handleLaunchGameMode('game');
  };

  // Launch Active Game state mappings
  const handleLaunchGameMode = (mode: 'game' | 'hard' | 'errors' | 'test', lvlId: number = selectedLevel) => {
    setSessionWordsToUse(null);
    setActiveGameMode(mode);
    // Check validation constraints
    if (mode === 'hard') {
      const hardList = allWords.filter((w) => state.wordStates[w.en]?.hard);
      if (hardList.length === 0) {
        alert('No hay palabras marcadas.');
        return;
      }
    }
    if (mode === 'errors') {
      const errorList = allWords.filter((w) => state.errorWords.includes(w.en));
      if (errorList.length === 0) {
        alert('¡Bitácora libre de errores de escritura! Juega modos normales para registrar discrepancias.');
        return;
      }
    }

    navigateToScreen('game');
  };

  // Callback on word save metrics, updates streak, mastered status
  const handleSaveProgress = (wordEn: string, correct: boolean) => {
    updateStateAndPersist((prev) => {
      const wordStates = { ...prev.wordStates };
      const errorWords = [...prev.errorWords];
      const todayStr = new Date().toISOString().split('T')[0];

      const existing = wordStates[wordEn];
      const itemState = existing ? { ...existing } : {
        lastSeen: null,
        errors: 0,
        streak: 0,
        mastered: false,
        hard: false,
      };

      itemState.lastSeen = todayStr;

      if (correct) {
        itemState.streak += 1;
        if (itemState.streak >= 10) {
          itemState.mastered = true;
        }
      } else {
        itemState.errors += 1;
        itemState.streak = 0; // penalization resets streaks to zero
        if (!errorWords.includes(wordEn)) {
          errorWords.push(wordEn);
        }
      }

      wordStates[wordEn] = itemState;
      return { ...prev, wordStates, errorWords };
    });
  };

  // Completion awards calculations and preserving history stats logs
  const handleCompleteSession = (sessionErrors: number, totalQueueSize: number, queueWords: Word[]) => {
    setCurrentSessionErrors(sessionErrors);
    setCurrentSessionSize(totalQueueSize);
    setCompletedWords(queueWords);

    updateStateAndPersist((prev) => {
      // Inline robust fallbacks for stats and streak objects
      const stats = prev.stats ? { ...prev.stats } : {
        aviadorSessions: [],
        copaSessions: [],
        medallaSessions: [],
        peligroSessions: [],
        totalSessions: 0,
      };
      if (!stats.aviadorSessions || !Array.isArray(stats.aviadorSessions)) stats.aviadorSessions = [];
      if (!stats.copaSessions || !Array.isArray(stats.copaSessions)) stats.copaSessions = [];
      if (!stats.medallaSessions || !Array.isArray(stats.medallaSessions)) stats.medallaSessions = [];
      if (!stats.peligroSessions || !Array.isArray(stats.peligroSessions)) stats.peligroSessions = [];
      if (typeof stats.totalSessions !== 'number' || isNaN(stats.totalSessions)) stats.totalSessions = 0;

      const streak = prev.streak ? { ...prev.streak } : {
        current: 0,
        best: 0,
        lastDate: null,
      };
      if (typeof streak.current !== 'number' || isNaN(streak.current)) streak.current = 0;
      if (typeof streak.best !== 'number' || isNaN(streak.best)) streak.best = 0;
      if (streak.lastDate === undefined) streak.lastDate = null;

      const todayStr = new Date().toISOString().split('T')[0];

      const nextSessionNum = stats.totalSessions + 1;
      stats.totalSessions = nextSessionNum;

      // Grade classification folders accumulation
      if (sessionErrors === 0) {
        stats.aviadorSessions.push(nextSessionNum);
      } else if (sessionErrors <= 3) {
        stats.copaSessions.push(nextSessionNum);
      } else if (sessionErrors <= 6) {
        stats.medallaSessions.push(nextSessionNum);
      } else {
        stats.peligroSessions.push(nextSessionNum);
      }

      // Calculate streak increment
      if (!streak.lastDate) {
        streak.current = 1;
        streak.best = Math.max(streak.best, 1);
      } else {
        const lastDate = new Date(streak.lastDate);
        const today = new Date(todayStr);
        const diffTime = Math.abs(today.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          streak.current += 1;
          streak.best = Math.max(streak.best, streak.current);
        } else if (diffDays > 1) {
          streak.current = 1;
        }
      }
      streak.lastDate = todayStr;

      return { ...prev, stats, streak };
    });

    navigateToScreen('complete');
  };

  const handleAgain = () => {
    setSessionWordsToUse(completedWords);
    navigateToScreen('game');
  };

  const handleNext = () => {
    setSessionWordsToUse(null);
    navigateToScreen('game');
  };

  const handleGoToHome = () => {
    updateStateAndPersist((prev) => {
      return { ...prev, screenHistory: ['home'] };
    });
  };

  const currentScreen = state.screenHistory[state.screenHistory.length - 1] || 'home';

  const activePlayMeta = PLAY_INFO[activePlayId] || {
    title: 'Aviation Play Drill',
    rules: ['Consigue dominar las 180 palabras.'],
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans select-none antialiased">
      {!isOnline && (
        <div className="bg-[#e87722] text-white text-center py-2 px-4 text-[10px] sm:text-xs font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-md z-50">
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          <span>✈️ MODO OFFLINE ACTIVO — EJECUTANDO DIRECTO DESDE TU ALMACENAMIENTO LOCAL</span>
        </div>
      )}
      {/* Header element */}
      {currentScreen === 'home' && <Header />}

      <main className="flex-1 max-w-2xl w-full mx-auto p-4 flex flex-col justify-start">
        
        {/* SCREEN 1: HOME PAGE */}
        {currentScreen === 'home' && (
          <div className="space-y-4 animate-[fadeIn_0.35s_ease-out]">
            {/* Introductory motivation banner and metadata details */}
            <div className="bg-gradient-to-r from-[#003366] to-[#001a33] text-white p-5 rounded-2xl shadow-md border-2 border-[#e87722] relative overflow-hidden flex items-center gap-4">
              <div className="absolute right-0 top-0 text-7xl opacity-5 select-none pointer-events-none transform translate-x-4 -translate-y-4">
                ✈️
              </div>
              <div className="space-y-1 w-full">
                <h2 className="text-base sm:text-lg font-black tracking-tight leading-tight">
                  A2 AVIATION MASTERPORTAL
                </h2>
                <p className="text-[11px] text-slate-300 leading-normal max-w-md">
                  {selectedModule === 'mma4'
                    ? 'Domina componentes principales, fuselaje, alas, propulsión, sistemas hidráulicos, eléctricos, de combustible y de emergencia. Todo en MMA 4 (S-200).'
                    : selectedModule === 'mma3'
                      ? 'Domina avisos, precauciones, peligros, equipo de protección personal y mitigación de riesgos de mantenimiento. Todo en MMA 3 (S-80).'
                      : selectedModule === 'mma2'
                        ? 'Domina estados, condiciones, alarmas, tolerancias físicas y factores ambientales de mantenimiento aeronáutico. Todo en MMA 2 (S-120).'
                        : 'Sigue tu racha diaria y domina escritura técnica de mantenimiento con penalizaciones correctivas e inteligencia SRS. Todo en MMA 1 (V-180).'}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-[#e87722] font-black uppercase pt-0.5">
                  <Calendar size={11} /> 5-15 MINS MÍNIMO AL DÍA
                </div>

                {/* MMA Modules Navigator */}
                <div className="flex flex-wrap items-center gap-2 pt-2.5" id="mmaModuleSelector">
                  <span className="text-[9px] font-mono font-bold text-white/40 tracking-wider">Módulos:</span>
                  <button 
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wide border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedModule === 'mma1'
                        ? 'bg-[#e87722] border-[#e87722] text-white shadow-sm scale-[1.02]'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/15'
                    }`}
                    id="btnMma1"
                    onClick={() => handleSwitchModule('mma1')}
                  >
                    🚀 MMA 1
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wide border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedModule === 'mma2'
                        ? 'bg-[#e87722] border-[#e87722] text-white shadow-sm scale-[1.02]'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/15'
                    }`}
                    id="btnMma2"
                    onClick={() => handleSwitchModule('mma2')}
                  >
                    ⚡ MMA 2
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wide border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedModule === 'mma3'
                        ? 'bg-[#e87722] border-[#e87722] text-white shadow-sm scale-[1.02]'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/15'
                    }`}
                    id="btnMma3"
                    onClick={() => handleSwitchModule('mma3')}
                  >
                    🛡️ MMA 3
                  </button>
                  <button 
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wide border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedModule === 'mma4'
                        ? 'bg-[#e87722] border-[#e87722] text-white shadow-sm scale-[1.02]'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/15'
                    }`}
                    id="btnMma4"
                    onClick={() => handleSwitchModule('mma4')}
                  >
                    ✈️ MMA 4
                  </button>
                </div>

                {/* Smooth non-blocking in-app feedback toast */}
                {moduleFeedback && (
                  <div 
                    className="text-[9.5px] font-mono font-bold text-slate-200 bg-emerald-600/90 border border-emerald-500/30 px-2.5 py-1.5 rounded-lg inline-block animate-[fadeIn_0.2s_ease-out] mt-1.5"
                    id="mma1FeedbackBadge"
                  >
                    {moduleFeedback}
                  </div>
                )}
              </div>
            </div>

            {/* General Settings and statistical dashboards accordions block */}
            <AccordionMenu
              state={state}
              onReset={handleResetProgress}
              onImport={handleImportProgress}
              onNavigateToEditor={() => navigateToScreen('editor')}
            />

            {/* Dynamic Spaced Repetition SRS Notification badge trigger widget */}
            {srsBadgeCount > 0 && (
              <button
                onClick={handleTriggerSrsBadge}
                className="w-full bg-[#fff3e0] border-2 border-[#e87722] text-[#003366] font-extrabold text-xs sm:text-sm py-4.5 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] border-dashed text-center"
                id="srsBadgeTrigger"
              >
                <span className="animate-ping w-2.5 h-2.5 rounded-full bg-[#e87722] mr-1" />
                📌 REPASO SRS: ¡TIENES {srsBadgeCount} PALABRAS CÁLIDAS PARA REVISAR HOY!
              </button>
            )}

            {/* List catalog of plays grids */}
            <PlayCardsList onSelectPlay={handleSelectPlayCard} />
          </div>
        )}

        {/* SCREEN: WORD EDITOR */}
        {currentScreen === 'editor' && (
          <div className="animate-[fadeIn_0.35s_ease-out]">
            <WordEditor
              state={state}
              onBack={handlePopHistory}
              onAddWord={handleAddCustomWord}
              onEditWord={handleEditCustomWord}
              onDeleteWord={handleDeleteCustomWord}
              onImportCustomWords={handleImportCustomWords}
            />
          </div>
        )}

        {/* SCREEN 2: SUBMENU MODE */}
        {currentScreen === 'submenu' && (
          <div className="animate-[fadeIn_0.35s_ease-out]">
            <PlaySubmenu
              playId={activePlayId}
              state={state}
              onBack={handlePopHistory}
              onShowRules={() => setShowRulesModal(true)}
              onLaunchMode={handleLaunchGameMode}
              selectedLevel={selectedLevel}
              setSelectedLevel={setSelectedLevel}
            />
          </div>
        )}

        {/* SCREEN 3: ACTIVE PLAY SESSION */}
        {currentScreen === 'game' && (
          <div className="animate-[fadeIn_0.35s_ease-out] flex-1 flex flex-col justify-start">
            <ActiveGame
              playId={activePlayId}
              mode={activeGameMode}
              levelId={selectedLevel}
              state={state}
              onToggleHard={(wordEn) => {
                updateStateAndPersist((prev) => {
                  const wordStates = { ...prev.wordStates };
                  const existing = wordStates[wordEn];
                  const ws = existing ? { ...existing } : {
                    lastSeen: null,
                    errors: 0,
                    streak: 0,
                    mastered: false,
                    hard: false,
                  };
                  ws.hard = !ws.hard;
                  wordStates[wordEn] = ws;
                  return { ...prev, wordStates };
                });
              }}
              onSaveProgress={handleSaveProgress}
              onComplete={handleCompleteSession}
              onPause={handleGoToHome}
              onBack={handlePopHistory}
              sessionWordsToUse={sessionWordsToUse}
            />
          </div>
        )}

        {/* SCREEN 4: RESULTS SCREEN */}
        {currentScreen === 'complete' && (
          <div className="animate-[fadeIn_0.35s_ease-out]">
            <CompletionScreen
              errors={currentSessionErrors}
              total={currentSessionSize}
              playTitle={activePlayMeta.title}
              onAgain={handleAgain}
              onNext={handleNext}
              onHome={handleGoToHome}
              onFastTest={() => {
                setFastTestKey(prev => prev + 1);
                navigateToScreen('fastTest');
              }}
            />
          </div>
        )}

        {/* SCREEN 5: FAST TEST SCREEN */}
        {currentScreen === 'fastTest' && (
          <div className="animate-[fadeIn_0.35s_ease-out]">
            <FastTest
              key={fastTestKey}
              words={completedWords}
              onHome={handleGoToHome}
              onRetry={() => {
                setFastTestKey(prev => prev + 1);
              }}
            />
          </div>
        )}

      </main>

      {/* GLOBAL DIA-LOG MODAL COMPONENT */}
      {showRulesModal && (
        <div 
          onClick={() => setShowRulesModal(false)}
          className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
          id="globalRulesModalNode"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 relative animate-[modalIn_0.3s_cubic-bezier(0.34,1.56,0.64,1)]"
          >
            <button 
              onClick={() => setShowRulesModal(false)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-full w-7 h-7 flex items-center justify-center font-bold text-base cursor-pointer"
            >
              &times;
            </button>
            <h3 className="font-black text-[#003366] text-sm sm:text-base mb-1.5 uppercase tracking-wide pr-8">
              {activePlayMeta.title} - RULES
            </h3>
            
            <div className="h-px bg-slate-200 my-3" />

            <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed text-justify">
              {activePlayMeta.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-1.5 list-none">
                  <span className="text-[#e87722] font-black text-sm">&#10003;</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

    </div>
  );
}
export { defaultState };
