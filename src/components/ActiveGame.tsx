import React, { useState, useEffect, useRef } from 'react';
import { 
  Volume2, 
  FastForward, 
  HelpCircle, 
  ArrowLeft, 
  Play, 
  Pause, 
  Award, 
  Compass, 
  Dumbbell, 
  Star 
} from 'lucide-react';
import { Word, AppState } from '../types';
import { WORDS } from '../data/words';
import { WORDS_MMA2 } from '../data/words_mma2';
import { WORDS_MMA3 } from '../data/words_mma3';
import { WORDS_MMA4 } from '../data/words_mma4';
import { SCENARIOS, Scenario } from '../utils/scenarios';
import { shuffleArray, getSrsReviewWords, getAdaptiveMixedWords } from '../utils/srs';
import { getKeywordsForPlay9 } from '../utils/play9Keywords';
import { getAmericanIPA } from '../utils/ipa';
import PenaltyScreen from './PenaltyScreen';

interface ActiveGameProps {
  playId: string;
  mode: 'game' | 'hard' | 'errors' | 'test';
  levelId: number;
  state: AppState;
  onComplete: (errors: number, total: number, queue: Word[]) => void;
  onPause: () => void;
  onBack: () => void;
  onToggleHard: (wordEn: string) => void;
  onSaveProgress: (wordEn: string, correct: boolean) => void;
  sessionWordsToUse: Word[] | null;
}

export default function ActiveGame({
  playId,
  mode,
  levelId,
  state,
  onComplete,
  onPause,
  onBack,
  onToggleHard,
  onSaveProgress,
  sessionWordsToUse
 }: ActiveGameProps) {
  const selectedModule = state.selectedModule || 'mma1';
  let BASE_WORDS = WORDS;
  if (selectedModule === 'mma2') {
    BASE_WORDS = WORDS_MMA2;
  } else if (selectedModule === 'mma3') {
    BASE_WORDS = WORDS_MMA3;
  } else if (selectedModule === 'mma4') {
    BASE_WORDS = WORDS_MMA4;
  }
  const ALL_WORDS = [...BASE_WORDS, ...(state.customWords || [])];

  const [queue, setQueue] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isTestMode = mode === 'test' || playId === 'play10';
  const [step, setStep] = useState<'learn' | 'write' | 'penalty'>(isTestMode ? 'write' : 'learn');
  const [sessionErrors, setSessionErrors] = useState(0);
  const [currentWordErrorCount, setCurrentWordErrorCount] = useState(0);
  
  // Custom states for Play 3 (Sentences Audio)
  const [speechRate, setSpeechRate] = useState(1.0);
  const [speakCount, setSpeakCount] = useState(0);
  const [audioProgressBar, setAudioProgressBar] = useState(0);

  // States for Play 2 auto-listening sequence
  const [play2ListenCount, setPlay2ListenCount] = useState(0);
  const [play2Revealed, setPlay2Revealed] = useState(false);
  const [play2SecondSpeakDone, setPlay2SecondSpeakDone] = useState(false);
  
  // States for Play 4 audio speak tracking count
  const [p4ListenCount, setP4ListenCount] = useState(0);
  
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  // TextInput value
  const [userVal, setUserVal] = useState('');
  const [verifyFeedback, setVerifyFeedback] = useState<string | null>(null);
  const [verifyIsCorrect, setVerifyIsCorrect] = useState<boolean | null>(null);

  // States for Play 7 (Scenic Multiple choices)
  const [choices, setChoices] = useState<string[]>([]);
  const [scenCorrectChosen, setScenCorrectChosen] = useState<boolean | null>(null);
  const [scenSelectedBtn, setScenSelectedBtn] = useState<string | null>(null);

  // Play 9 Workout matches
  const [workoutChoices, setWorkoutChoices] = useState<string[]>([]);
  const [workoutFeedback, setWorkoutFeedback] = useState<string | null>(null);
  const [workoutIsCorrect, setWorkoutIsCorrect] = useState<boolean | null>(null);
  const [workoutSelectedBtn, setWorkoutSelectedBtn] = useState<string | null>(null);

  // States for Play 9 Translation
  const [play9Attempts, setPlay9Attempts] = useState(3);
  const [p9Keywords, setP9Keywords] = useState<{ en: string; es: string }[]>([]);

  // Double trigger control
  const [inputDisabled, setInputDisabled] = useState(false);

  // Fetch words queue
  useEffect(() => {
    let list: Word[] = [];

    if (sessionWordsToUse && sessionWordsToUse.length > 0) {
      list = [...sessionWordsToUse];
    } else if (mode === 'hard') {
      // Load all marked hard words directly from full dictionary
      list = ALL_WORDS.filter((w) => state.wordStates[w.en]?.hard);
    } else if (mode === 'errors') {
      // Load all discrepancy/corrected words directly from error log
      list = ALL_WORDS.filter((w) => state.errorWords.includes(w.en));
    } else if (playId === 'play8') {
      // Career Progressive levels
      let maxLimit = 18;
      if (selectedModule === 'mma2') {
        if (levelId === 1) maxLimit = 12;
        if (levelId === 2) maxLimit = 24;
        if (levelId === 3) maxLimit = 48;
        if (levelId === 4) maxLimit = 96;
        if (levelId === 5) maxLimit = 120;
      } else if (selectedModule === 'mma3') {
        if (levelId === 1) maxLimit = 8;
        if (levelId === 2) maxLimit = 16;
        if (levelId === 3) maxLimit = 32;
        if (levelId === 4) maxLimit = 64;
        if (levelId === 5) maxLimit = 80;
      } else if (selectedModule === 'mma4') {
        if (levelId === 1) maxLimit = 20;
        if (levelId === 2) maxLimit = 40;
        if (levelId === 3) maxLimit = 80;
        if (levelId === 4) maxLimit = 160;
        if (levelId === 5) maxLimit = 200;
      } else {
        if (levelId === 1) maxLimit = 18;
        if (levelId === 2) maxLimit = 36;
        if (levelId === 3) maxLimit = 72;
        if (levelId === 4) maxLimit = 142;
        if (levelId === 5) maxLimit = 180;
      }

      list = BASE_WORDS.slice(0, maxLimit);
      
      // OPTIMIZACIÓN: Skip mastered words (streak >= 10)
      list = list.filter((w) => {
        const itemState = state.wordStates[w.en];
        return !(itemState && (itemState.streak >= 10 || itemState.mastered));
      });

      if (list.length === 0) {
        alert('¡Increíble! Has dominado todas las palabras para este rango de carrera. Cargando lista general para repaso.');
        list = BASE_WORDS.slice(0, maxLimit);
      }
    } else if (playId === 'play5') {
      // SRS review
      list = getSrsReviewWords(ALL_WORDS, state.wordStates);
      if (list.length === 0) {
        alert('¡Al día con el repaso Spaced Repetition (SRS)! Práctica libre con 9 de repaso.');
        list = shuffleArray(ALL_WORDS).slice(0, 9);
      }
    } else if (playId === 'play6') {
      // Dojo weighted selection
      list = getAdaptiveMixedWords(ALL_WORDS, state.wordStates, 9);
    } else {
      // General modes
      let countNum = playId === 'play1' ? 4 : 9;
      if (playId === 'play10') {
        countNum = levelId === 2 ? 15 : 9;
      }
      list = shuffleArray([...ALL_WORDS]).slice(0, countNum);
    }

    // Safety validation checks when NOT repeating
    if (!sessionWordsToUse) {
      if (mode === 'hard' && list.length === 0) {
        alert('No hay palabras marcadas.');
        onBack();
        return;
      }
      if (mode === 'errors' && list.length === 0) {
        alert('¡Bitácora libre de errores de escritura! Juega modos normales para registrar discrepancias.');
        onBack();
        return;
      }
    }

    // Standard shuffle & setup
    const shuffled = shuffleArray(list);
    setQueue(shuffled);
    setCurrentIndex(0);
    const isTest = mode === 'test' || playId === 'play10';
    setStep(isTest ? 'write' : 'learn');
    setSessionErrors(0);
    setCurrentWordErrorCount(0);
    setAudioProgressBar(0);
    setSpeechRate(1.0);
    setSpeakCount(0);
    setP4ListenCount(0);
    setPlay9Attempts(3);
  }, [playId, mode, levelId, sessionWordsToUse]);

  const currentWord = queue[currentIndex];

  const activeWordRef = useRef<string>('');

  // Load voices & speak guidance
  const speakWordText = (text: string, rate: number = 1.0, onEndCallback?: () => void) => {
    if (!window.speechSynthesis) {
      if (onEndCallback) onEndCallback();
      return;
    }
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const usVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Female'))
                 || voices.find(v => v.lang === 'en-US')
                 || voices.find(v => v.lang.startsWith('en'))
                 || voices[0];
    if (usVoice) utterance.voice = usVoice;
    utterance.rate = rate;

    // Simulate audio playback timeline triggers
    setAudioProgressBar(0);
    let interval: NodeJS.Timeout;
    let elapsed = 0;
    let hasFinished = false;

    const handleSpeechFinished = () => {
      if (hasFinished) return;
      hasFinished = true;
      clearInterval(interval);
      clearTimeout(safetyTimeout);
      setAudioProgressBar(100);
      if (onEndCallback) {
        onEndCallback();
      }
    };

    utterance.onstart = () => {
      interval = setInterval(() => {
        elapsed += 10;
        setAudioProgressBar(Math.min(100, Math.floor((elapsed / 2000) * 100)));
      }, 200);
    };

    utterance.onend = () => {
      handleSpeechFinished();
    };

    utterance.onerror = (event) => {
      console.warn("SpeechSynthesis error handled gracefully:", event);
      handleSpeechFinished();
    };

    // 5 seconds safety fallback to avoid any system-level TTS freezes
    const safetyTimeout = setTimeout(() => {
      console.log("SpeechSynthesis safety fallback triggered after 5s.");
      handleSpeechFinished();
    }, 5000);

    window.speechSynthesis.speak(utterance);
    setSpeakCount((prev) => prev + 1);
  };

  const startPlay2Sequence = (word: Word) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    
    activeWordRef.current = word.en;
    setPlay2ListenCount(1);
    setPlay2Revealed(false);
    setPlay2SecondSpeakDone(false);

    speakWordText(word.en, 1.0, () => {
      if (!isMounted.current || activeWordRef.current !== word.en || step !== 'learn') return;
      setTimeout(() => {
        if (!isMounted.current || activeWordRef.current !== word.en || step !== 'learn') return;
        setPlay2ListenCount(2);
        speakWordText(word.en, 1.0, () => {
          if (!isMounted.current || activeWordRef.current !== word.en || step !== 'learn') return;
          setTimeout(() => {
            if (!isMounted.current || activeWordRef.current !== word.en || step !== 'learn') return;
            setPlay2ListenCount(3);
            speakWordText(word.en, 1.0, () => {
              if (!isMounted.current || activeWordRef.current !== word.en || step !== 'learn') return;
              setTimeout(() => {
                if (!isMounted.current || activeWordRef.current !== word.en || step !== 'learn') return;
                setPlay2Revealed(true);
              }, 1000);
            });
          }, 1000);
        });
      }, 1000);
    });
  };

  // Play7 Scenario choices shuffler
  useEffect(() => {
    if (playId === 'play7') {
      // Locate corresponding Scenario
      const scen = SCENARIOS.find((s) => s.id === (currentIndex % 10) + 1) || SCENARIOS[0];
      const allChoices = mode === 'test'
        ? shuffleArray([scen.scenarioText, ...scen.enDistractors])
        : shuffleArray([scen.esScenarioText, ...scen.esDistractors]);
      setChoices(allChoices);
      setScenCorrectChosen(null);
      setScenSelectedBtn(null);
    }
  }, [playId, currentIndex, mode]);

  // Play9 Keywords generator (selects 4 keywords from the current sentence)
  useEffect(() => {
    if (playId === 'play9' && currentWord) {
      const keywords = getKeywordsForPlay9(currentWord);
      setP9Keywords(shuffleArray(keywords));
      setPlay9Attempts(3);
    }
  }, [playId, currentWord, currentIndex]);

  // Automatic Audio Triggers on Mount/Change
  useEffect(() => {
    if (!currentWord) return;

    if (playId === 'play2') {
      if (step === 'learn') {
        startPlay2Sequence(currentWord);
      } else {
        setPlay2ListenCount(0);
        setPlay2Revealed(false);
        setPlay2SecondSpeakDone(false);
      }
    } else if (playId === 'play3') {
      speakWordText(currentWord.ctx, 1.0);
    }
    
    // Reset p4ListenCount when word changes or we set step back
    if (step === 'learn') {
      setP4ListenCount(0);
    }
  }, [currentWord, step]);

  if (!currentWord && playId !== 'play7') {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500">
        <Star size={44} className="text-[#e87722] animate-spin mb-4" />
        <p className="font-extrabold text-[#003366]">EVALUATING SESSIONS DATA...</p>
      </div>
    );
  }

  // Handle Scenario Verification (Play 7)
  const handleScenarioChoice = (choice: string) => {
    if (scenCorrectChosen !== null) return; // debounce
    const scen = SCENARIOS.find((s) => s.id === (currentIndex % 10) + 1) || SCENARIOS[0];
    
    setScenSelectedBtn(choice);

    const isCorrect = mode === 'test' ? (choice === scen.scenarioText) : (choice === scen.esScenarioText);

    if (isCorrect) {
      setScenCorrectChosen(true);
      setTimeout(() => {
        advanceNextStage();
      }, 1200);
    } else {
      setScenCorrectChosen(false);
      setSessionErrors((prev) => prev + 1);
      
      // Delay written penalty drill sequence for incorrect choices
      setTimeout(() => {
        setStep('penalty');
        setCurrentWordErrorCount(1);
      }, 1200);
    }
  };

  // Handle Workout Verification (Play 9)
  const handleWorkoutChoice = (choice: string) => {
    if (workoutIsCorrect !== null) return;
    setWorkoutSelectedBtn(choice);

    if (choice === currentWord.en) {
      setWorkoutIsCorrect(true);
      setWorkoutFeedback('✓ ACCURATE SELECTION! STREAK BOOSTED.');
      onSaveProgress(currentWord.en, true);

      setTimeout(() => {
        advanceNextStage();
      }, 1250);
    } else {
      setWorkoutIsCorrect(false);
      setWorkoutFeedback('✗ FAILING CHANNELS! WRITTEN RE-DRILL PENDING.');
      setSessionErrors((prev) => prev + 1);
      onSaveProgress(currentWord.en, false);

      setTimeout(() => {
        setStep('penalty');
        setCurrentWordErrorCount(1);
      }, 1300);
    }
  };

  // Standard Learn & Write validation
  const handleLearnClick = () => {
    setStep('write');
    setTimeout(() => {
      const inp = document.getElementById('writeWordInputNode');
      if (inp) {
        inp.focus();
        inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleVerifyWritten = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (inputDisabled) return;

    if (playId === 'play9') {
      const trimmedVal = userVal.trim();
      if (!trimmedVal) return;

      setInputDisabled(true);

      const normalizeTranslation = (text: string) => {
        return text
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "") // remove accents
          .replace(/[^a-z0-9 ]/g, "") // remove non-alphanumeric chars
          .trim();
      };

      const isMatch = normalizeTranslation(trimmedVal) === normalizeTranslation(currentWord.ctxEs);

      if (isMatch) {
        setVerifyIsCorrect(true);
        setVerifyFeedback('✓ ¡CUMPLIMIENTO DE TRADUCCIÓN CORRECTO!');
        onSaveProgress(currentWord.en, true);

        setTimeout(() => {
          setUserVal('');
          setVerifyFeedback(null);
          setVerifyIsCorrect(null);
          setInputDisabled(false);
          setPlay9Attempts(3);
          advanceNextStage();
        }, 1200);
      } else {
        const nextAttempts = play9Attempts - 1;
        setPlay9Attempts(nextAttempts);

        if (nextAttempts > 0) {
          // Keep on spelling/translation view with reduced attempt count
          setVerifyIsCorrect(false);
          const attPlural = nextAttempts === 1 ? 'INTENTO REGRESIVO' : 'INTENTOS REGRESIVOS';
          setVerifyFeedback(`✗ TRADUCCIÓN INCORRECTA. TE QUEDA(N) ${nextAttempts} ${attPlural}.`);
          setInputDisabled(false);
        } else {
          // No attempts left, log discrepancy and prompt penalty sequence
          setVerifyIsCorrect(false);
          setVerifyFeedback('✗ INTENTOS AGOTADOS! REGISTRANDO DISCREPANCIA...');
          setSessionErrors((prev) => prev + 1);
          setCurrentWordErrorCount(1);
          onSaveProgress(currentWord.en, false);

          setTimeout(() => {
            setUserVal('');
            setVerifyFeedback(null);
            setVerifyIsCorrect(null);
            setInputDisabled(false);
            setPlay9Attempts(3); // reset countdown
            setStep('penalty');
          }, 1500);
        }
      }
      return;
    }

    const formattedVal = userVal.trim().toUpperCase();
    if (!formattedVal) return;

    setInputDisabled(true);

    if (formattedVal === currentWord.en.toUpperCase()) {
      setVerifyIsCorrect(true);
      setVerifyFeedback('✓ CORRECT WRITE-UP COMPLIED!');
      onSaveProgress(currentWord.en, true);

      setTimeout(() => {
        setUserVal('');
        setVerifyFeedback(null);
        setVerifyIsCorrect(null);
        setInputDisabled(false);
        advanceNextStage();
      }, 800);
    } else {
      setVerifyIsCorrect(false);
      setVerifyFeedback('✗ INCORRECT ENTRY! DISCREPANCY LOGGED.');
      setSessionErrors((prev) => prev + 1);
      setCurrentWordErrorCount(1);
      onSaveProgress(currentWord.en, false);

      setTimeout(() => {
        setUserVal('');
        setVerifyFeedback(null);
        setVerifyIsCorrect(null);
        setInputDisabled(false);
        setStep('penalty');
      }, 1000);
    }
  };

  const handleCorrectRemediation = () => {
    // Remediation completed! Loop them back to spelling phase or reset multiple choice
    if (playId === 'play7') {
      setScenCorrectChosen(null);
      setScenSelectedBtn(null);
      setStep('learn');
    } else {
      if (playId === 'play9') {
        setPlay9Attempts(3);
      }
      setStep('write');
      setTimeout(() => {
        const inp = document.getElementById('writeWordInputNode');
        if (inp) {
          inp.focus();
          inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
    setCurrentWordErrorCount(0);
  };

  const handleTrackPenaltyError = () => {
    // Adds +1 error tracking attempts under penalty card
    setSessionErrors((prev) => prev + 1);
    setCurrentWordErrorCount((prev) => prev + 1);
  };

  const advanceNextStage = () => {
    const nextIdx = currentIndex + 1;
    const totalQueueLength = playId === 'play7' ? 10 : queue.length;

    if (nextIdx < totalQueueLength) {
      setCurrentIndex(nextIdx);
      const isTest = mode === 'test' || playId === 'play10';
      setStep(isTest ? 'write' : 'learn');
      setCurrentWordErrorCount(0);
      setAudioProgressBar(0);
      setSpeechRate(1.0);
      setSpeakCount(0);
      setP4ListenCount(0);
    } else {
      onComplete(sessionErrors, totalQueueLength, queue);
    }
  };

  // Helper values
  const totalItems = playId === 'play7' ? 10 : queue.length;
  const isMastered = state.wordStates[currentWord?.en]?.hard || false;

  return (
    <div className="space-y-4 max-w-md mx-auto" id="screenActiveSessions">
      {/* Active Header Row */}
      <div className="flex justify-between items-center bg-white p-3 border border-slate-200 rounded-xl shadow-sm gap-2">
        <button
          onClick={onPause}
          className="py-1 px-3 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-bold text-xs cursor-pointer active:scale-95 transition-all"
        >
          ⏸️ PAUSE
        </button>

        <div className="flex-1 text-center space-y-1">
          <div className="text-slate-500 font-extrabold text-[10px] uppercase tracking-wider">
            Progreso de Sesión
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="font-extrabold text-xs text-[#003366]">
              {currentIndex + 1} / {totalItems}
            </span>
            <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#e87722]"
                style={{ width: `${((currentIndex) / totalItems) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={onBack}
          className="py-1 px-3 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-bold text-xs cursor-pointer active:scale-95 transition-all"
        >
          BACK
        </button>
      </div>

      {/* RENDER STAGES SENSORS */}

      {/* PLAY 7: HANGAR SCENARIOS */}
      {playId === 'play7' && (
        step === 'penalty' ? (
          <PenaltyScreen
            word={{
              num: 0,
              en: SCENARIOS[currentIndex % SCENARIOS.length].scenarioText,
              es: 'Escenario Técnico',
              ctx: SCENARIOS[currentIndex % SCENARIOS.length].scenarioText,
              ctxEs: SCENARIOS[currentIndex % SCENARIOS.length].esScenarioText
            }}
            playId={playId}
            mode={mode}
            onCorrectRemediation={handleCorrectRemediation}
            onTrackPenaltyError={handleTrackPenaltyError}
          />
        ) : (
          <div className="bg-white border-2 border-[#e87722] rounded-2xl p-6 shadow-md space-y-5" id="play7Scenario">
            <div className="text-center">
              <span className="text-[10px] font-black tracking-widest text-[#e87722] uppercase font-mono block mb-1">
                Hangar Incident Report #{currentIndex + 1}
              </span>
              <h3 className="text-xs sm:text-sm font-black text-[#003366] max-w-xs mx-auto leading-normal uppercase">
                {mode === 'test'
                  ? SCENARIOS[currentIndex % SCENARIOS.length].esScenarioText
                  : SCENARIOS[currentIndex % SCENARIOS.length].scenarioText}
              </h3>
              {/* Solo se muestra la oración de consulta para evitar copiar */}
            </div>

            <div className="h-px bg-slate-200" />

            {/* Multiple choice selections layout */}
            <div className="space-y-2">
              {choices.map((choice) => {
                let btnStyle = 'border-slate-300 bg-white text-[#003366] hover:bg-slate-50';
                const correctAns = mode === 'test'
                  ? SCENARIOS[currentIndex % SCENARIOS.length].scenarioText
                  : SCENARIOS[currentIndex % SCENARIOS.length].esScenarioText;

                if (scenCorrectChosen !== null && choice === correctAns) {
                  btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-800 font-black';
                } else if (scenCorrectChosen === false && choice === scenSelectedBtn) {
                  btnStyle = 'border-red-600 bg-red-50 text-red-800 font-black';
                }

                return (
                  <button
                    key={choice}
                    disabled={scenCorrectChosen !== null}
                    onClick={() => handleScenarioChoice(choice)}
                    className={`w-full p-3.5 border rounded-xl text-left font-bold text-xs sm:text-sm transition-colors cursor-pointer flex justify-between items-center ${btnStyle}`}
                  >
                    <span className="leading-snug">{choice}</span>
                    <Compass size={14} className="opacity-40 shrink-0 ml-2" />
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}

      {/* OTHER PLAYS */}
      {playId !== 'play7' && (
        <>
          {step === 'learn' && (
            <div className="bg-white border-2 border-[#e87722] rounded-2xl p-6 shadow-md space-y-6" id="stageLearn">
              {playId === 'play9' ? (
                // Custom Play 9 Learn View Layout
                <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]" id="play9LearnBox">
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-black tracking-widest text-[#e87722] uppercase font-mono bg-[#fff3e0] px-2 py-0.5 rounded-full inline-block">
                      AMM (AIRCRAFT MAINTENANCE MANUAL) CONTEXT:
                    </span>
                    <p className="text-sm sm:text-base font-extrabold tracking-tight text-[#003366] leading-relaxed text-center font-mono uppercase bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm mt-2">
                      {currentWord.ctx}
                    </p>
                  </div>

                  {/* 4 Keywords */}
                  <div className="space-y-3" id="play9KeywordsSection">
                    <div className="text-center">
                      <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase font-mono bg-slate-100 px-3 py-1 rounded-full inline-block border border-slate-200">
                        🛠️ {selectedModule === 'mma4' ? 'MMA 4: SISTEMAS' : (selectedModule === 'mma3' ? 'MMA 3: SEGURIDAD' : (selectedModule === 'mma2' ? 'MMA 2: ESTADOS' : 'MMA 1: VERBOS'))} VOCABULARY: 4 KEYWORDS
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {p9Keywords.map((kw) => (
                        <div key={kw.en} className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-3 text-center shadow-sm hover:border-[#e87722] transition-colors">
                          <div className="font-extrabold text-[#003366] text-xs uppercase font-mono tracking-wider">
                            {kw.en}
                          </div>
                          <div className="text-[11px] font-bold text-slate-500 mt-1 uppercase">
                            {kw.es}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learn Trigger Button */}
                  <button
                    onClick={handleLearnClick}
                    className="w-full flex items-center justify-center gap-1 py-3.5 bg-[#e87722] hover:bg-[#d0681a] text-white font-black text-sm uppercase rounded-xl cursor-pointer shadow-md transition-colors"
                  >
                    LEARN &rarr;
                  </button>
                </div>
              ) : (
                // Existing standard plays
                <>
                  {/* Main uppercase targeted word */}
                  {playId === 'play2' && !play2Revealed ? (
                    <div className="text-center space-y-4 py-8 bg-[#fffcf9] border border-amber-250 rounded-2xl animate-[fadeIn_0.3s_ease-out]" id="play2AutoListenBox">
                      <div className="flex justify-center items-center gap-2">
                        <div className="p-4 bg-amber-50 rounded-full text-[#e87722] border border-amber-100 flex items-center justify-center shadow-inner animate-[pulse_1.5s_infinite]">
                          <Volume2 size={32} className="animate-bounce" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black tracking-widest text-[#e87722] uppercase">
                          LISTEN 3 TIMES
                        </p>
                        <div className="flex justify-center items-center gap-2 mt-1">
                          <span className="px-5 py-1.5 bg-[#e87722] text-white font-black text-sm rounded-full shadow-md tracking-widest">
                            {play2ListenCount}/3
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 italic px-4">
                        Escuchando pronunciación técnica automáticamente...
                      </p>
                    </div>
                  ) : playId === 'play4' ? (
                    <div className="text-center space-y-3 animate-[fadeIn_0.3s_ease-out]" id="play4LearnBox">
                      <span className="text-[9px] font-black tracking-widest text-[#e87722] uppercase font-mono bg-[#fff3e0] px-2 py-0.5 rounded-full inline-block">
                        A2 Aviation Vocabulary
                      </span>
                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => {
                            speakWordText(currentWord.en, 1.0);
                            setP4ListenCount((prev) => prev + 1);
                          }}
                          className="inline-flex flex-col items-center gap-1.5 px-6 py-4 bg-[#eaf4ff] hover:bg-[#d4e9ff] border-2 border-dashed border-[#003366] text-[#003366] rounded-2xl hover:scale-[1.01] active:scale-[0.98] transition-all cursor-pointer shadow-sm select-none"
                        >
                          <div className="flex items-center gap-2">
                            <Volume2 size={24} className="text-[#003366] shrink-0 animate-bounce" />
                            <span className="text-2xl font-black uppercase tracking-wide">
                              {currentWord.en}
                            </span>
                          </div>
                          <span className="text-[13px] font-mono font-bold text-[#e87722]">
                            {getAmericanIPA(currentWord.en)}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest leading-none border-t border-slate-300/65 pt-1.5 w-full">
                            ({currentWord.es})
                          </span>
                        </button>
                      </div>
                      <div className="flex justify-center items-center gap-1.5 mt-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          AUDIO PLAYED:
                        </span>
                        <span className={`px-2.5 py-0.5 font-extrabold text-[11px] rounded-full text-white shadow-sm ${p4ListenCount >= 3 ? 'bg-emerald-600' : 'bg-[#e87722]'}`}>
                          {p4ListenCount}/3
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-2 animate-[fadeIn_0.3s_ease-out]" id="learnTargetWordBox">
                      <span className="text-[9px] font-black tracking-widest text-[#e87722] uppercase font-mono bg-[#fff3e0] px-2 py-0.5 rounded-full inline-block font-sans">
                        A2 Aviation Vocabulary
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-3xl font-extrabold tracking-tight text-[#003366] uppercase" id="learnTargetWordEn">
                          {currentWord.en}
                        </h3>
                        <p className="text-sm font-mono font-bold text-[#e87722]" id="learnTargetWordIpa">
                          {getAmericanIPA(currentWord.en)}
                        </p>
                        <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest" id="learnTargetWord">
                          {currentWord.es}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="h-px bg-slate-200" />

                  {/* Sentences context rendering */}
                  <div className="space-y-2 bg-slate-50 p-4 border border-slate-200 rounded-xl">
                    <span className="text-[9px] font-extrabold text-slate-400 block tracking-wider uppercase text-center">
                      AMM (Aircraft Maintenance Manual) Context:
                    </span>
                    {playId === 'play4' ? (
                      p4ListenCount < 3 ? (
                        <div className="space-y-2 text-center py-4 px-2 bg-slate-100 border border-slate-200 rounded-lg relative overflow-hidden">
                          <div className="text-xs font-semibold tracking-tight leading-relaxed font-mono blur-[4px] select-none opacity-20">
                            {currentWord.ctx}
                          </div>
                          <div className="text-[11px] sm:text-xs text-slate-500 leading-normal italic blur-[4px] select-none opacity-20">
                            {currentWord.ctxEs}
                          </div>
                          <div className="absolute inset-0 bg-slate-100/60 flex flex-col items-center justify-center gap-1 p-2">
                            <span className="text-[10px] font-black text-[#e87722] uppercase tracking-wider bg-orange-50 px-2.5 py-1 rounded-full border border-orange-150">
                              🔒 ORACIÓN OCULTA
                            </span>
                            <p className="text-[9px] text-[#003366] font-bold leading-normal max-w-xs uppercase">
                              Escuchá el audio {3 - p4ListenCount} {3 - p4ListenCount === 1 ? 'vez más' : 'veces más'} para descifrar el manual técnico
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1 animate-[fadeIn_0.35s_ease-out]">
                          <div className="flex justify-center mb-1 bg-emerald-50 text-emerald-800 text-[9px] font-black uppercase px-2 py-0.5 rounded-full border border-emerald-200 max-w-fit mx-auto select-none">
                            ✓ ORACIÓN DESTRABADA
                          </div>
                          <p className="text-xs sm:text-sm font-bold tracking-tight text-[#1e293b] leading-relaxed text-center font-mono">
                            {currentWord.ctx}
                          </p>
                          <p className="text-[11px] sm:text-xs text-slate-500 text-center leading-normal italic font-semibold">
                            {currentWord.ctxEs}
                          </p>
                        </div>
                      )
                    ) : (
                      <>
                        <p className="text-xs sm:text-sm font-semibold tracking-tight text-[#1e293b] leading-relaxed text-center font-mono">
                          {currentWord.ctx}
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-500 text-center leading-normal italic font-semibold">
                          {currentWord.ctxEs}
                        </p>
                      </>
                    )}

                    {/* Progress bar of sentence speech for Play 3 */}
                    {playId === 'play3' && (
                      <div className="space-y-1 pt-1">
                        <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[#e87722] to-amber-400 transition-all duration-300" 
                            style={{ width: `${audioProgressBar}%` }}
                          />
                        </div>
                        <div className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-widest">
                          Audio Timeline Monitor
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Speaker detail */}
                  {playId !== 'play4' && (
                    <div className="flex flex-col items-center gap-2 pt-1">
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() => {
                            speakWordText(playId === 'play3' ? currentWord.ctx : currentWord.en, speechRate);
                            if (playId === 'play2') {
                              setPlay2SecondSpeakDone(true);
                            }
                          }}
                          className={`flex items-center gap-1.5 py-2 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            playId === 'play2' && play2Revealed && !play2SecondSpeakDone
                              ? 'border-[#e87722] animate-border-blink-orange scale-102 shadow-md text-[#e87722] bg-[#fffcf9] font-black'
                              : 'border-slate-300 bg-white hover:bg-slate-50 text-[#003366]'
                          }`}
                        >
                          <Volume2 size={14} /> AUDIO SPEAK
                        </button>

                        {/* Speech speed accelerator widget only in Play 3 sentence trials after 2 triggers */}
                        {playId === 'play3' && speakCount >= 1 && (
                          <button
                            onClick={() => setSpeechRate(speechRate === 1.0 ? 0.6 : 1.0)}
                            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg border text-[10px] font-black transition-all cursor-pointer ${
                              speechRate === 0.6
                                ? 'border-[#e87722] bg-[#fff3e0] text-[#e87722]'
                                : 'border-slate-300 bg-white text-slate-500'
                            }`}
                          >
                            <FastForward size={11} /> {speechRate === 0.6 ? '0.6x LENTO' : '1.0x NORMAL'}
                          </button>
                        )}
                      </div>

                      {/* Phonetic Pronunciation Badge */}
                      {playId !== 'play3' && playId !== 'play7' && playId !== 'play9' && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200/60 rounded-full text-[10px] font-bold text-slate-500 select-all" title="American English IPA Pronunciation">
                          US IPA: <span className="text-[#003366] font-mono tracking-wide text-[11px]">{getAmericanIPA(currentWord.en)}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    onClick={handleLearnClick}
                    disabled={(playId === 'play2' && !play2SecondSpeakDone) || (playId === 'play4' && p4ListenCount < 3)}
                    className={`w-full flex items-center justify-center gap-1 py-3.5 rounded-xl font-black text-sm text-white uppercase shadow-md transition-colors ${
                      (playId === 'play2' && !play2SecondSpeakDone) || (playId === 'play4' && p4ListenCount < 3)
                        ? 'bg-slate-300 border border-slate-300 text-slate-400 cursor-not-allowed shadow-none'
                        : 'bg-[#e87722] hover:bg-[#d0681a] cursor-pointer'
                    }`}
                  >
                    {playId === 'play4' && p4ListenCount < 3 ? `ESCUCHAR DICTADOS (${p4ListenCount}/3)` : 'LEARN \u2192'}
                  </button>
                </>
              )}
            </div>
          )}

          {step === 'write' && (
            <div className="bg-white border-2 border-[#e87722] rounded-2xl p-6 shadow-md space-y-6" id="stageWrite">
              {/* Header cue of spelling target translation */}
              <div className="text-center flex flex-col items-center justify-center space-y-2">
                {playId === 'play9' ? (
                  <div className="space-y-3 w-full">
                    <span className="text-[10px] font-black tracking-widest text-[#e87722] uppercase font-mono block mb-1">
                      AMM (AIRCRAFT MAINTENANCE MANUAL) CONTEXT:
                    </span>
                    <p className="text-sm sm:text-base font-extrabold tracking-tight text-[#003366] leading-relaxed text-center font-mono uppercase bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
                      {currentWord.ctx}
                    </p>
                    {/* Countdown indicator badge */}
                    <div className="flex justify-center items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        INTENTOS PERMITIDOS:
                      </span>
                      <span className={`px-2.5 py-0.5 font-extrabold text-[11px] rounded-full text-white shadow-sm ${play9Attempts === 1 ? 'bg-red-500 animate-[pulse_1s_infinite]' : 'bg-emerald-600'}`}>
                        {play9Attempts}/3
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="text-[10px] font-black tracking-widest text-[#e87722] uppercase font-mono block mb-1">
                      MECÁNICO ESCRIBA RESPUESTA:
                    </span>
                    {playId === 'play4' ? (
                      <button
                        type="button"
                        onClick={() => speakWordText(currentWord.en, 1.0)}
                        className="inline-flex items-center gap-2 px-4 py-2 border border-dashed border-[#e87722] bg-orange-50 hover:bg-orange-100 text-[#e87722] rounded-xl font-extrabold text-sm sm:text-base cursor-pointer select-none transition-all active:scale-[0.98]"
                      >
                        <Volume2 size={16} className="text-[#e87722] shrink-0 animate-pulse" />
                        <span>{currentWord.es}</span>
                      </button>
                    ) : (
                      <h4 className="text-base sm:text-lg font-black text-[#003366]">
                        {currentWord.es}
                      </h4>
                    )}
                  </>
                )}
              </div>

              <div className="h-px bg-slate-200" />

              {/* Audio Dictation hint helpers if failed repeatedly */}
              {playId === 'play4' && currentWordErrorCount >= 2 && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center space-y-1">
                  <span className="font-extrabold text-[10px] text-blue-800 block">📝 DICTATION HELPER:</span>
                  <p className="text-xs font-mono text-[#003366] font-bold leading-normal">
                    {currentWord.ctx}
                  </p>
                </div>
              )}

              {/* Core write-up submission form */}
              <form onSubmit={handleVerifyWritten} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 text-center tracking-wide">
                    {playId === 'play9' ? 'ESCRIBA LA TRADUCCIÓN COMPLETA DE LA ORACIÓN EN ESPAÑOL:' : 'WRITE IN UPPERCASE ENGLISH:'}
                  </label>
                  <input
                    type="text"
                    id="writeWordInputNode"
                    value={userVal}
                    onChange={(e) => setUserVal(e.target.value)}
                    disabled={inputDisabled}
                    className={`w-full text-center p-3.5 border-3 border-slate-300 focus:border-[#e87722] rounded-xl font-extrabold text-base sm:text-lg text-[#001a33] focus:outline-none focus:ring-0 bg-white ${playId === 'play9' ? '' : 'uppercase'}`}
                    placeholder={playId === 'play9' ? "Escribe la traducción completa..." : "Escribe la palabra..."}
                    autoCapitalize={playId === 'play9' ? "sentences" : "characters"}
                    autoComplete="off"
                    autoCorrect="off"
                  />
                </div>

                {/* Difficult flag selector / Mark as Difficult toggle in between Input and Verify Compliance */}
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => onToggleHard(currentWord.en)}
                    className={`flex items-center justify-center gap-1.5 py-3 px-6 rounded-xl border transition-all text-xs font-black cursor-pointer w-full select-none ${
                      isMastered
                        ? 'border-amber-400 bg-amber-50 text-amber-800 hover:bg-amber-100 shadow-sm mr-0'
                        : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-600 mr-0'
                    }`}
                  >
                    💪 {isMastered ? 'PALABRA DIFÍCIL (MARCADA) / HARD' : 'MARCAR COMO DIFÍCIL / MARK HARD'}
                  </button>
                </div>

                {/* Feedback line */}
                {verifyFeedback && (
                  <div className={`p-2.5 rounded-lg text-xs font-black text-center border leading-normal ${verifyIsCorrect ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
                    {verifyFeedback}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inputDisabled}
                  className="w-full py-3.5 bg-[#003366] hover:bg-[#002244] disabled:opacity-50 text-white font-black text-sm uppercase rounded-xl cursor-pointer shadow-md transition-colors"
                >
                  VERIFY COMPLIANCE
                </button>
              </form>
            </div>
          )}

          {step === 'penalty' && (
            <PenaltyScreen
              word={currentWord}
              playId={playId}
              mode={mode}
              onCorrectRemediation={handleCorrectRemediation}
              onTrackPenaltyError={handleTrackPenaltyError}
            />
          )}
        </>
      )}

    </div>
  );
}
