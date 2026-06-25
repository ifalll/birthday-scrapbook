import { motion } from 'framer-motion';
import { X, Music, Disc3, Heart } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export default function CakeMusicView({ onBack }: Props) {
  return (
    <div className="w-full h-full p-6 md:p-10 flex flex-col relative z-10">
      
      {/* Tombol Back Premium (Konsisten dengan view lain) */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onBack}
        className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all cursor-pointer group"
      >
        <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
      </motion.button>

      {/* Header Elegan */}
      <motion.div 
        initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center mt-4 md:mt-0 mb-8 md:mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-rose-200 drop-shadow-sm">
          Our Soundtrack
        </h2>
        <div className="flex items-center justify-center gap-3 mt-3 opacity-60">
          <div className="w-10 h-[1px] bg-rose-light" />
          <Music size={14} className="text-rose-light" />
          <div className="w-10 h-[1px] bg-rose-light" />
        </div>
      </motion.div>

      <div className="flex-1 flex flex-col md:flex-row gap-10 items-center justify-center h-full">
        
        {/* Kiri: Hi-Fi Turntable Experience */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, x: -50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 flex items-center justify-center w-full max-w-sm relative"
        >
          {/* Base Turntable Akrilik / Kaca */}
          <div className="absolute inset-4 bg-white/5 backdrop-blur-sm rounded-[2rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] pointer-events-none" />
          
          {/* Ornamen Piringan Hitam Berputar */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
            className="w-56 h-56 md:w-72 md:h-72 rounded-full flex items-center justify-center relative shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-zinc-700 bg-[#111]"
          >
            {/* Tekstur Alur (Grooves) dengan CSS Gradient murni */}
            <div className="absolute inset-1 rounded-full border-[0.5px] border-white/5" />
            <div className="absolute inset-3 rounded-full border border-white/5" />
            <div className="absolute inset-6 rounded-full border border-white/10" />
            <div className="absolute inset-10 rounded-full border border-white/5" />
            <div className="absolute inset-14 rounded-full border border-white/10" />
            
            {/* Efek Pantulan Cahaya (Glare) pada Vinyl */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/10 to-white/0 mix-blend-overlay pointer-events-none" />

            {/* Label Tengah Vinyl (Custom Design) */}
            <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-rose-400 to-crimson rounded-full flex flex-col items-center justify-center border-2 border-zinc-800 z-10 shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 border-[3px] border-double border-white/20 rounded-full m-1" />
              <Disc3 className="text-white/40 mb-1 w-6 h-6" />
              <span className="text-[9px] font-sans tracking-widest text-white/80 uppercase">Side A</span>
              
              {/* Lubang Poros Vinyl */}
              <div className="w-4 h-4 bg-zinc-900 rounded-full border border-zinc-700 shadow-inner mt-1" />
            </div>
          </motion.div>
        </motion.div>

        {/* Kanan: Premium Glass Display untuk Video */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="flex-1 w-full flex flex-col items-center relative"
        >
          {/* Latar Belakang Kaca Transparan */}
          <div className="w-full max-w-md bg-white/5 backdrop-blur-xl p-5 md:p-8 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.3)] border border-white/15 relative overflow-hidden group">
            
            {/* Efek Kilauan Kaca Bergerak (Hover Reveal) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Aksen Teks Premium */}
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-gold/20 rounded-lg">
                  <Heart size={18} className="text-rose-200 fill-rose-200/50" />
                </div>
                <h3 className="font-sans font-light tracking-widest text-rose-100 text-sm md:text-base">
                  SPECIAL DEDICATION
                </h3>
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-rose-400 rounded-full shadow-[0_0_10px_rgba(255,100,100,0.8)]"
              />
            </div>

            {/* Container YouTube Embed dengan Glow Merah/Rose */}
            <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden bg-black shadow-[0_0_30px_rgba(183,110,121,0.2)] ring-1 ring-white/20">
              <iframe 
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/LjhCEhWiKXk?controls=1&rel=0&modestbranding=1" 
                title="Special Video" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            </div>

            {/* Deskripsi Puisi Kecil di bawah video */}
            <div className="mt-6 text-center">
              <p className="font-serif italic text-rose-100/70 text-sm md:text-base">
                "Some songs are just memories waiting to be replayed."
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}