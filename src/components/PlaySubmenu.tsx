import React from 'react';
import { ArrowLeft, BookOpen, AlertTriangle, ShieldAlert, Award } from 'lucide-react';
import { AppState } from '../types';
import { WORDS } from '../data/words';
import { WORDS_MMA2 } from '../data/words_mma2';
import { WORDS_MMA3 } from '../data/words_mma3';
import { WORDS_MMA4 } from '../data/words_mma4';

interface PlaySubmenuProps {
  playId: string;
  state: AppState;
  onBack: () => void;
  onShowRules: () => void;
  onLaunchMode: (mode: 'game' | 'hard' | 'errors' | 'test', selectedLevel?: number) => void;
  selectedLevel: number;
  setSelectedLevel: (lvl: number) => void;
}

export const PLAY_INFO: Record<string, { title: string; desc: string; rules: string[] }> = {
  play1: {
    title: 'PLAY 1 - FLASH-CARDS',
    desc: 'The Micro Session. Perfect for fast offline drills. Learn 4 random words.',
    rules: [
      'Each session drills 4 technical verbs.',
      'Mark words as difficult (💪) to accumulate for separately targeted HARD modes.',
      'Written entry helps build correct mechanical vocabulary.',
      'Failure adds a written TECHNICAL DISCREPANCY penalty re-drill.'
    ]
  },
  play2: {
    title: 'PLAY 2 - AUDIO TTS',
    desc: 'Automated dictation guide. Perfect for hearing correct native pronunciation before writing.',
    rules: [
      'Speaks the targeted technical verb automatically on screen load.',
      'Replay audio smoothly using the loudspeaker icon (🔊).',
      'Fascinates cerebral auditory pathways for rapid storage.',
      'Enforce muscle memory write-ups.'
    ]
  },
  play3: {
    title: 'PLAY 3 - FULL AUDIO CONTEXT',
    desc: 'Listen to the complete AMM (Aircraft Maintenance Manual) context sentence, not just isolated verbs.',
    rules: [
      'Speaks the complete technical context sentence, modeling native aviation work instruction spelling.',
      'Dual audits unlock rate controls: Press (⏩) to slow down pronunciation for a calm learning pace (0.6x speed).',
      'Active progress bar visualizes speech timers.',
      'Helps recognize prepositions, units (ml, N, PSI) and mechanical subjects.'
    ]
  },
  play4: {
    title: 'PLAY 4 - AUDIO DICTATION',
    desc: 'Technical dictation drills. The sentence is masked! Type what you hear.',
    rules: [
      'Sentence is initially grayed out. Listen to the spoke technical item first.',
      'Type spelling correctly into text field.',
      'A reveal tool button (📝) triggers to show the original sentence after 2 failures.',
      'Builds top-tier technical hearing accuracy.'
    ]
  },
  play5: {
    title: 'PLAY 5 - SMART REVIEW (SRS)',
    desc: 'Dynamic Spaced Repetition algorithms. Checks words calculated to be near memory fade limits.',
    rules: [
      'Presents up to 15 items computed for today review.',
      'Algorithm favors never-seen terms (lastSeen === null) and high-error history rows.',
      'Mastered words (10+ streaks) are excluded to prioritize weak areas.',
      'Clear badge triggers review list.'
    ]
  },
  play6: {
    title: 'PLAY 6 - MIXED PRACTICE',
    desc: 'Adaptive weighted drills. The more you err on a word, the more frequently it appears.',
    rules: [
      'Selection probability is adaptive based on: weight = (errors + 1) / (streak + 1).',
      'Staggered visual representations increase memory connections.',
      'Interlaced categories (inspection vs. tooling) mimic hangar operations.',
      'Paves the way to true mechanics fluency.'
    ]
  },
  play7: {
    title: 'PLAY 7 - HANGAR SCENARIOS',
    desc: '10 realistic aircraft and cockpit repair situation cards. Choose the correct Spanish translation.',
    rules: [
      'Presents situational reports in technical English.',
      'Choose the exact Spanish translation of the entire English sentence among 3 options.',
      'Failing forces the technician to write the COMPLETE technical EN sentence 3 times as penalty!',
      'Once penalty is resolved, you return to the same scenario to choose the correct translation.'
    ]
  },
  play8: {
    title: 'PLAY 8 - CAREER LEVELS',
    desc: 'Rank-brackets training. Master limited word categories progressively before promoting.',
    rules: [
      'Cumulative subsets: AYUDANTE (1-18), ASISTENTE (1-36), TÉCNICO (1-72), QUALITY CONTROL (1-142), CHIEF (1-180).',
      'QC Level requires 30 Mastered words to unlock. Chief requires 60.',
      'Achieving 70%+ correct responses grants promotion pass.',
      'Mastered lines (10+ streaks) are skipped to keep learning highly efficient.'
    ]
  },
  play9: {
    title: 'PLAY 9 - DAILY WORKOUT',
    desc: 'Fill-in-the-blank drills with near-synonym distractors. Distinguish subtle maintenance practices.',
    rules: [
      'Sentences represent blanks: "_____ THE BATTERY" or "_____ THE FLUIDS."',
      'Choose between closely matched same-category distractor verbs (e.g. LUBRICATE vs. CLEAN vs. FLUSH).',
      'Ensures precise and compliant manual reading habits.',
      'Failing forces the technician to write the COMPLETE technical EN sentence as penalty!'
    ]
  },
  play10: {
    title: 'PLAY 10 - SOLO TEST',
    desc: 'Examen de evaluación técnica directa. Responde sin pistas progresivas de letras en caso de error.',
    rules: [
      'No hay pistas progresivas de letras en caso de cometer errores.',
      'Requiere escribir correctamente los términos de mantenimiento aeronáutico en inglés.',
      'La opción de ayuda (❓ HELP) revela el término completo pero penaliza el contador de consecutividad.',
      'Prueba de rendimiento puro para mecánicos expertos.'
    ]
  },
};

export default function PlaySubmenu({
  playId,
  state,
  onBack,
  onShowRules,
  onLaunchMode,
  selectedLevel,
  setSelectedLevel
}: PlaySubmenuProps) {
  const currentMeta = PLAY_INFO[playId] || {
    title: 'Technical Play Mode',
    desc: 'Practica tu inglés técnico de aviación.',
    rules: []
  };

  // Check mastered words in active module base list
  const selectedModule = state.selectedModule || 'mma1';
  let baseWordsList = WORDS;
  let labelRanges = [18, 36, 72, 142, 180];
  let lockLvl4 = 30;
  let lockLvl5 = 60;

  if (selectedModule === 'mma2') {
    baseWordsList = WORDS_MMA2;
    labelRanges = [12, 24, 48, 96, 120];
    lockLvl4 = 20;
    lockLvl5 = 40;
  } else if (selectedModule === 'mma3') {
    baseWordsList = WORDS_MMA3;
    labelRanges = [8, 16, 32, 64, 80];
    lockLvl4 = 15;
    lockLvl5 = 30;
  } else if (selectedModule === 'mma4') {
    baseWordsList = WORDS_MMA4;
    labelRanges = [20, 40, 80, 160, 200];
    lockLvl4 = 30;
    lockLvl5 = 60;
  }

  const masteredCount = baseWordsList.filter((w) => {
    const ws = state.wordStates[w.en];
    return ws && (ws.streak >= 10 || ws.mastered);
  }).length;

  const handleLevelSelectorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = parseInt(e.target.value);
    if (val === 4 && masteredCount < lockLvl4) {
      alert(`¡Nivel Bloqueado! Se requiere al menos ${lockLvl4} palabras Dominadas (Streak ≥ 10) de este módulo.`);
      return;
    }
    if (val === 5 && masteredCount < lockLvl5) {
      alert(`¡Nivel Bloqueado! Se requiere al menos ${lockLvl5} palabras Dominadas (Streak ≥ 10) de este módulo.`);
      return;
    }
    setSelectedLevel(val);
  };

  return (
    <div className="space-y-6 pt-2 max-w-md mx-auto" id="screenPlaySubmenu">
      {/* Submenu Top Nav */}
      <div className="flex justify-between items-center gap-4">
        <button
          onClick={onShowRules}
          className="flex items-center gap-1 text-xs font-bold py-1.5 px-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer text-[#003366] bg-white shadow-sm"
        >
          📋 PLAY RULES
        </button>
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs font-bold py-1.5 px-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer text-slate-600 bg-white shadow-sm"
          id="btnSubmenuBack"
        >
          <ArrowLeft size={14} /> BACK
        </button>
      </div>

      {/* Submenu Intro Titles */}
      <div className="text-center space-y-1">
        <h2 className="text-xl font-black text-[#003366]" id="submenuTitle">
          {currentMeta.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-normal max-w-xs mx-auto">
          {currentMeta.desc}
        </p>
      </div>

      {/* Level Selection Dropdown for Play 8 only */}
      {playId === 'play8' && (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="block text-[10px] font-black text-slate-500 uppercase mb-1.5 tracking-wide text-center">
            Rango de Carrera / Rango Temático:
          </label>
          <select
            value={selectedLevel}
            onChange={handleLevelSelectorChange}
            className="w-full p-2.5 bg-white border-2 border-[#e87722] rounded-lg font-bold text-xs sm:text-sm text-[#003366] focus:outline-none"
            id="levelSelectDD"
          >
            <option value="1">AYUDANTE (Words 1-{labelRanges[0]})</option>
            <option value="2">ASISTENTE (Words 1-{labelRanges[1]})</option>
            <option value="3">TÉCNICO (Words 1-{labelRanges[2]})</option>
            <option 
              value="4" 
              className={masteredCount < lockLvl4 ? "text-slate-400 bg-slate-100" : ""}
            >
              CONTROL DE CALIDAD (Words 1-{labelRanges[3]}) {masteredCount < lockLvl4 ? `🔒 (Lock: Needs ${lockLvl4} master)` : ''}
            </option>
            <option 
              value="5" 
              className={masteredCount < lockLvl5 ? "text-slate-400 bg-slate-100" : ""}
            >
              JEFE DE MANTENIMIENTO (Words 1-{labelRanges[4]}) {masteredCount < lockLvl5 ? `🔒 (Lock: Needs ${lockLvl5} master)` : ''}
            </option>
          </select>
          <div className="text-[10px] text-slate-500 mt-2 text-center">
            Progreso actual: <span className="font-extrabold text-[#e87722]">{masteredCount}/{baseWordsList.length} palabras dominadas</span>
          </div>
        </div>
      )}

      {/* 4 Large Action Buttons */}
      <div className="space-y-3 pt-2">
        {playId !== 'play10' && (
          <>
            <button
              onClick={() => onLaunchMode('game', selectedLevel)}
              className="w-full flex items-center justify-between p-4 bg-[#e87722] hover:bg-[#d0681a] rounded-xl text-white font-black text-sm uppercase cursor-pointer shadow-md transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0"
              id="btnLaunchGame"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={18} /> GAME PLAY
              </span>
              <span className="text-xs font-extrabold text-white/95 bg-black/15 px-2.5 py-1 rounded-full">
                Inicia
              </span>
            </button>

            <button
              onClick={() => onLaunchMode('hard', selectedLevel)}
              className="w-full flex items-center justify-between p-4 bg-[#003366] hover:bg-[#002244] rounded-xl text-white font-black text-sm uppercase cursor-pointer shadow-md transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0"
              id="btnLaunchHard"
            >
              <span className="flex items-center gap-2">
                <AlertTriangle size={18} /> HARD WORDS
              </span>
              <span className="text-xs font-bold text-[#e6f0ff] bg-white/10 px-2.5 py-1 rounded-full">
                Revisar
              </span>
            </button>

            <button
              onClick={() => onLaunchMode('errors', selectedLevel)}
              className="w-full flex items-center justify-between p-4 bg-[#c41e3a] hover:bg-[#991b1b] rounded-xl text-white font-black text-sm uppercase cursor-pointer shadow-md transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0"
              id="btnLaunchErrors"
            >
              <span className="flex items-center gap-2">
                <ShieldAlert size={18} /> ERRORES REPLAY
              </span>
              <span className="text-xs font-bold text-rose-100 bg-white/10 px-2.5 py-1 rounded-full">
                Penalizados
              </span>
            </button>
          </>
        )}

        {playId === 'play10' ? (
          <>
            <button
              onClick={() => onLaunchMode('test', 1)}
              className="w-full flex items-center justify-between p-4 bg-[#2d6a4f] hover:bg-[#1f4a36] rounded-xl text-white font-black text-sm uppercase cursor-pointer shadow-lg transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0 border-2 border-emerald-400"
              id="btnLaunchTest1"
            >
              <span className="flex items-center gap-2">
                <Award size={18} /> TEST 1 (9 PALABRAS)
              </span>
              <span className="text-xs font-bold text-emerald-100 bg-black/15 px-2.5 py-1 rounded-full">
                Examen
              </span>
            </button>

            <button
              onClick={() => onLaunchMode('test', 2)}
              className="w-full flex items-center justify-between p-4 bg-[#1f5f3e] hover:bg-[#143f29] rounded-xl text-white font-black text-sm uppercase cursor-pointer shadow-lg transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0 border-2 border-emerald-500"
              id="btnLaunchTest2"
            >
              <span className="flex items-center gap-2">
                <Award size={18} /> TEST 2 (15 PALABRAS)
              </span>
              <span className="text-xs font-bold text-emerald-100 bg-black/15 px-2.5 py-1 rounded-full">
                Examen
              </span>
            </button>
          </>
        ) : (
          <button
            onClick={() => onLaunchMode('test', selectedLevel)}
            className="w-full flex items-center justify-between p-4 bg-[#2d6a4f] hover:bg-[#1f4a36] rounded-xl text-white font-black text-sm uppercase cursor-pointer shadow-lg transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0 border-2 border-emerald-400"
            id="btnLaunchTest"
          >
            <span className="flex items-center gap-2">
              <Award size={18} /> TEST DIRECT
            </span>
            <span className="text-xs font-bold text-emerald-100 bg-black/15 px-2.5 py-1 rounded-full">
              Examen
            </span>
          </button>
        )}
      </div>

    </div>
  );
}
