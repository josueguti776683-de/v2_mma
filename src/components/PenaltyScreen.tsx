import React, { useState, useEffect, useRef } from 'react';
import { Volume2, ChevronRight } from 'lucide-react';
import { Word } from '../types';
import { getAmericanIPA } from '../utils/ipa';

interface PenaltyScreenProps {
  word: Word;
  mode: 'game' | 'hard' | 'errors' | 'test';
  playId: string;
  onCorrectRemediation: () => void;
  onTrackPenaltyError: () => void;
}

const PENALTY_MOTIVATORS = [
  "Every mistake is a repetition your brain needs. The best aviation technicians made thousands of errors in simulators before touching a real aircraft. You are in your simulator.",
  "This word resists you today. Tomorrow it will cost you less. And the day after tomorrow, almost nothing. Keep writing.",
  "Your fingers are learning a new language. Be patient with them, as you are patient with a hydraulic system that needs bleeding.",
  "The aircraft does not fly because it is light. It flies because it persists against gravity. Persist against this word.",
  "You are not slow. You are a technician learning technical English while working. That is not slowness, that is endurance."
];

export default function PenaltyScreen({
  word,
  mode,
  playId,
  onCorrectRemediation,
  onTrackPenaltyError,
}: PenaltyScreenProps) {
  const [attempts, setAttempts] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('');
  
  // State for Help activation to deploy full word
  const [isHelpActive, setIsHelpActive] = useState(false);
  
  // Repetitions counter (requires 3 consecutive perfect completions when word is fully complete)
  const [completedReps, setCompletedReps] = useState(0);

  // Tracks if the user has triggered an incorrect submission error
  const [isSubmittedIncorrect, setIsSubmittedIncorrect] = useState(false);

  // Play 9 specific audio listen tracking
  const [p9ListenCount, setP9ListenCount] = useState(0);

  // Pick motivator once upon component mount
  const motivatorRef = useRef('');
  if (!motivatorRef.current) {
    motivatorRef.current = PENALTY_MOTIVATORS[Math.floor(Math.random() * PENALTY_MOTIVATORS.length)];
  }

  // A word is complete if we are in test mode OR if attempts are 3 or greater OR if HELP is activated OR if playId is play7
  const isWordComplete = attempts >= 3 || mode === 'test' || isHelpActive || playId === 'play7';

  // Real-time prefix mismatch detection
  const target = (playId === 'play9') ? word.ctx.toUpperCase().trim() : word.en.toUpperCase().trim();
  const cleanInp = inputValue.toUpperCase().trim();

  // Robust comparison helper for sentences to ignore minor punctuation differences (colons, dots, commas, double spaces)
  const normalizeSentenceForMatch = (text: string) => {
    return text
      .toUpperCase()
      .replace(/[^A-Z0-9 ]/g, " ") // replace punctuation with spaces
      .replace(/\s+/g, " ")        // collapse multi-spaces
      .trim();
  };

  const isSentenceMode = playId === 'play7' || playId === 'play9';

  const isPrefixInvalid = isSentenceMode
    ? (normalizeSentenceForMatch(inputValue).length > 0 && !normalizeSentenceForMatch(target).startsWith(normalizeSentenceForMatch(inputValue)))
    : (cleanInp.length > 0 && !target.startsWith(cleanInp));

  // Red border starts blinking if it is "mal escrito" (either mismatched prefix or submitted incorrect)
  const isMalEscrito = (playId === 'play9' || playId === 'play7' || isWordComplete) && (isPrefixInvalid || isSubmittedIncorrect);

  // Handle Web Speech synthesis speak
  const speakTarget = () => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    
    // Play 3 and Play 9 speak complete sentence in penalty, while default speaks isolated word
    const speakText = ['play3', 'play9'].includes(playId) ? word.ctx : word.en;
    const utterance = new SpeechSynthesisUtterance(speakText);
    
    // Select US voice
    const voices = window.speechSynthesis.getVoices();
    const usVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Female'))
                 || voices.find(v => v.lang === 'en-US')
                 || voices.find(v => v.lang.startsWith('en'))
                 || voices[0];
    if (usVoice) utterance.voice = usVoice;
    
    window.speechSynthesis.speak(utterance);

    if (playId === 'play9') {
      setP9ListenCount((prev) => prev + 1);
    }
  };

  // Play TTS on mount
  useEffect(() => {
    speakTarget();
  }, [word, playId, attempts]);

  // Handle keyboard submissions
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmittedIncorrect(false);

    if (!cleanInp) return;

    const isMatch = isSentenceMode
      ? (normalizeSentenceForMatch(inputValue) === normalizeSentenceForMatch(target))
      : (cleanInp === target);

    if (isMatch) {
      if (playId === 'play9') {
        setFeedbackColor('text-emerald-700 bg-emerald-100 border-emerald-300');
        setFeedbackMsg('✓ REPARACIÓN TERMINADA! REGRESANDO A LA PRUEBA DE TRADUCCIÓN...');
        setInputValue('');
        setTimeout(() => {
          onCorrectRemediation();
        }, 1250);
      } else if (isWordComplete) {
        const nextRep = completedReps + 1;
        if (nextRep >= 3) {
          setCompletedReps(3);
          setFeedbackColor('text-emerald-700 bg-emerald-100 border-emerald-300');
          setFeedbackMsg('✓ REPARACIÓN MANUAL COMPLETADA! (3/3) - DISCREPANCIA RESUELTA.');
          setInputValue('');
          setTimeout(() => {
            onCorrectRemediation();
          }, 1250);
        } else {
          setCompletedReps(nextRep);
          setFeedbackColor('text-[#e87722] bg-[#fff3e0] border-[#ffe4d0]');
          setFeedbackMsg(`✓ ¡REP ${nextRep}/3 CORRECTA! SIGUE ESCRIBIENDO.`);
          setInputValue('');
        }
      } else {
        // Run/Game penalty under 3 attempts: single correct match ends discrepancy block
        setFeedbackColor('text-emerald-700 bg-emerald-100 border-emerald-300');
        setFeedbackMsg('✓ CORRECCIÓN CUMPLIDA! PUEDES VOLVER A LA COGNICIÓN.');
        setInputValue('');
        setTimeout(() => {
          onCorrectRemediation();
        }, 1200);
      }
    } else {
      // Mistake inside penalty session!
      onTrackPenaltyError(); // hooks up errors accumulation
      setAttempts((prev) => prev + 1);
      setIsSubmittedIncorrect(true);
      
      if (playId === 'play9') {
        setFeedbackColor('text-red-700 bg-red-100 border-red-300');
        setFeedbackMsg('✗ ORACIÓN INCORRECTA. REVISA TU COPIA Y ESCRIBE MANUALMENTE CON CUIDADO.');
      } else if (isWordComplete) {
        setCompletedReps(0); // drops completed reps back to 0 on mistake
        setFeedbackColor('text-red-700 bg-red-100 border-red-300');
        setFeedbackMsg('✗ INTENTO INCORRECTO. CONTEO REINICIADO (0/3). CORRIGE EL ERROR.');
      } else {
        setFeedbackColor('text-red-700 bg-red-100 border-red-300');
        setFeedbackMsg('✗ DISCREPANCIA RE-REGISTRADA! GUÍA PROGRESIVA AMPLIADA.');
      }
      setInputValue('');
    }
  };

  // Construct visual Progressive Hint strings according to design specs
  const getVisualHint = (): string => {
    if (mode === 'test') {
      if (isHelpActive) {
        return `[⚠️ MODO EVALUACIÓN: SE REQUIEREN 3 CONSECUTIVAS]\nAYUDA: ${target}`;
      }
      return '[⚠️ MODO EVALUACIÓN: SE REQUIEREN 3 CONSECUTIVAS]';
    }

    if (isHelpActive) {
      return `AYUDA: ${target}`;
    }

    if (attempts === 1) {
      // Try 1: underscores
      return target.split('').map(c => c === ' ' || c === '-' ? c : '_').join(' ');
    } else if (attempts === 2) {
      // Try 2: vowels revealed, consonants masked
      return target.split('').map(c => {
        if ('AEIOU'.includes(c) || c === ' ' || c === '-') {
          return c;
        }
        return '_';
      }).join(' ');
    } else {
      // Try 3+: full letters exposed
      return target;
    }
  };

  if (playId === 'play7') {
    return (
      <div className="bg-[#fef2f2] border-2 border-[#dc2626] rounded-2xl p-6 shadow-lg space-y-5 animate-[shake_0.5s]" id="play7WidgetPenalty">
        {/* Title */}
        <div className="text-center">
          <h3 className="text-base sm:text-lg font-black text-[#dc2626] tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-sm bg-white border border-red-200 py-1.5 rounded-xl">
            ⚠️ DISCREPANCY TECHNICAL
          </h3>
        </div>

        {/* English reference sentence and Spanish translation context */}
        <div className="space-y-2 bg-white border-2 border-[#dc2626]/20 rounded-xl p-4 text-center select-none shadow-sm">
          <span className="text-[10px] font-black tracking-widest text-[#dc2626] uppercase font-mono block mb-1">
            EVALUATION PHRASE (COPY EXACTLY):
          </span>
          <p className="text-xs sm:text-sm font-extrabold tracking-tight text-[#003366] leading-relaxed text-center font-mono uppercase bg-slate-50 border border-slate-200 p-3 rounded-lg select-all">
            {target}
          </p>
          <p className="text-sm font-mono font-bold text-[#e87722]" id="penaltyTargetWordIpa">
            {getAmericanIPA(word.en)}
          </p>
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest pt-1.5 border-t border-slate-100 mt-1.5">
            ({word.ctxEs})
          </div>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase mb-1.5 text-center tracking-wider">
              RE-ESCRIBE LA ORACIÓN EN INGLÉS: 3 VECES
            </label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setIsSubmittedIncorrect(false);
              }}
              className={`w-full text-center p-3.5 border-3 rounded-xl font-bold font-mono text-xs sm:text-sm text-[#001a33] uppercase focus:outline-none focus:ring-0 bg-white transition-all ${
                isMalEscrito
                  ? 'border-[#dc2626] animate-border-blink-red focus:border-[#dc2626]'
                  : 'border-slate-300 focus:border-[#dc2626]'
              }`}
              placeholder="ESCRIBA LA ORACIÓN EN INGLÉS COMPLETA..."
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              id="penaltyWordInput"
            />
          </div>

          {/* Repetition indicator (Now below the input text box as requested) */}
          <div 
            className="bg-white border-2 border-[#dc2626]/20 p-3 rounded-xl shadow-inner flex items-center justify-center animate-[fadeIn_0.25s_ease-out]" 
            id="play7RepeticionesContador"
          >
            <span className="px-6 py-1.5 bg-[#dc2626] text-white font-black text-base rounded-full shadow-md min-w-[90px] text-center tracking-widest">
              {completedReps}/3
            </span>
          </div>

          {/* Real-time Validation Message */}
          {feedbackMsg && (
            <div className={`p-2.5 rounded-lg text-xs font-black text-center border leading-normal transition-all duration-150 ${feedbackColor}`}>
              {feedbackMsg}
            </div>
          )}

          {/* Buttons: Repeat Audio & GOOD */}
          <div className="flex gap-2 pt-1.5">
            <button
              type="button"
              onClick={speakTarget}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 border border-[#cbd5e1] rounded-xl bg-white hover:bg-slate-50 transition-colors font-bold text-xs text-[#003366] cursor-pointer"
            >
              <Volume2 size={16} /> REPETIR AUDIO
            </button>

            <button
              type="submit"
              className="flex-[2] flex items-center justify-center gap-1 py-3 bg-[#e87722] hover:bg-[#d0681a] rounded-xl font-black text-xs text-white uppercase cursor-pointer shadow-md transition-colors"
            >
              GOOD <ChevronRight size={14} />
            </button>
          </div>
        </form>

        {/* Motivator */}
        <div className="text-xs text-red-850 leading-relaxed text-justify bg-white border-l-4 border-[#dc2626] p-3.5 rounded-r-md shadow-sm animate-[fadeIn_0.5s]" id="play7MotivatorBlock">
          <span className="font-bold text-[#dc2626] block text-[10px] uppercase mb-1">Motivador del Hangar:</span>
          "{motivatorRef.current}"
        </div>
      </div>
    );
  }

  if (playId === 'play9') {
    return (
      <div className="bg-[#fef2f2] border-2 border-[#dc2626] rounded-2xl p-6 shadow-lg space-y-5 animate-[shake_0.5s]" id="play9WidgetPenalty">
        {/* Title */}
        <div className="text-center">
          <h3 className="text-base sm:text-lg font-black text-[#dc2626] tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-sm bg-white border border-red-200 py-1.5 rounded-xl">
            ⚠️ DISCREPANCY TECHNICAL
          </h3>
        </div>

        {/* 1. Oración en inglés con su traducción completa */}
        <div className="space-y-3 bg-white border-2 border-[#dc2626]/20 rounded-xl p-4 text-center select-none shadow-sm">
          <span className="text-[10px] font-black tracking-widest text-[#dc2626] uppercase font-mono block mb-1">
            TECHNICAL REFERENCE SUMMARY:
          </span>
          <p className="text-xs sm:text-sm font-extrabold tracking-tight text-[#003366] leading-relaxed text-center font-mono uppercase bg-slate-50 border border-slate-200 p-3 rounded-lg select-all">
            {word.ctx}
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 text-center leading-normal italic font-bold">
            {word.ctxEs}
          </p>
        </div>

        {/* 2. Icono de voz y contador */}
        <div className="flex flex-col items-center justify-center bg-white border border-red-100 p-3 rounded-xl gap-2 shadow-sm">
          <button
            type="button"
            onClick={speakTarget}
            className="flex items-center gap-2 py-2 px-5 bg-orange-50 hover:bg-orange-100 border border-[#e87722] text-[#e87722] font-black text-xs uppercase rounded-xl transition-all cursor-pointer shadow-sm select-none active:scale-95"
          >
            <Volume2 size={16} className="animate-pulse" /> REPETIR AUDIO
          </button>
          
          <div className="flex justify-center items-center gap-1.5 select-none">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
              AUDIOS ESCUCHADOS:
            </span>
            <span className={`px-2.5 py-0.5 font-extrabold text-[11px] rounded-full text-white shadow-sm transition-all duration-300 ${p9ListenCount >= 3 ? 'bg-emerald-600' : 'bg-[#e87722]'}`}>
              {p9ListenCount}/3
            </span>
          </div>
        </div>

        {/* 3. Cuadro de texto para escribir la oración en inglés */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase mb-1.5 text-center tracking-wider">
              RE-ESCRIBE LA ORACIÓN EN INGLÉS:
            </label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setIsSubmittedIncorrect(false);
              }}
              className={`w-full text-center p-3.5 border-3 rounded-xl font-bold font-mono text-xs sm:text-sm text-[#001a33] uppercase focus:outline-none focus:ring-0 bg-white transition-all ${
                isMalEscrito
                  ? 'border-[#dc2626] animate-border-blink-red focus:border-[#dc2626]'
                  : 'border-slate-300 focus:border-[#dc2626]'
              }`}
              placeholder="ESCRIBA LA ORACIÓN EN INGLÉS COMPLETA..."
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              id="penaltyWordInput"
            />
          </div>

          {/* Real-time Validation Message */}
          {feedbackMsg && (
            <div className={`p-2.5 rounded-lg text-xs font-black text-center border leading-normal transition-all duration-150 ${feedbackColor}`}>
              {feedbackMsg}
            </div>
          )}

          {/* Botón GOOD (enabled when perfectly matches word.ctx) */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-1 py-3.5 bg-[#e87722] hover:bg-[#d0681a] rounded-xl font-black text-xs text-white uppercase cursor-pointer shadow-md transition-colors"
          >
            GOOD <ChevronRight size={14} />
          </button>
        </form>

        {/* 4. Mensaje de Motivación */}
        <div className="text-xs text-red-850 leading-relaxed text-justify bg-white border-l-4 border-[#dc2626] p-3.5 rounded-r-md shadow-sm animate-[fadeIn_0.5s]" id="play9MotivatorBlock">
          <span className="font-bold text-[#dc2626] block text-[10px] uppercase mb-1">Motivador del Hangar:</span>
          "{motivatorRef.current}"
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fef2f2] border-2 border-[#dc2626] rounded-2xl p-6 shadow-lg space-y-5 animate-[shake_0.5s]" id="widgetPenalty">
      {/* Title */}
      <div className="text-center">
        <h3 className="text-base sm:text-lg font-black text-[#991b1b] tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-sm bg-white border border-red-200 py-1.5 rounded-xl">
          ⚠️ DISCREPANCY TECHNICAL
        </h3>
      </div>

      {/* 1. Contador Automático - aparece cuando la palabra está completa */}
      {isWordComplete && (
        <div 
          className="bg-white border-2 border-[#dc2626]/20 p-3 rounded-xl shadow-inner flex items-center justify-center animate-[fadeIn_0.25s_ease-out]" 
          id="contadorRepeticionesHangar"
        >
          <span className="px-6 py-1.5 bg-[#dc2626] text-white font-black text-base rounded-full shadow-md min-w-[90px] text-center tracking-widest">
            {completedReps}/3
          </span>
        </div>
      )}

      {/* 2. Progressive Hint (Pista progresiva) */}
      <div className="space-y-3 bg-white border border-red-100 rounded-xl p-4 text-center shadow-sm relative">
        <div className="flex justify-between items-center select-none">
          <span className="text-[10px] font-black tracking-wide text-slate-400 uppercase">
            Pista Progresiva (Discrepancia #{attempts}):
          </span>
          {!isHelpActive && (
            <button
              type="button"
              id="penaltyHelpBtn"
              onClick={() => setIsHelpActive(true)}
              className="px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-700 font-extrabold text-[10px] rounded uppercase cursor-pointer select-none transition-colors border border-red-300"
            >
              ❓ HELP / REVEAL
            </button>
          )}
        </div>
        <div className="text-lg sm:text-xl font-bold tracking-[3px] text-[#e87722] font-mono leading-tight whitespace-pre-wrap select-none">
          {getVisualHint()}
        </div>
        <div className="flex flex-col items-center gap-1 mt-1">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-200/60 rounded-lg py-1 px-3 inline-block">
            {word.es}
          </div>
          <div className="text-xs font-mono font-bold text-slate-400">
            Phonetic: <span className="text-[#e87722] text-[11px]">{getAmericanIPA(word.en)}</span>
          </div>
        </div>
      </div>

      {/* 3. Input Form & Label */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-black text-slate-500 uppercase mb-1.5 text-center tracking-wider">
            {isWordComplete ? 'RE-ESCRIBE LA PALABRA EN INGLÉS: 3 VECES' : 'RE-ESCRIBE LA PALABRA EN INGLÉS:'}
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setIsSubmittedIncorrect(false);
            }}
            className={`w-full text-center p-3.5 border-3 rounded-xl font-extrabold text-base sm:text-lg text-[#001a33] uppercase focus:outline-none focus:ring-0 bg-white transition-all ${
              isMalEscrito
                ? 'border-[#dc2626] animate-border-blink-red focus:border-[#dc2626]'
                : 'border-slate-300 focus:border-[#dc2626]'
            }`}
            placeholder="Escribí aquí..."
            autoFocus
            autoComplete="off"
            autoCapitalize="characters"
            autoCorrect="off"
            id="penaltyWordInput"
          />
        </div>

        {/* Real-time Validation Message */}
        {feedbackMsg && (
          <div className={`p-2.5 rounded-lg text-xs font-black text-center border leading-normal transition-all duration-150 ${feedbackColor}`}>
            {feedbackMsg}
          </div>
        )}

        {/* Action button triggers */}
        <div className="flex gap-2 pt-1.5">
          <button
            type="button"
            onClick={speakTarget}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 border border-[#cbd5e1] rounded-xl bg-white hover:bg-slate-50 transition-colors font-bold text-xs text-[#003366] cursor-pointer"
          >
            <Volume2 size={16} /> REPETIR AUDIO
          </button>

          <button
            type="submit"
            className="flex-[2] flex items-center justify-center gap-1 py-3 bg-[#e87722] hover:bg-[#d0681a] rounded-xl font-black text-xs text-white uppercase cursor-pointer shadow-md transition-colors"
          >
            GOOD <ChevronRight size={14} />
          </button>
        </div>
      </form>

      {/* 4. Motivator Quote Block (moved below buttons) */}
      <div className="text-xs text-red-850 leading-relaxed text-justify bg-white border-l-4 border-[#dc2626] p-3.5 rounded-r-md shadow-sm animate-[fadeIn_0.5s]" id="motivatorHangarContentBlock">
        <span className="font-bold text-[#dc2626] block text-[10px] uppercase mb-1">Motivador del Hangar:</span>
        "{motivatorRef.current}"
      </div>
    </div>
  );
}
