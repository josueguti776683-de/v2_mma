import React from 'react';
import { 
  BookOpen, 
  Volume2, 
  FastForward, 
  Keyboard, 
  MapPin, 
  Activity, 
  Compass, 
  Award, 
  Dumbbell 
} from 'lucide-react';

interface PlayMode {
  id: string;
  name: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

interface PlayCardsListProps {
  onSelectPlay: (playId: string) => void;
}

export default function PlayCardsList({ onSelectPlay }: PlayCardsListProps) {
  const displays: PlayMode[] = [
    {
      id: 'play1',
      name: 'PLAY 1',
      title: 'FLASH-CARDS',
      desc: 'The Micro Session. Learn 4 random aircraft mechanic terms.',
      icon: <BookOpen size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play2',
      name: 'PLAY 2',
      title: 'AUDIO TTS',
      desc: 'Listen & Learn. Voice speaker plays upon card loading.',
      icon: <Volume2 size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play3',
      name: 'PLAY 3',
      title: 'FULL AUDIO CONTEXT',
      desc: 'Full AMM context sentence reading. Pitch & volume meters.',
      icon: <FastForward size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play4',
      name: 'PLAY 4',
      title: 'AUDIO DICTATION',
      desc: 'The text is hidden. Hear spelling, then write correct technical verbs.',
      icon: <Keyboard size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play5',
      name: 'PLAY 5',
      title: 'SMART SRS REVIEW',
      desc: 'Spaced repetition training calendar. Priority reviews.',
      icon: <MapPin size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play6',
      name: 'PLAY 6',
      title: 'MIXED PRACTICE',
      desc: 'Pondered mistake probability selects words you struggle with.',
      icon: <Activity size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play7',
      name: 'PLAY 7',
      title: 'HANGAR SCENARIOS',
      desc: '10 interactive scenario reports. Match correct verbs or write them.',
      icon: <Compass size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play8',
      name: 'PLAY 8',
      title: 'CAREER LEVELS',
      desc: 'Climb status ranks. Blocked tiers require mastered success scores.',
      icon: <Award size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play9',
      name: 'PLAY 9',
      title: 'DAILY WORKOUT',
      desc: 'Select correct technical verb between similar-subject distractors.',
      icon: <Dumbbell size={24} className="text-[#e87722]" />,
    },
    {
      id: 'play10',
      name: 'PLAY 10',
      title: 'SOLO TEST',
      desc: 'Examen de evaluación técnica directa. Sin ayudas ni pistas progresivas.',
      icon: <Award size={24} className="text-[#e87722]" />,
    },
  ];

  return (
    <div className="flex flex-col gap-3.5 w-full" id="playsGrid">
      {displays.map((mode, i) => (
        <button
          key={mode.id}
          onClick={() => onSelectPlay(mode.id)}
          className="relative text-left bg-gradient-to-r from-[#003366] to-[#001a33] border-2 border-[#e87722] rounded-2xl p-4 sm:p-5 hover:translate-x-1 sm:hover:translate-x-2 hover:shadow-md active:scale-[0.99] transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 group overflow-hidden w-full"
          id={`card-${mode.id}`}
        >
          {/* subtle background glow */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-[#e87722]/5 rounded-l-full filter blur-xl group-hover:bg-[#e87722]/10 transition-colors" />

          <div className="flex-1 min-w-0 pr-2">
            <span className="text-[10px] uppercase tracking-widest font-black text-[#e87722]">
              {mode.name}
            </span>
            <h3 className="text-base sm:text-lg font-black text-white mt-0.5 mb-1 leading-tight group-hover:text-[#ffe4d0] transition-colors">
              {mode.title}
            </h3>
            <p className="text-xs text-slate-300 leading-normal line-clamp-2">
              {mode.desc}
            </p>
          </div>
          
          <div className="flex-shrink-0 p-3 bg-white/5 rounded-full border border-white/10 group-hover:bg-[#e87722]/15 group-hover:border-[#e87722]/50 transition-all shadow-inner">
            {mode.icon}
          </div>
        </button>
      ))}
    </div>
  );
}
