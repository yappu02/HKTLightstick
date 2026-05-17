import { useState, useMemo, useRef, useEffect } from 'react';
import { AdminModal } from './AdminModal';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Heart, HelpCircle, X, Flashlight, LayoutGrid } from 'lucide-react';
import { HKT48_MEMBERS, TRANSLATIONS, NAMED_COLORS, COLOR_METADATA } from './constants';
import { Language, Member } from './types';

// Helper for Color Circle in List View
const ColorBadge = ({ colorCode, lang }: { colorCode: string; lang: Language }) => {
  const namedColor = NAMED_COLORS[colorCode?.toUpperCase()] || { JP: '?', KR: '?', EN: '?' };
  const colorName = namedColor[lang];
  return (
    <div className="flex flex-col items-center">
      <div 
        className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-white shadow-md flex flex-col items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: colorCode }}
      >
        <div className="absolute inset-x-1 top-0 h-1/2 bg-white/20 rounded-t-full" />
        <div className={`flex flex-col items-center justify-center z-10 px-1 relative w-full h-full ${colorCode?.toUpperCase() === '#FFFFFF' ? '' : 'drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.4)]'}`}>
          <span className={`font-black text-[6px] md:text-[9px] leading-[1.1] uppercase tracking-tighter text-center line-clamp-2 w-full break-all ${colorCode?.toUpperCase() === '#FFFFFF' ? 'text-black' : 'text-white'}`}>
            {colorName}
          </span>
        </div>
      </div>
    </div>
  );
};

const getTeamColor = (team: string) => {
  if (team === 'H') return '#6CBA4D';
  if (team === 'KIV') return '#5791D1';
  return '#cccccc';
};

// Member List Item Component
const MemberListItem = ({ member, onClick, lang }: { member: Member; onClick: () => void; lang: Language; key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="flex flex-col justify-between items-center gap-2 cursor-pointer p-1 h-full transform-gpu will-change-transform will-change-opacity"
  >
    <div className="flex flex-col w-full bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex-1 items-center pt-3 md:pt-4">
      <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm shrink-0 transform-gpu bg-gray-50">
        <img src={member.image} alt={member.name[lang] || ''} className="w-full h-full object-cover object-top" loading="lazy" decoding="async" />
      </div>
      <div className="flex-1 flex items-center justify-center px-1 py-1 md:py-2 text-center break-words min-h-[30px] w-full">
        <span className="text-[11px] md:text-[14px] font-black text-gray-700 tracking-tight leading-tight whitespace-pre-wrap px-1">
          {member.name[lang] || member.name.KR || member.name.JP}
        </span>
      </div>
      <div 
        className="py-1 px-2 flex items-center justify-center w-full mt-auto"
        style={{ backgroundColor: getTeamColor(member.team) }}
      >
        <span className="text-[7.5px] md:text-[9px] font-black text-white uppercase tracking-wider text-center line-clamp-1">
          {member.team === 'Trainee' ? (lang === 'KR' ? '연구생' : lang === 'JP' ? '研究生' : 'Trainee') : `Team ${member.team}`}
        </span>
      </div>
    </div>
    <div className="flex gap-1 shrink-0 justify-center">
      <ColorBadge colorCode={member.colors[0]} lang={lang} />
      <ColorBadge colorCode={member.colors[1]} lang={lang} />
    </div>
  </motion.div>
);

// Helper to get darker text color for light penlight colors on the handle label
const getHandleTextColor = (hex: string) => {
  const upper = (hex || '').toUpperCase();
  if (upper === '#FFFFFF') return '#333333';
  if (upper === '#FFD400') return '#C2A300'; // Darker Yellow
  if (upper === '#FF2424') return '#CC0000'; // Darker Red
  if (upper === '#B2EBF4') return '#0095A6'; // Darker Sky Blue
  if (upper === '#3DDB6F') return '#009940'; // Darker Green
  if (upper === '#6CBA4D') return '#479927'; // Darker Green
  if (upper === '#F3B75C') return '#CC8822'; // Darker Orange
  if (upper === '#F8ABA6') return '#D9665C'; // Darker Pink
  if (upper === '#FFC4EB') return '#D665B1'; // Darker Light Pink
  if (upper === '#E2B0FF') return '#9E42D9'; // Darker Light Purple
  if (upper === '#91DEC0') return '#3A9C74'; // Darker Emerald
  if (upper === '#CCCCCC') return '#666666'; // Darker Gray
  return upper;
};

// Realistic Penlight Component
const Penlight = ({ 
  color, 
  otherColor,
  isActive, 
  onPowerToggle, 
  onNext, 
  onPrev, 
  text,
  lang,
  onClick
}: { 
  color: string;
  otherColor?: string;
  isActive: boolean;
  onPowerToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
  text: string;
  lang: Language;
  onClick?: () => void;
}) => {
  const isColorWhite = color.toUpperCase() === '#FFFFFF';
  const isOtherColorWhite = otherColor?.toUpperCase() === '#FFFFFF';
  const isDoubleWhite = isColorWhite && isOtherColorWhite;

  let penlightTextColor = color;
  if (isColorWhite) {
    if (otherColor && !isOtherColorWhite) {
      penlightTextColor = otherColor;
    } else {
      penlightTextColor = '#333333';
    }
  }

  const chars = text.trim().replace(/\s/g, '').split('');
  const charCount = chars.length;

  const getStyle = () => {
    let fontSize = 38;
    if (charCount >= 5) fontSize = 32;

    if (lang === 'KR') {
      let spacing = '0.25rem';
      if (charCount <= 3) spacing = '2.5rem';
      else if (charCount === 4) spacing = '1.5rem';
      else if (charCount === 5) spacing = '0.8rem';
      else if (charCount === 6) spacing = '0.4rem';
      else spacing = '0.2rem';
      return { fontSize, spacing };
    } else if (lang === 'JP') {
      let spacing = '0.25rem';
      if (charCount <= 3) spacing = '2.5rem';
      else if (charCount === 4) spacing = '1.0rem';
      else if (charCount === 5) spacing = '0.8rem';
      else if (charCount === 6) spacing = '0.4rem';
      else spacing = '0.2rem';
      return { fontSize, spacing };
    } else {
      const maxW = 280;
      fontSize = 28;
      if (charCount * fontSize * 0.6 > maxW) {
        fontSize = Math.max(14, Math.floor(maxW / (charCount * 0.6)));
      }
      return { fontSize, spacing: '0' };
    }
  };

  const { fontSize, spacing } = getStyle();

  return (
    <div className={`relative flex flex-col items-center ${isActive ? 'z-20' : 'opacity-90 z-10'}`} onClick={onClick}>
      <div className="relative w-28 h-[460px] flex flex-col items-center drop-shadow-2xl cursor-pointer">
        <div 
          className="w-24 h-[18px] rounded-t-full shadow-inner z-10 border-b border-black/5 transform-gpu" 
          style={{ backgroundColor: isActive ? color : '#e5e7eb', filter: 'brightness(0.9)' }}
        />
        <div className={`relative w-24 h-[340px] bg-white/20 flex flex-col items-center justify-center overflow-hidden border-x shadow-[inset_0_0_15px_rgba(255,255,255,0.2)] transform-gpu ${isDoubleWhite && isActive ? 'border-black' : 'border-white/20'}`}>
          <div className="absolute inset-y-0 w-16 bg-white/5 pointer-events-none transform-gpu" />
          
          <motion.div 
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.6, ease: "circOut" }}
            className="absolute inset-0 z-0 transform-gpu will-change-opacity pointer-events-none"
            style={{ boxShadow: `0 0 60px 20px ${color}` }}
          />

          <motion.div 
            animate={{ 
              opacity: isActive ? 0.95 : 0.05,
              scaleX: isActive ? 1 : 0.92
            }}
            transition={{ duration: 0.6, ease: "circOut" }}
            style={{ backgroundColor: color }}
            className="w-20 h-[99%] rounded-sm relative transform-gpu will-change-transform will-change-opacity z-10"
          >
            <div className="absolute left-1 top-0 w-3.5 h-full bg-gradient-to-r from-white/60 to-transparent transform-gpu" />
            <div className="absolute right-1 top-0 w-2.5 h-full bg-black/5 transform-gpu" />
          </motion.div>
          <div className="absolute inset-x-0 inset-y-4 flex items-center justify-center pointer-events-none z-20">
            <div 
              className="select-none flex items-center justify-center w-full h-full"
              style={{ fontFamily: lang === 'KR' ? 'var(--font-kr-trendy)' : 'var(--font-serif)', opacity: isActive ? 1 : 0.3 }}
            >
              {lang === 'EN' ? (
                <div 
                  className="whitespace-nowrap font-black flex items-center justify-center origin-center"
                  style={{ 
                    fontSize: `${fontSize}px`,
                    transform: 'rotate(90deg)',
                    color: isActive ? penlightTextColor : '#333333',
                    textShadow: isActive 
                      ? `-2px -2px 0 #fff, 0 -2px 0 #fff, 2px -2px 0 #fff, 2px 0 0 #fff, 2px 2px 0 #fff, 0 2px 0 #fff, -2px 2px 0 #fff, -2px 0 0 #fff, -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff, 0 0 10px rgba(255,255,255,0.8), 0 0 20px ${color}`
                      : 'none',
                    filter: isActive ? `drop-shadow(0 0 4px ${color})` : 'none',
                    fontWeight: 900,
                    letterSpacing: '0.05em'
                  }}
                >
                  {text}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center leading-[0.75] tracking-tight">
                  {chars.map((char, i) => (
                    <span 
                      key={i} 
                      className="leading-none relative font-black"
                      style={{ 
                        fontSize: `${fontSize}px`,
                        marginBottom: i === chars.length - 1 ? 0 : spacing,
                        color: isActive ? penlightTextColor : '#333333',
                        textShadow: isActive 
                          ? `-2px -2px 0 #fff, 0 -2px 0 #fff, 2px -2px 0 #fff, 2px 0 0 #fff, 2px 2px 0 #fff, 0 2px 0 #fff, -2px 2px 0 #fff, -2px 0 0 #fff, -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff, 0 0 10px rgba(255,255,255,0.8), 0 0 20px ${color}`
                          : 'none',
                        filter: isActive ? `drop-shadow(0 0 4px ${color})` : 'none',
                        fontWeight: 900
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-black/10 pointer-events-none" />
        </div>
        <div 
          className="w-28 h-[30px] -mt-2 z-20 shadow-lg border-b-4 border-black/20 flex flex-col items-center justify-center rounded-t-sm"
          style={{ backgroundColor: isActive ? color : '#d1d5db' }}
        >
          <div className="w-full h-0.5 bg-white/40 absolute top-0" />
        </div>
        <div className="relative w-24 h-56 bg-white border-x border-b border-gray-200 rounded-b-[2.5rem] shadow-2xl flex flex-col items-center pt-2">
          <div className="absolute inset-x-2 top-0 h-24 bg-white border-x border-b border-gray-200 rounded-t-full rounded-b-[2rem] shadow-sm z-0">
             <div className="absolute top-3 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gray-100 rounded-full" />
          </div>
          <div className="relative w-full h-24 z-10 flex justify-center items-start pt-6">
            <div className="relative w-20 flex justify-center">
              <button 
                onClick={(e) => { e.stopPropagation(); onPowerToggle(); }}
                className="absolute -top-1 w-11 h-11 rounded-full bg-white border border-gray-400 shadow-md flex items-center justify-center hover:bg-gray-50 active:scale-90 transition-all z-20"
              >
                 <div className={`w-7 h-7 rounded-full border border-gray-200 transition-all duration-300 flex items-center justify-center ${isActive ? 'bg-red-500/10' : 'bg-transparent'}`}>
                    <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'bg-gray-300'}`} />
                 </div>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onPrev(); }}
                className="absolute top-6 left-0 w-7 h-7 rounded-full bg-white border border-gray-400 shadow-sm flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all"
              >
                 <div className="w-3 h-3 rounded-full border border-gray-200" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onNext(); }}
                className="absolute top-6 right-0 w-7 h-7 rounded-full bg-white border border-gray-400 shadow-sm flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all"
              >
                 <div className="w-3 h-3 rounded-full border border-gray-200" />
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-col items-center z-10 w-full px-1">
            <div className="flex flex-row items-center justify-center px-1 py-1.5 rounded-full bg-gray-50/80 border border-gray-100 shadow-sm w-full overflow-hidden">
                <span 
                  className="text-[10px] font-black leading-none tracking-tighter whitespace-pre-wrap text-center break-words"
                  style={{ color: isActive ? getHandleTextColor(color) : 'rgba(156, 163, 175, 0.9)' }}
                >
                  {NAMED_COLORS[color.toUpperCase()]?.[lang] || color}
                </span>
            </div>
          </div>
          <div className="absolute inset-x-6 bottom-4 h-0.5 bg-gray-100 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('hkt48_members');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const today = new Date().toISOString().split('T')[0];
        const active = parsed.filter((m: Member) => !m.graduationDate || m.graduationDate >= today);
        if (active.length > 0) return active;
      } catch(e) {}
    }
    return HKT48_MEMBERS;
  });

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const active = members.filter((m: Member) => !m.graduationDate || m.graduationDate >= today);
    if (active.length !== members.length) {
      setMembers(active);
    } else {
      localStorage.setItem('hkt48_members', JSON.stringify(members));
    }
  }, [members]);

  const [lang, setLang] = useState<Language>('JP');
  const [selectedTeam, setSelectedTeam] = useState<'ALL' | 'H' | 'KIV' | 'Trainee'>('ALL');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(members[0]?.id || null);
  const [showHelp, setShowHelp] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showMemberList, setShowMemberList] = useState(true);
  const [viewMode, setViewMode] = useState<'simulator' | 'list'>('list');
  
  const [isPowerOn, setIsPowerOn] = useState(true);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const memberRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({});

  const [lightColor1, setLightColor1] = useState(members[0]?.colors[0] || '#FFFFFF');
  const [lightColor2, setLightColor2] = useState(members[0]?.colors[1] || '#FFFFFF');
  
  const [activeListIndex, setActiveListIndex] = useState<number>(0);
  
  const t = TRANSLATIONS[lang];

  const filteredMembers = useMemo(() => 
    selectedTeam === 'ALL' ? members : members.filter(m => m.team === selectedTeam),
    [members, selectedTeam]
  );

  const LOOP_COUNT = 15;
  const extendedMembers = useMemo(() => {
    return Array.from({ length: LOOP_COUNT }).flatMap((_, i) => 
      filteredMembers.map(m => ({ ...m, uniqueKey: `${m.id}-${i}`, groupIndex: i }))
    );
  }, [filteredMembers]);

  useEffect(() => {
    const middleGroupIndex = Math.floor(LOOP_COUNT / 2);
    const existingIdx = filteredMembers.findIndex(m => m.id === selectedMemberId);
    const idx = existingIdx === -1 ? 0 : existingIdx;
    
    setActiveListIndex(middleGroupIndex * filteredMembers.length + idx);
    
    if (existingIdx === -1 && filteredMembers[0]) {
      setSelectedMemberId(filteredMembers[0].id);
      setLightColor1(filteredMembers[0].colors[0]);
      setLightColor2(filteredMembers[0].colors[1]);
    }
  }, [filteredMembers, selectedMemberId]);

  useEffect(() => {
    if (viewMode === 'simulator' && memberRefs.current[activeListIndex]) {
      requestAnimationFrame(() => {
        memberRefs.current[activeListIndex]?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      });
    }
  }, [viewMode, activeListIndex]);

  const handleGridMemberClick = (member: Member) => {
    setSelectedMemberId(member.id);
    setLightColor1(member.colors[0]);
    setLightColor2(member.colors[1]);
    if (!isPowerOn) setIsPowerOn(true); 
    
    const middleGroupIndex = Math.floor(LOOP_COUNT / 2);
    const idx = filteredMembers.findIndex(m => m.id === member.id);
    setActiveListIndex(middleGroupIndex * filteredMembers.length + idx);
    
    setViewMode('simulator');
    setShowMemberList(true);
  };

  const handleSimulatorMemberClick = (member: Member, globalIndex: number) => {
    setSelectedMemberId(member.id);
    setActiveListIndex(globalIndex);
    setLightColor1(member.colors[0]);
    setLightColor2(member.colors[1]);
    if (!isPowerOn) setIsPowerOn(true); 
  };

  const navigateMember = (direction: 'next' | 'prev') => {
    if (extendedMembers.length === 0) return;
    
    let nextIndex = activeListIndex;
    if (direction === 'next') {
      nextIndex = activeListIndex + 1;
    } else {
      nextIndex = activeListIndex - 1;
    }

    if (nextIndex < 0) nextIndex = extendedMembers.length - 1;
    if (nextIndex >= extendedMembers.length) nextIndex = 0;

    const member = extendedMembers[nextIndex];
    setSelectedMemberId(member.id);
    setActiveListIndex(nextIndex);
    setLightColor1(member.colors[0]);
    setLightColor2(member.colors[1]);
  };

  const cycleLanguage = () => {
    const languages: Language[] = ['JP', 'KR', 'EN'];
    const currentIndex = languages.indexOf(lang);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLang(languages[nextIndex]);
  };

  const handleTeamClick = (team: 'ALL' | 'H' | 'KIV' | 'Trainee') => {
    setSelectedTeam(team);
  };

  const displayNames = useMemo(() => {
    const member = members.find(m => m.id === selectedMemberId);
    if (!member) return { left: "HKT48", right: "HKT48", full: "HKT48" };
    
    const nameVal = member.name[lang] || member.name.KR || member.name.JP;
    
    if (lang === 'EN') {
      const parts = (member.name.EN || member.name.KR || member.name.JP).split(' ');
      return {
        left: parts[0],
        right: parts[1] || parts[0],
        full: member.name.EN || member.name.KR
      };
    }
    
    return {
      left: nameVal,
      right: nameVal,
      full: nameVal
    };
  }, [members, selectedMemberId, lang]);

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden font-sans bg-white select-none">
      <div className="flex-1 flex flex-col min-w-0 bg-white relative overflow-hidden">
        <header className="z-50 bg-white/90 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-gray-100 h-16 shrink-0 shadow-sm">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => handleTeamClick('ALL')}
            onDoubleClick={() => setShowAdminModal(true)}
          >
            <div className="w-10 h-10 bg-[#121212] rounded-3xl flex items-center justify-center text-white font-bold text-xl shadow-md">
              H
            </div>
            <div className="flex flex-col justify-center leading-none">
              <h1 className="text-xl font-black tracking-tighter text-[#121212]">HKT48</h1>
            </div>
          </motion.div>

          <div className="flex items-center gap-3 relative">
            <button 
              onClick={() => {
                setViewMode(viewMode === 'list' ? 'simulator' : 'list');
              }}
              className="p-2 rounded-full border border-[#121212] hover:bg-[#121212] hover:text-white transition-all shadow-sm group"
            >
              {viewMode === 'list' ? <Flashlight className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
            </button>
            <button onClick={() => setShowHelp(true)} className="p-2 rounded-full border border-[#121212] hover:bg-[#121212] hover:text-white transition-all shadow-sm"><HelpCircle className="w-5 h-5" /></button>
            <button onClick={cycleLanguage} className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#121212] hover:bg-[#121212] hover:text-white transition-all font-bold text-xs uppercase tracking-wider shadow-sm">
              <Globe className="w-4 h-4" /><span>{lang}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-start overflow-hidden relative min-h-0 pt-6">

          <AnimatePresence mode="wait">
            {viewMode === 'list' ? (
              <motion.div 
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex-1 flex flex-col overflow-hidden relative"
              >
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40 transform-gpu">
                  <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-100 rounded-full blur-[80px] transform-gpu will-change-transform" />
                  <div className="absolute bottom-[-5%] right-[-10%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-[100px] transform-gpu will-change-transform" />
                  <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-yellow-50 rounded-full blur-[60px] transform-gpu will-change-transform" />
                </div>

                <div className="relative z-10 flex w-full overflow-x-auto no-scrollbar gap-2 px-4 py-2 shrink-0 justify-start sm:justify-center">
                  {(['ALL', 'H', 'KIV', 'Trainee'] as const).map((team) => (
                    <button
                      key={team}
                      onClick={() => handleTeamClick(team)}
                      className={`px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-black transition-all flex items-center justify-center border-2 border-[#121212] flex-nowrap whitespace-nowrap shrink-0 ${
                        selectedTeam === team ? 'bg-[#121212] text-white shadow-md' : 'bg-white/90 text-[#121212] opacity-60 hover:opacity-100 hover:bg-gray-50'
                      }`}
                    >
                      <span className="leading-tight text-center whitespace-nowrap px-1">{team === 'ALL' ? t.all : team === 'H' ? t.teamH : team === 'KIV' ? t.teamKIV : t.trainee}</span>
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto no-scrollbar w-full py-4 px-6 relative">
                  <div className="grid grid-cols-3 gap-y-3 gap-x-2 md:gap-x-4 w-full max-w-5xl mx-auto">
                    {filteredMembers.map((member) => (
                      <MemberListItem key={member.id} member={member} lang={lang} onClick={() => handleGridMemberClick(member)} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="simulator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex-1 flex flex-col items-center overflow-hidden relative"
              >
                <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col p-1.5 bg-white/90 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-full gap-2 border-2 border-[#121212] z-50">
                  {(['ALL', 'H', 'KIV', 'Trainee'] as const).map((team) => (
                    <button
                      key={team}
                      onClick={() => handleTeamClick(team)}
                      className={`w-auto min-w-[2.5rem] px-2 h-10 sm:min-w-[3rem] sm:h-12 rounded-full text-[10px] sm:text-xs font-black transition-all flex items-center justify-center whitespace-nowrap shrink-0 ${
                        selectedTeam === team ? 'bg-[#121212] text-white scale-[1.02] shadow-md' : 'text-[#121212] opacity-40 hover:opacity-100 hover:bg-gray-50'
                      }`}
                    >
                      <span className="leading-tight text-center whitespace-nowrap px-1 text-[8px] sm:text-[10px] break-keep">{team === 'ALL' ? t.all : team === 'H' ? t.teamH : team === 'KIV' ? t.teamKIV : t.trainee}</span>
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {showMemberList && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-0 left-0 w-full shrink-0 flex flex-col items-center overflow-hidden bg-transparent z-50 transform-gpu will-change-transform will-change-opacity">
                      <div ref={scrollRef} className="w-full overflow-x-auto no-scrollbar pt-4 pb-2 snap-x snap-mandatory transform-gpu">
                        <motion.div className="flex gap-5 px-[calc(50vw-2.5rem)] md:px-[calc(50vw-2.5rem)] pb-2 min-w-max transform-gpu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={selectedTeam}>
                          {extendedMembers.map((member, index) => (
                            <button
                              key={member.uniqueKey}
                              ref={(el) => { memberRefs.current[index] = el; }}
                              onClick={() => handleSimulatorMemberClick(member, index)}
                              className="flex flex-col items-center gap-2 group relative transition-transform hover:-translate-y-1 active:scale-95 snap-center shrink-0 w-14 transform-gpu"
                            >
                              <div className={`w-14 h-14 rounded-full overflow-hidden border-2 transition-all shadow-md transform-gpu bg-gray-50 ${activeListIndex === index ? 'border-[#121212] scale-110 ring-4 ring-[#121212]/10' : 'border-white grayscale group-hover:grayscale-0'}`}>
                                <img src={member.image} alt={member.name[lang] || ''} className="w-full h-full object-cover object-top" loading="lazy" decoding="async" />
                              </div>
                              <span className={`text-[10px] drop-shadow-md font-black tracking-tight transition-colors whitespace-nowrap ${activeListIndex === index ? 'text-[#121212]' : 'text-gray-400'}`}>
                                {(member.name[lang] || member.name.KR || member.name.JP).split(' ').pop()}
                              </span>
                            </button>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="w-full flex-1 flex flex-col items-center justify-start overflow-hidden pt-6 mt-4 min-[400px]:pt-10 min-[400px]:mt-6 md:pt-12 md:mt-8">
                  <div className="flex gap-4 sm:gap-8 items-end justify-center w-full max-w-2xl pl-12 pr-4 sm:pl-0 sm:pr-0 scale-[0.75] min-[375px]:scale-[0.8] min-[390px]:scale-[0.85] min-[410px]:scale-[0.9] sm:scale-[0.95] md:scale-100 lg:scale-[1.1] [@media(max-height:750px)]:scale-[0.8] [@media(max-height:680px)]:scale-[0.75] origin-bottom transition-transform">
                    <Penlight 
                      color={lightColor1} 
                      otherColor={lightColor2} 
                      isActive={isPowerOn} 
                      onPowerToggle={() => setIsPowerOn(!isPowerOn)} 
                      onNext={() => navigateMember('next')} 
                      onPrev={() => navigateMember('prev')} 
                      text={displayNames.left} 
                      lang={lang} 
                    />
                    <Penlight 
                      color={lightColor2} 
                      otherColor={lightColor1} 
                      isActive={isPowerOn} 
                      onPowerToggle={() => setIsPowerOn(!isPowerOn)} 
                      onNext={() => navigateMember('next')} 
                      onPrev={() => navigateMember('prev')} 
                      text={displayNames.right} 
                      lang={lang} 
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-5 overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#121212 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }} />
      </div>

      <AnimatePresence>
        {showAdminModal && (
          <AdminModal 
            members={members} 
            onSave={(newMembers) => {
              setMembers(newMembers);
            }} 
            onClose={() => setShowAdminModal(false)}
            lang={lang}
            onChangeLang={cycleLanguage}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showHelp && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm" onClick={() => setShowHelp(false)}>
            <motion.div initial={{ scale: 0.9, x: '-50%', y: '-40%', opacity: 0 }} animate={{ scale: 1, x: '-50%', y: '-50%', opacity: 1 }} exit={{ scale: 0.9, x: '-50%', y: '-40%', opacity: 0 }} className="absolute top-1/2 left-1/2 bg-white border-2 border-[#121212] p-8 rounded-3xl shadow-2xl w-[90%] max-w-sm max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
              <button onClick={() => setShowHelp(false)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="w-5 h-5" /></button>
              <h2 className="text-xl font-bold text-[#121212] mb-4 text-center">{t.helpModal.title}</h2>
              <div className="space-y-3 mb-6 overflow-y-auto max-h-[60vh] pr-2 text-center">
                {t.helpModal.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[#121212] text-sm break-keep leading-relaxed">{p}</p>
                ))}
              </div>
              <button onClick={() => setShowHelp(false)} className="w-full py-3 bg-[#121212] text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shrink-0">
                {lang === 'KR' ? '닫기' : lang === 'JP' ? '閉じる' : 'Close'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
