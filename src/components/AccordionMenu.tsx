import React, { useState } from 'react';
import { RotateCcw, Download, Upload, Monitor } from 'lucide-react';
import { AppState } from '../types';
import { downloadStandaloneHtml } from '../utils/exportHtml';
import { WORDS } from '../data/words';
import { WORDS_MMA2 } from '../data/words_mma2';
import { WORDS_MMA3 } from '../data/words_mma3';
import { WORDS_MMA4 } from '../data/words_mma4';

interface AccordionMenuProps {
  state: AppState;
  onReset: () => void;
  onImport: (newState: AppState) => void;
  onNavigateToEditor: () => void;
}

export default function AccordionMenu({ state, onReset, onImport, onNavigateToEditor }: AccordionMenuProps) {
  // Load initial openSection from localStorage if stored, to respect user intent: "al dar clic tambien se guarde"
  const [openSection, setOpenSection] = useState<string | null>(() => {
    try {
      return localStorage.getItem('mma_open_accordion_section') || null;
    } catch {
      return null;
    }
  });
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleSection = (section: string) => {
    const nextSection = openSection === section ? null : section;
    setOpenSection(nextSection);
    try {
      if (nextSection) {
        localStorage.setItem('mma_open_accordion_section', nextSection);
      } else {
        localStorage.removeItem('mma_open_accordion_section');
      }
    } catch (e) {
      console.error('Failed to save accordion state to localStorage:', e);
    }
  };

  // Calculate master stats
  const selectedModule = state.selectedModule || 'mma1';
  let baseWords = WORDS;
  if (selectedModule === 'mma2') {
    baseWords = WORDS_MMA2;
  } else if (selectedModule === 'mma3') {
    baseWords = WORDS_MMA3;
  } else if (selectedModule === 'mma4') {
    baseWords = WORDS_MMA4;
  }
  const totalBaseCount = baseWords.length;

  const masteredInActiveBaseCount = baseWords.filter((w) => {
    const ws = state.wordStates[w.en];
    return ws && (ws.streak >= 10 || ws.mastered);
  }).length;
  
  const progressPercent = Math.min(100, Math.floor((masteredInActiveBaseCount / totalBaseCount) * 100));

  const handleBackupExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "mma_a2_progress_backup.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleBackupImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && typeof parsed === 'object' && parsed.wordStates) {
          onImport(parsed);
          alert('¡Progreso importado con éxito!');
        } else {
          alert('El archivo no es de un formato de progreso de MMA válido.');
        }
      } catch (err) {
        alert('Error leyendo o parseando el archivo JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadStandalone = () => {
    downloadStandaloneHtml([...baseWords, ...(state.customWords || [])]);
  };

  return (
    <div className="w-full flex flex-col mb-4 bg-transparent">
      {/* Horizontal Buttons row: Rules, Avance, TMA, and Word Editor */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-3">
        {/* BUTTON 1: RULES & MANDATES */}
        <button
          onClick={() => toggleSection('rules')}
          className={`py-3 px-1 sm:px-2.5 rounded-xl text-center font-extrabold text-[10px] sm:text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer border-2 shadow-sm ${
            openSection === 'rules'
              ? 'bg-[#003366] text-white border-[#e87722] shadow-md scale-[1.01]'
              : 'bg-white hover:bg-slate-50 text-[#003366] border-slate-200 hover:border-slate-300'
          }`}
          id="triggerRules"
        >
          <span className="text-base sm:text-lg">📋</span>
          <span className="leading-tight text-ellipsis overflow-hidden">Rules & Mandates</span>
        </button>

        {/* BUTTON 2: AVANCE / RETENTION */}
        <button
          onClick={() => toggleSection('progress')}
          className={`py-3 px-1 sm:px-2.5 rounded-xl text-center font-extrabold text-[10px] sm:text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer border-2 shadow-sm ${
            openSection === 'progress'
              ? 'bg-[#003366] text-white border-[#e87722] shadow-md scale-[1.01]'
              : 'bg-white hover:bg-slate-50 text-[#003366] border-slate-200 hover:border-slate-300'
          }`}
          id="triggerProgreso"
        >
          <span className="text-base sm:text-lg">📊</span>
          <span className="leading-tight text-ellipsis overflow-hidden">Avance & Retention</span>
        </button>

        {/* BUTTON 3: TMA STATS & UTILITIES */}
        <button
          onClick={() => toggleSection('tma')}
          className={`py-3 px-1 sm:px-2.5 rounded-xl text-center font-extrabold text-[10px] sm:text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer border-2 shadow-sm ${
            openSection === 'tma'
              ? 'bg-[#003366] text-white border-[#e87722] shadow-md scale-[1.01]'
              : 'bg-white hover:bg-slate-50 text-[#003366] border-slate-200 hover:border-slate-300'
          }`}
          id="triggerTma"
        >
          <span className="text-base sm:text-lg">⚙️</span>
          <span className="leading-tight text-[#003366] text-ellipsis overflow-hidden">TMA / Stats</span>
        </button>

        {/* BUTTON 4: WORD EDITOR (NATIVE TOP RIGHT ACCESS) */}
        <button
          onClick={onNavigateToEditor}
          className="py-3 px-1 sm:px-2.5 rounded-xl text-center font-extrabold text-[10px] sm:text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer border-2 shadow-sm bg-white hover:bg-slate-50 text-[#003366] border-slate-200 hover:border-slate-300 select-none hover:scale-[1.01] active:scale-[0.98]"
          id="triggerWordEditorHeader"
        >
          <span className="text-base sm:text-lg">✏️</span>
          <span className="leading-tight text-ellipsis overflow-hidden">Word Editor</span>
        </button>
      </div>

      {/* 1. DEPLOYED RULES SECTION */}
      {openSection === 'rules' && (
        <div className="p-4 bg-white border border-[#cbd5e1] rounded-xl text-xs sm:text-sm text-[#1e293b] space-y-2 mb-2 shadow-sm animate-[fadeIn_0.2s_ease-out]" id="boxRulesContent">
          <p className="font-extrabold text-[#003366] uppercase text-[10px] tracking-wider mb-1 text-[#e87722]">CÓDIGO DEL MECÁNICO:</p>
          <ul className="space-y-1.5 list-none pl-1">
            <li className="flex items-start gap-2">
              <span className="text-[#e87722] font-black">✓</span>
              <span>Each PLAY is a new learning path. Repetition yields focus.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#e87722] font-black">✓</span>
              <span>Do not be afraid to fail, be afraid of not advancing.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#e87722] font-black">✓</span>
              <span>For an aircraft to fly, it must first take off. This is your TAKEOFF.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#e87722] font-black">✓</span>
              <span>A mechanic never gives up, never retreats, never surrenders.</span>
            </li>
            <li className="flex items-start gap-2 text-justify">
              <span className="text-[#e87722] font-black">✓</span>
              <span>El nuevo "Word Editor" (✏️) te permite registrar cualquier término que aprendas directamente en el hangar. Tus palabras se integran de forma nativa a los 9 juegos de cartas, dictados o SRS Spaced Repetition.</span>
            </li>
          </ul>
        </div>
      )}

      {/* 2. DEPLOYED PROGRESS SECTION */}
      {openSection === 'progress' && (
        <div className="p-4 bg-white border border-[#cbd5e1] rounded-xl text-xs sm:text-sm mb-2 shadow-sm animate-[fadeIn_0.2s_ease-out]" id="boxProgressContent">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-2">
            <span className="font-semibold text-slate-600">Palabras Dominadas (Streak ≥ 10):</span>
            <span className="font-black text-[#003366]" id="textMasteredRate">
              {masteredInActiveBaseCount} / {totalBaseCount} WORDS ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden shadow-inner border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-[#e87722] to-[#c9a227] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-2 italic">
            *Las palabras con racha menor a 10 se consideran en estado de aprendizaje y son candidatas para Spaced Repetition (SRS).
          </p>
        </div>
      )}

      {/* 3. DEPLOYED TMA STATS & UTILITIES SECTION */}
      {openSection === 'tma' && (
        <div className="p-4 bg-white border border-[#cbd5e1] rounded-xl text-xs sm:text-sm space-y-4 mb-2 shadow-sm animate-[fadeIn_0.2s_ease-out]" id="boxTmaContent">
          {/* Streaks row */}
          <div className="grid grid-cols-2 gap-3 bg-[#e6f0ff]/45 p-3 rounded-xl border border-slate-100">
            <div className="text-center">
              <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase">Current Streak</div>
              <div className="text-lg sm:text-xl font-black text-[#e87722]">🔥 {state.streak.current} DAYS</div>
            </div>
            <div className="text-center">
              <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase">Best Streak</div>
              <div className="text-lg sm:text-xl font-black text-[#c9a227]">📊 {state.streak.best} DAYS</div>
            </div>
          </div>

          {/* Session Grades history list */}
          <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="font-bold text-[#003366] block mb-1">HISTORIAL DE SESIONES:</span>
            <div className="grid grid-cols-2 gap-y-1 gap-x-4 text-xs">
              <div>
                <span className="text-slate-500 font-bold">🏆 AVIADOR (100%):</span>{' '}
                <span className="font-extrabold text-[#c9a227]">
                  {state.stats.aviadorSessions.length > 0 ? state.stats.aviadorSessions.join(', ') : 'None'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-bold">🥇 COPA (90%):</span>{' '}
                <span className="font-extrabold text-[#e87722]">
                  {state.stats.copaSessions.length > 0 ? state.stats.copaSessions.join(', ') : 'None'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-bold">🥈 MEDALLA (80%):</span>{' '}
                <span className="font-extrabold text-[#a06010]">
                  {state.stats.medallaSessions.length > 0 ? state.stats.medallaSessions.join(', ') : 'None'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-bold">✈️🔴 PELIGRO (&lt;70%):</span>{' '}
                <span className="font-extrabold text-red-600">
                  {state.stats.peligroSessions.length > 0 ? state.stats.peligroSessions.join(', ') : 'None'}
                </span>
              </div>
            </div>
          </div>

          {/* General motivator quote context */}
          <blockquote className="border-l-4 border-[#e87722] bg-slate-50 p-2.5 rounded-r-md text-[11px] sm:text-xs italic text-[#1e293b]">
            "Do not be afraid to fail. Be afraid of not moving forward. For an aircraft to fly, it must first take off. And this is your TAKEOFF."
          </blockquote>

          {/* Action buttons row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button
              onClick={handleBackupExport}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-white border border-[#cbd5e1] rounded-lg font-bold text-xs text-[#003366] cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <Download size={14} /> EXPORT PROGRESS (JSON)
            </button>

            <label className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-white border border-[#cbd5e1] border-dashed rounded-lg font-bold text-xs text-[#003366] cursor-pointer hover:bg-slate-100 transition-colors text-center">
              <Upload size={14} /> IMPORT PROGRESS
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleBackupImport}
              />
            </label>

            <button
              onClick={handleDownloadStandalone}
              className="w-full col-span-1 sm:col-span-2 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#e87722] hover:bg-[#d0681a] rounded-lg font-black text-xs text-white cursor-pointer transition-colors shadow-sm"
            >
              <Monitor size={14} /> DOWNLOAD OFFLINE SINGLE HTML (📱 PERFECT MOBILE APP)
            </button>
          </div>

          {/* Danger Zone: Reset Button */}
          <div className="pt-2 border-t border-slate-200">
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="w-full flex items-center justify-center gap-1 py-1.5 px-3 bg-red-50 text-[11px] font-bold text-[#c41e3a] border border-[#c41e3a]/30 hover:bg-red-100/50 rounded-lg cursor-pointer transition-colors"
              >
                <RotateCcw size={12} /> RESET ALL PROGRESS
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-red-50 p-2.5 rounded-lg border border-red-200 animate-pulse">
                <span className="text-[11px] font-bold text-[#991b1b] flex-1">¿Estás seguro? Se borrará todo tu avance.</span>
                <button
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                  }}
                  className="py-1 px-3 bg-[#c41e3a] hover:bg-[#991b1b] active:scale-95 text-xs text-white font-black rounded-md cursor-pointer transition-colors"
                >
                  Sí, Borrar
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="py-1 px-3 bg-slate-200 hover:bg-slate-300 active:scale-95 text-xs text-slate-700 font-bold rounded-md cursor-pointer transition-colors"
                >
                  No
                </button>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
