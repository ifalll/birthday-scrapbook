import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  onOpen: () => void;
}

export default function EnvelopeView({ onOpen }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  
  const holdTimerRef = useRef<number | null>(null);
  const stateRef = useRef({ isHolding, isOpen, holdProgress });
  
  // Sinkronisasi state untuk event listener global
  useEffect(() => {
    stateRef.current = { isHolding, isOpen, holdProgress };
  }, [isHolding, isOpen, holdProgress]);

  // Global Pointer Listener agar tahanan tidak terputus meski mouse bergeser
  useEffect(() => {
    const handleGlobalUp = () => {
      const { isHolding, isOpen, holdProgress } = stateRef.current;
      if (isHolding && !isOpen) {
        setIsHolding(false);
        if (holdTimerRef.current) clearInterval(holdTimerRef.current);
        if (holdProgress < 100) setHoldProgress(0);
      }
    };

    window.addEventListener('pointerup', handleGlobalUp);
    window.addEventListener('pointercancel', handleGlobalUp);
    return () => {
      window.removeEventListener('pointerup', handleGlobalUp);
      window.removeEventListener('pointercancel', handleGlobalUp);
    };
  }, []);

  const triggerConfetti = () => {
    const end = Date.now() + 3000;
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#D4AF37', '#E11D48', '#B76E79'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#D4AF37', '#E11D48', '#B76E79'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  const handlePointerDown = () => {
    if (isOpen) return;
    setIsHolding(true);
    
    // Kecepatan realistis: Kunci butuh waktu diputar perlahan
    holdTimerRef.current = window.setInterval(() => {
      setHoldProgress((prev) => {
        if (prev >= 100) {
          clearInterval(holdTimerRef.current!);
          handleUnlock();
          return 100;
        }
        return prev + 3; 
      });
    }, 40);
  };

  const handleUnlock = () => {
    setIsHolding(false);
    setIsOpen(true);
    triggerConfetti();
    setTimeout(() => { onOpen(); }, 2200); 
  };

  // Kalkulasi rotasi mekanik (Maksimal 90 derajat searah jarum jam)
  // Kunci berawal dari -90deg (menghadap atas), berputar ke 0deg.
  const keyRotation = -90 + (holdProgress * 0.9);
  // Silinder gembok berawal dari 0deg, berputar ke 90deg bersamaan dengan kunci.
  const cylinderRotation = holdProgress * 0.9;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 select-none overflow-hidden">
      
      {/* Tipografi Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-12 text-center z-10"
      >
        <h1 className="text-4xl md:text-5xl font-serif italic text-rose-light drop-shadow-md mb-3 pointer-events-none">
          Unlock My Heart
        </h1>
        <p className="text-rose-200/80 font-sans tracking-[0.2em] uppercase text-xs md:text-sm pointer-events-none">
          Insert the key to open
        </p>
      </motion.div>

      {/* STAGE GEMBOK DAN KUNCI */}
      <div className="relative w-full max-w-sm h-[380px] flex flex-col items-center">
        
        {/* --- GEMBOK HATI PREMIUM --- */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="relative w-48 h-56 flex flex-col items-center z-10"
        >
          {/* 1. Shackle (Besi Lengkung Atas) */}
          <motion.div 
            className="w-24 h-28 border-[12px] border-zinc-300 rounded-t-full border-b-0 shadow-[inset_0_5px_15px_rgba(0,0,0,0.3)] z-0 absolute top-0"
            // Efek mekanik saat terbuka: Besi memantul naik dan miring sedikit
            animate={{ 
              y: isOpen ? -30 : 0, 
              rotateZ: isOpen ? -15 : 0,
              x: isOpen ? -10 : 0
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            style={{ transformOrigin: "bottom left" }}
          >
            {/* Pantulan Logam */}
            <div className="absolute inset-0 border-t-4 border-white/60 rounded-t-full pointer-events-none" />
          </motion.div>

          {/* 2. Body Gembok Hati (Tepat menutupi pangkal besi) */}
          <motion.div 
            className="absolute bottom-0 w-44 h-40 flex items-center justify-center z-10"
            animate={{ filter: isOpen ? "drop-shadow(0 0 30px rgba(225,29,72,0.8))" : "drop-shadow(0 20px 25px rgba(0,0,0,0.5))" }}
          >
            {/* SVG Hati Solid & Realistis */}
            <svg viewBox="0 0 32 32" className="w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="roseGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbcfe8" /> {/* pink-200 */}
                  <stop offset="40%" stopColor="#e11d48" /> {/* rose-600 */}
                  <stop offset="100%" stopColor="#881337" /> {/* rose-900 */}
                </linearGradient>
              </defs>
              <path 
                fill="url(#roseGold)" 
                d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c0.841-9.945,14-8.902,14,0.454C30,20.335,16,28.261,16,28.261z"
              />
            </svg>

            {/* 3. Silinder Mekanik & Lubang Kunci (Berputar bersama kunci) */}
            <motion.div 
              className="absolute w-16 h-16 bg-zinc-900 rounded-full border-[3px] border-zinc-400 shadow-[0_5px_15px_rgba(0,0,0,0.6),inset_0_2px_10px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center"
              style={{ rotate: cylinderRotation }} // Ikut berputar!
              animate={{ borderColor: isOpen ? "#fde047" : "#a1a1aa" }}
            >
              {/* Lubang Kunci Realistis */}
              <div className="w-3 h-3 bg-black rounded-full" />
              <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-t-[10px] border-transparent border-t-black -mt-[2px]" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* --- KUNCI FISIK INTERAKTIF --- */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div 
              key="physical-key"
              exit={{ opacity: 0, scale: 0, filter: "blur(10px)" }}
              className="absolute inset-0 z-20 flex justify-center pointer-events-none"
            >
              {/* Area Tahan (Hold Area) */}
              <motion.div
                className="absolute pointer-events-auto cursor-pointer"
                onPointerDown={handlePointerDown}
                // Animasi Penetrasi: 
                // Awal di y=250 (melayang di bawah), Kunci masuk ke y=140 (tepat di tengah silinder)
                initial={{ y: 260, scale: 1.2 }}
                animate={{ 
                  y: isHolding ? 150 : 260, 
                  scale: isHolding ? 0.9 : 1.2, // Mengecil memberi ilusi masuk ke kedalaman gembok
                  rotate: keyRotation
                }}
                transition={{ 
                  y: { type: "spring", stiffness: 250, damping: 20 },
                  scale: { type: "spring", stiffness: 250, damping: 20 },
                  rotate: { type: "tween", ease: "linear", duration: 0.05 } // Sinkronisasi presisi
                }}
              >
                {/* Visual Kunci Emas */}
                <div className="relative w-16 h-16 flex items-center justify-center text-yellow-400 drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)] hover:text-yellow-300 transition-colors">
                  <KeyRound size={48} strokeWidth={1.5} className="filter drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                  
                  {/* Efek Lingkaran Cahaya saat ditahan */}
                  <AnimatePresence>
                    {isHolding && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1.5 }}
                        exit={{ opacity: 0, scale: 2 }}
                        className="absolute inset-0 bg-yellow-400/20 rounded-full blur-md pointer-events-none"
                      />
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress Bar & Teks Bawah */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 0 : 1 }}
        className="mt-4 flex flex-col items-center gap-3 z-10"
      >
        <p className="text-rose-light/90 font-sans tracking-widest text-xs font-light">
          {isHolding ? "Turning the key..." : "Tap and hold the key"}
        </p>
        <div className="w-40 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]"
            animate={{ width: `${holdProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </motion.div>

    </div>
  );
}