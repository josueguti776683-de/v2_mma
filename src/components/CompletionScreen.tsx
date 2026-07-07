import React from 'react';
import { Award, RotateCcw, ArrowRight, Home, ShieldAlert, Sparkles } from 'lucide-react';

interface CompletionScreenProps {
  errors: number;
  total: number;
  playTitle: string;
  onAgain: () => void;
  onNext: () => void;
  onHome: () => void;
  onFastTest?: () => void;
}

export default function CompletionScreen({
  errors,
  total,
  playTitle,
  onAgain,
  onNext,
  onHome,
  onFastTest,
}: CompletionScreenProps) {
  
  // Grade evaluation factors
  let gradePercent = '100%';
  let title = 'AVIADOR';
  let badgeIcon = '🏆';
  let themeColor = 'text-[#c9a227]';
  let cardBorder = 'border-[#c9a227]/30';
  let iconClass = 'animate-[pulse_1.5s_infinite_ease-in-out_alternate]';
  let customStyle = 'rgba(201,162,39,0.1)';
  
  let message = 'WELCOME TO VICTORY. A MECHANIC NEVER RETREATS, NEVER SURRENDERS, NEVER GIVES UP. THAT IS WHY WE ARE TECHNICIANS. NOW CONGRATULATIONS, YOU ARE THE BEST.';

  if (errors === 0) {
    // defaults are perfect for 0 errors
  } else if (errors <= 3) {
    gradePercent = '90%';
    title = 'COPA';
    badgeIcon = '🥇';
    themeColor = 'text-[#e87722]';
    cardBorder = 'border-[#e87722]/30';
    iconClass = 'animate-[pulse_2s_infinite_ease-in-out]';
    message = 'EXCELLENT WORK. YOU ARE CLOSE TO PERFECTION. FIX THOSE SMALL ERRORS AND YOU WILL BE AVIADOR.';
    customStyle = 'rgba(232,119,34,0.1)';
  } else if (errors <= 6) {
    gradePercent = '80%';
    title = 'MEDALLA';
    badgeIcon = '🥈';
    themeColor = 'text-amber-700';
    cardBorder = 'border-amber-400/30';
    iconClass = '';
    message = 'DO NOT CRY LIKE A LITTLE GIRL. YOU MADE MISTAKES, NOW LEARN FROM THEM AND PRACTICE AGAIN. YOU WILL ACHIEVE IT. A MECHANIC DOES NOT GIVE UP, A MECHANIC FIXES AND RETRIES.';
    customStyle = 'rgba(180,83,9,0.1)';
  } else {
    gradePercent = '<70%';
    title = 'PELIGRO';
    badgeIcon = '✈️';
    themeColor = 'text-[#c41e3a]';
    cardBorder = 'border-[#c41e3a]/30';
    iconClass = 'animate-[bounce_1s_infinite_alternate] text-red-600';
    message = 'WARNING: TOO MANY ERRORS. THIS AIRCRAFT NEEDS MAINTENANCE. GO BACK TO THE HANGAR AND PRACTICE MORE. YOU CAN DO IT.';
    customStyle = 'rgba(196,30,58,0.1)';
  }

  return (
    <div className="space-y-6 pt-4 max-w-md mx-auto" id="screenCompletionAward">
      
      {/* Visual Medal Award Card */}
      <div 
        className={`bg-white border-2 rounded-2xl p-6 text-center shadow-lg space-y-4 ${cardBorder}`}
        style={{ boxShadow: `0 8px 30px ${customStyle}` }}
      >
        <div className={`text-7xl ${iconClass} flex justify-center`} id="awardIconNode">
          {badgeIcon}
        </div>
        
        <div className="space-y-0.5">
          <div className="text-[10px] font-black tracking-widest text-[#e87722] uppercase font-mono">
            Rendimiento Técnico FAA
          </div>
          <h2 className={`text-3xl font-black tracking-tighter ${themeColor}`}>
            {gradePercent} - {title}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 italic bg-slate-50 p-4 border border-slate-200 rounded-xl leading-relaxed text-justify">
          "{message}"
        </p>
      </div>

      {/* Summary report statistics */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5">
        <span className="font-black text-xs text-[#003366] uppercase tracking-wider block border-b border-slate-100 pb-1.5 flex items-center gap-1">
          <ShieldAlert size={14} className="text-[#e87722]" /> INFORME DE BITÁCORA DEL MECÁNICO
        </span>
        
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-slate-400 font-extrabold uppercase text-[9px] block">Play Mode</span>
            <span className="font-extrabold text-[#003366] tracking-tight">{playTitle}</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-slate-400 font-extrabold uppercase text-[9px] block">Error Discrepancies</span>
            <span className="font-extrabold text-[#c41e3a]">{errors} Failures logged</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-slate-400 font-extrabold uppercase text-[9px] block">Total words reviewed</span>
            <span className="font-black text-slate-700">{total} Items total</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl">
            <span className="text-slate-400 font-extrabold uppercase text-[9px] block">Certify Rating</span>
            <span className={`font-black uppercase tracking-wider text-[10px] sm:text-xs ${themeColor}`}>
              🥇 {title} PASS
            </span>
          </div>
        </div>
      </div>

      {/* 3 action button triggers */}
      <div className="space-y-2.5 pt-2">
        <button
          onClick={onAgain}
          className="w-full flex items-center justify-between p-4 bg-[#e87722] hover:bg-[#d0681a] rounded-xl text-white font-black text-sm uppercase cursor-pointer hover:shadow-lg transition-all"
        >
          <span className="flex items-center gap-2">
            <RotateCcw size={18} /> RE-ORIENT DRILL (AGAIN)
          </span>
          <span className="text-xs font-extrabold bg-white/15 px-2.5 py-0.5 rounded-full">
            ↻
          </span>
        </button>

        <button
          onClick={onNext}
          className="w-full flex items-center justify-between p-4 bg-[#2d6a4f] hover:bg-[#1f4a36] rounded-xl text-white font-black text-sm uppercase cursor-pointer hover:shadow-lg transition-all"
        >
          <span className="flex items-center gap-2">
            <ArrowRight size={18} /> FRESH RUN (NEXT)
          </span>
          <span className="text-xs font-extrabold bg-black/15 px-2.5 py-0.5 rounded-full">
            &rarr;
          </span>
        </button>

        {onFastTest && (
          <button
            onClick={onFastTest}
            className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-[#003366] to-[#001f3f] hover:from-[#002244] hover:to-[#001122] rounded-xl text-white font-black text-sm uppercase cursor-pointer hover:shadow-lg transition-all border-2 border-[#e87722]"
          >
            <span className="flex items-center gap-2">
              <Sparkles size={18} className="text-[#e87722] animate-pulse" /> PRUEBA RÁPIDA: (FAST TEST)
            </span>
            <span className="text-xs font-extrabold bg-[#e87722] text-white px-2.5 py-0.5 rounded-full">
              FAST
            </span>
          </button>
        )}

        <button
          onClick={onHome}
          className="w-full flex items-center justify-center gap-2 p-3.5 bg-[#003366] hover:bg-[#002244] rounded-xl text-white font-bold text-xs uppercase cursor-pointer transition-colors"
        >
          <Home size={16} /> RETURN HOME MENU
        </button>
      </div>

    </div>
  );
}
