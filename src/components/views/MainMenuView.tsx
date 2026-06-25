import { motion } from 'framer-motion';
import { Mail, Flower2, Music, Film } from 'lucide-react';

interface Props {
  // 1. Bug Fix: Menambahkan 'timeline' ke dalam tipe data
  onNavigate: (view: 'message' | 'flower' | 'cakeMusic' | 'timeline') => void;
}

export default function MainMenuView({ onNavigate }: Props) {
  // Orkestrasi Animasi Stagger
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  // Animasi masuk untuk masing-masing kartu
 const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring' as const, stiffness: 200, damping: 20 } // <-- Tambahkan as const
    }
  };

  // 2. Pro Feature: Membuat Helper Component agar kode tidak berulang (Clean Code)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const MenuButton = ({ onClick, icon: Icon, label }: { onClick: () => void, icon: any, label: string }) => (
    <motion.button 
      variants={cardVariants}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="group relative w-full p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.1)] hover:bg-white/10 hover:border-rose-300/30 hover:shadow-[0_0_40px_rgba(183,110,121,0.2)] transition-all duration-500 cursor-pointer overflow-hidden flex flex-col items-center gap-4 md:gap-6"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-rose-gold/20 flex items-center justify-center border border-rose-gold/30 group-hover:bg-rose-gold/40 transition-colors duration-300">
        <Icon className="text-rose-100 w-7 h-7 md:w-8 md:h-8 drop-shadow-md" strokeWidth={1.5} />
      </div>
      <span className="font-sans font-medium tracking-widest text-xs md:text-sm text-rose-100 group-hover:text-white transition-colors">
        {label}
      </span>
    </motion.button>
  );

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative z-10">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-8 md:mb-12 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-serif italic mb-4 text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-rose-200 drop-shadow-sm">
          These are for you
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-rose-gold/50" />
          <span className="text-rose-gold/80 font-sans text-xs tracking-[0.3em] uppercase">Choose a gift</span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-rose-gold/50" />
        </div>
      </motion.div>

      {/* 3. Bug Fix Layout: Menggunakan Grid 2x2 agar 4 tombol tersusun rapi dan simetris */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-2xl"
      >
        <MenuButton onClick={() => onNavigate('message')} icon={Mail} label="MESSAGE" />
        <MenuButton onClick={() => onNavigate('timeline')} icon={Film} label="JOURNEY" />
        <MenuButton onClick={() => onNavigate('flower')} icon={Flower2} label="FLOWER" />
        <MenuButton onClick={() => onNavigate('cakeMusic')} icon={Music} label="MUSIC" />
      </motion.div>

    </div>
  );
}