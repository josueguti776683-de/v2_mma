import React, { useState, useEffect, useRef } from 'react';
import { Word } from '../types';
import { Volume2, ChevronRight, RotateCcw, Home, Sparkles, CheckCircle2, AlertTriangle, Eye, HelpCircle, FastForward } from 'lucide-react';
import { getAmericanIPA } from '../utils/ipa';
import { motion, AnimatePresence } from 'motion/react';

interface FastTestProps {
  words: Word[];
  onHome: () => void;
  onRetry: () => void;
  key?: React.Key | number | string;
}

export default function FastTest({ words, onHome, onRetry }: FastTestProps) {
  const [testWords, setTestWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [hasChecked, setHasChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [firstAttemptCorrectCount, setFirstAttemptCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  // Track state of wrong-answer count per word to avoid inflating the score if they check multiple times
  const [isCurrentWordWrong, setIsCurrentWordWrong] = useState(false);
  const [errorsList, setErrorsList] = useState<{ word: Word; userTyped: string }[]>([]);
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  // Focus controller
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize test by shuffling / copying words
  useEffect(() => {
    if (words && words.length > 0) {
      // Shuffled copy to test recognition
      const shuffled = [...words].sort(() => Math.random() - 0.5);
      setTestWords(shuffled);
      setCurrentIndex(0);
      setInputValue('');
      setHasChecked(false);
      setIsCorrect(false);
      setFirstAttemptCorrectCount(0);
      setIsFinished(false);
      setIsCurrentWordWrong(false);
      setErrorsList([]);
    }
  }, [words]);

  // Autofocus input on step change
  useEffect(() => {
    if (!isFinished && !hasChecked) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [currentIndex, isFinished, hasChecked]);

  if (!words || words.length === 0) {
    return (
      <div className="bg-white border border-slate-250 p-8 rounded-2xl shadow-md text-center max-w-md mx-auto space-y-4">
        <HelpCircle size={48} className="text-[#e87722] mx-auto animate-bounce" />
        <h3 className="text-lg font-extrabold text-[#003366]">NO HAY PALABRAS DISPONIBLES</h3>
        <p className="text-xs text-slate-500">
          Debes completar un modo de juego/aprendizaje primero para poder realizar la prueba rápida con esos términos.
        </p>
        <button
          onClick={onHome}
          className="w-full py-3 bg-[#003366] text-white font-bold text-xs rounded-xl hover:bg-[#002244] uppercase cursor-pointer"
        >
          VOLVER AL INICIO
        </button>
      </div>
    );
  }

  const currentWord = testWords[currentIndex];

  // TTS audio execution
  const speakWord = (text: string, rate: number = 1.0) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const usVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Female'))
                 || voices.find(v => v.lang === 'en-US')
                 || voices.find(v => v.lang.startsWith('en'))
                 || voices[0];
    if (usVoice) utterance.voice = usVoice;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  // Check matching
  const handleCheck = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (hasChecked || !inputValue.trim()) return;

    const answer = inputValue.trim().toLowerCase();
    const target = currentWord.en.trim().toLowerCase();

    // Standard normalized comparison (removes redundant spaces & ignores punctuation casing)
    const processedAnswer = answer.replace(/[^a-z0-9]/gi, '');
    const processedTarget = target.replace(/[^a-z0-9]/gi, '');

    const correct = processedAnswer === processedTarget;
    setIsCorrect(correct);
    setHasChecked(true);

    if (correct) {
      speakWord(currentWord.en, speechRate);
      if (!isCurrentWordWrong) {
        setFirstAttemptCorrectCount(prev => prev + 1);
      }
    } else {
      setIsCurrentWordWrong(true);
      setErrorsList(prev => [...prev, { word: currentWord, userTyped: inputValue }]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < testWords.length) {
      setCurrentIndex(prev => prev + 1);
      setInputValue('');
      setHasChecked(false);
      setIsCorrect(false);
      setIsCurrentWordWrong(false);
      setSpeechRate(1.0);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="max-w-md mx-auto w-full space-y-6" id="fastTestModuleContainer">
      <AnimatePresence mode="wait">
        {!isFinished && currentWord ? (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {/* Header progress info */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-[#e87722] tracking-wider uppercase block">
                  MODO PRUEBA RÁPIDA (FAST TEST)
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Traducción Inversa: ESP &rarr; ENG
                </span>
              </div>
              <div className="bg-slate-100 border border-slate-200/80 rounded-full px-3 py-1 text-xs font-mono font-black text-slate-700">
                {currentIndex + 1} / {testWords.length}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!hasChecked ? (
                <motion.div
                  key="question-mode"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* Main Prompt (Spanish query keyword display) */}
                  <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-md text-center space-y-3">
                    <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase block font-mono">
                      ESCRIBE EN INGLÉS EL TÉRMINO:
                    </span>
                    <h3 className="text-2xl font-black text-[#003366] uppercase tracking-tight">
                      {currentWord.es}
                    </h3>
                    
                    {/* Optional dynamic hint for helper contexts */}
                    <p className="text-xs text-slate-400 italic font-medium leading-relaxed bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                      Manual Context: {currentWord.ctxEs}
                    </p>
                  </div>

                  {/* Answer Input and Form matching */}
                  <form onSubmit={handleCheck} className="space-y-3">
                    <div>
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Escribe la palabra oficial en inglés..."
                        className="w-full p-4 rounded-xl text-sm font-black border-2 outline-none text-center transition-all uppercase font-mono border-slate-300 focus:border-[#003366] bg-white text-[#003366]"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="w-full p-4 bg-[#003366] hover:bg-[#002244] disabled:bg-slate-200 disabled:text-slate-400 text-white font-black text-sm uppercase rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all active:scale-98"
                      >
                        COMPROBAR ESCRITURA
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="feedback-mode"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* Display feedback status options */}
                  <div
                    className={`p-5 rounded-2xl border-2 text-center space-y-4 shadow-md ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900'
                        : 'bg-red-50/70 border-red-300 text-red-900'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 font-bold text-xs uppercase tracking-wide">
                      {isCorrect ? (
                        <div className="bg-emerald-600 text-white px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                          <CheckCircle2 size={14} />
                          <span>¡Respuesta Correcta!</span>
                        </div>
                      ) : (
                        <div className="bg-red-600 text-white px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                          <AlertTriangle size={14} />
                          <span>Respuesta Incorrecta</span>
                        </div>
                      )}
                    </div>

                    {/* Spanish Prompt reference */}
                    <div className="bg-white/85 p-3 rounded-xl border border-slate-200/50 space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Término en Español:</span>
                      <span className="text-base font-black text-[#003366] uppercase tracking-tight">{currentWord.es}</span>
                    </div>

                    {/* What user wrote if wrong */}
                    {!isCorrect && (
                      <div className="bg-white/70 p-2.5 border border-red-100/60 rounded-lg text-xs">
                        <span className="font-bold text-[9px] uppercase tracking-wider text-slate-400 block mb-0.5">Escribiste:</span>
                        <span className="text-red-700 font-mono font-black line-through">{inputValue || '(Vacío)'}</span>
                      </div>
                    )}

                    <div className="pt-1.5 bg-white p-3.5 rounded-xl border border-slate-200/50 space-y-0.5">
                      <span className="text-[10px] uppercase font-bold text-[#e87722] block font-mono">
                        Escritura Oficial Requerida:
                      </span>
                      <span className="text-xl font-black font-mono tracking-tight text-[#053d74] block">
                        {currentWord.en}
                      </span>
                      
                      {/* Phonetics IPA */}
                      <span className="text-xs font-mono font-bold text-[#e87722] block">
                        {getAmericanIPA(currentWord.en)}
                      </span>
                    </div>

                    {/* Context sentence comparison as helper learning */}
                    <div className="bg-white/90 p-3 border border-slate-250/50 rounded-xl text-xs text-slate-600 space-y-0.5">
                      <span className="font-bold text-[9px] uppercase tracking-wider text-slate-400 block font-mono">Oración del manual:</span>
                      <p className="font-sans font-semibold leading-relaxed text-slate-700">"{currentWord.ctx}"</p>
                    </div>

                    {/* Audio trigger speaker */}
                    <div className="flex justify-center gap-2 pt-1 border-t border-slate-200/40">
                      <button
                        type="button"
                        onClick={() => speakWord(currentWord.en, speechRate)}
                        className="inline-flex items-center gap-1.5 py-2 px-3 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-bold text-[#003366] cursor-pointer transition-all active:scale-98"
                      >
                        <Volume2 size={13} /> ESCUCHAR
                      </button>

                      {/* Speech speed accelerator */}
                      <button
                        type="button"
                        onClick={() => {
                          const newRate = speechRate === 1.0 ? 0.6 : 1.0;
                          setSpeechRate(newRate);
                          speakWord(currentWord.en, newRate);
                        }}
                        className={`inline-flex items-center gap-1 py-1.5 px-2 rounded-xl border text-[10px] font-black transition-all cursor-pointer ${
                          speechRate === 0.6
                            ? 'border-[#e87722] bg-[#fff3e0] text-[#e87722]'
                            : 'border-slate-300 bg-white text-slate-500'
                        }`}
                      >
                        <FastForward size={11} /> {speechRate === 0.6 ? '0.6x LENTO' : '1.0x NORMAL'}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full p-4 bg-[#2d6a4f] hover:bg-[#1f4a36] text-white font-black text-sm uppercase rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all active:scale-98 flex items-center justify-between"
                    >
                      <span>SIGUIENTE PALABRA</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* SUMMARY SCORE FOR FAST TEST COMPLETE SCREEN */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-5"
          >
            {/* Visual Performance card */}
            <div className="bg-white border-2 border-[#e87722]/30 rounded-3xl p-6 text-center shadow-xl space-y-4">
              <div className="text-6xl animate-bounce">
                {firstAttemptCorrectCount === testWords.length ? '🏆' : firstAttemptCorrectCount >= testWords.length / 2 ? '🥇' : '✈️'}
              </div>

              <div>
                <span className="text-[10px] font-black tracking-widest text-[#e87722] uppercase font-mono block">
                  RESULTADO DE PRUEBA RÁPIDA
                </span>
                <h3 className="text-3xl font-black text-[#003366] uppercase tracking-tight">
                  {firstAttemptCorrectCount === testWords.length 
                    ? '¡IMPECABLE AVIADOR!' 
                    : firstAttemptCorrectCount >= testWords.length / 2 
                      ? 'LOGRADO CON ÉXITO' 
                      : 'REQUIERE AJUSTES'}
                </h3>
              </div>

              {/* Score rating ratio */}
              <div className="inline-block bg-[#003366]/5 px-6 py-3 rounded-2xl border border-[#003366]/10">
                <span className="text-xs text-slate-500 font-extrabold uppercase block leading-none mb-1">Puntuación</span>
                <span className="text-4xl font-black font-mono text-[#003366]">
                  {firstAttemptCorrectCount} <span className="text-xl text-slate-400">/ {testWords.length}</span>
                </span>
              </div>

              {/* Short explanation context text */}
              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 p-4 border border-slate-100 rounded-xl leading-relaxed">
                {firstAttemptCorrectCount === testWords.length 
                  ? 'Tienes retención absoluta de estos términos aeronáuticos oficiales en inglés. ¡Un trabajo digno de la FAA!' 
                  : firstAttemptCorrectCount >= testWords.length / 2
                    ? 'Buen nivel de retención. Puedes revisar la bitácora para repasar los pocos términos que fallaste.' 
                    : 'Es natural fallar al principio en la traducción inversa. Sigue repasando estos vocablos del manual para dominarlos.'}
              </p>
            </div>

            {/* List errors made during fast test for review */}
            {errorsList.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
                <span className="text-[10px] font-black text-slate-400 tracking-wider uppercase block border-b border-slate-100 pb-1">
                  BITÁCORA DE ERRORES REVELADA:
                </span>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {errorsList.map((err, i) => (
                    <div key={i} className="flex flex-col text-xs bg-red-50/50 border border-red-100 p-2 rounded-lg">
                      <span className="font-extrabold text-[#c41e3a]">{err.word.es}</span>
                      <span className="text-slate-500 text-[10px] leading-tight">
                        Escribiste: <del className="text-red-700 font-mono inline-block mb-0.5">{err.userTyped || '(Vacío)'}</del>
                      </span>
                      <span className="text-emerald-800 font-black font-mono text-[11px]">
                        Correcto: {err.word.en}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completion footer triggers */}
            <div className="space-y-2.5 pt-1">
              <button
                onClick={onRetry}
                className="w-full flex items-center justify-between p-4 bg-[#e87722] hover:bg-[#d0681a] rounded-xl text-white font-black text-sm uppercase cursor-pointer transition-all hover:shadow-md"
              >
                <span className="flex items-center gap-2">
                  <RotateCcw size={18} /> REPETIR PRUEBA RÁPIDA
                </span>
                <span className="text-xs font-black bg-white/20 px-2.5 py-0.5 rounded-full">
                  ↻
                </span>
              </button>

              <button
                onClick={onHome}
                className="w-full flex items-center justify-center gap-2 p-3.5 bg-[#003366] hover:bg-[#002244] rounded-xl text-white font-bold text-xs uppercase cursor-pointer transition-colors"
              >
                <Home size={16} /> VOLVER AL MENÚ HOME
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
