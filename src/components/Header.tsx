import React from 'react';

export default function Header() {
  return (
    <header className="bg-[#001a33] text-white border-b-2 border-[#e87722]/30 py-4 px-6 relative shadow-md">
      <div className="max-w-2xl mx-auto flex items-center gap-4">
        <div className="w-11 h-11 bg-[#e87722] rounded-full flex items-center justify-center text-xl shadow-[0_4px_15px_rgba(232,119,34,0.4)] animate-[pulse_3s_infinite_ease-in-out]" id="aviationLogo">
          ✈️
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-[4px] leading-none mb-0.5 text-white">MMA</h1>
          <p className="text-[10px] sm:text-xs font-bold tracking-[1px] text-[#e87722] uppercase">
            MECHANIC MAINTENANCE OF AIRCRAFT
          </p>
        </div>
      </div>
      <div className="h-0.5 w-full bg-gradient-to-r from-[#e87722] via-[#c9a227] to-transparent mt-3.5" />
    </header>
  );
}
