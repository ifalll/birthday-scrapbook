import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarHeart, Star, MapPin, ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface Props {
  onBack: () => void;
}

// 1. Definisikan Interface Baru untuk Multi-Media
interface MediaItem {
  type: 'image' | 'video';
  url: string;
}

interface Memory {
  id: number;
  date: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  media: MediaItem[]; // Menggunakan Array agar bisa menampung banyak media sekaligus
}

// 2. Data Memori dengan Tanggal Spesifik & Koleksi Media
const memories: Memory[] = [
  { 
    id: 1, 
    date: "29 November 2025", 
    title: "The First Hello", 
    desc: "Hari di mana semuanya dimulai. Momen yang mungkin kerasa canggung, tapi ternyata menjadi awal dari cerita yang sangat indah.", 
    icon: <Star size={16} />,
    media: [
      // Kamu bisa memasukkan foto dan video sebanyak yang kamu mau di sini
      { type: 'image', url: 'foto-2.jpeg' },
      { type: 'image', url: 'foto-3.jpeg' },
      { type: 'video', url: 'video-2.mp4' } // Contoh Video 1
    ]
  },
  { 
    id: 2, 
    date: "28 December 2025", 
    title: "Getting Closer", 
    desc: "Satu bulan berlalu. Waktu terasa begitu cepat saat kita menghabiskan waktu bersama, bercerita tentang banyak hal, dan semakin mengenal satu sama lain.", 
    icon: <MapPin size={16} />,
    media: [
      { type: 'video', url: 'video-4.mp4' }, // Contoh Video 2
      { type: 'image', url: 'foto-7.jpeg' }
    ]
  },
  { 
    id: 3, 
    date: "2 February 2026", 
    title: "Beautiful Moments", 
    desc: "Menciptakan lebih banyak tawa, melewati hari-hari seru, dan menyadari bahwa setiap detik bersamamu adalah hal yang sangat berharga.", 
    icon: <CalendarHeart size={16} />,
    media: [
      { type: 'image', url: 'foto-9.jpeg' }
    ]
  },
  { 
    id: 4, 
    date: "3 April 2026", 
    title: "Growing Stronger", 
    desc: "Melihat seberapa jauh kita telah melangkah bersama. Terima kasih sudah menjadi bagian terbaik dalam hari-hariku.", 
    icon: <Star size={16} />,
    media: [
      { type: 'image', url: 'foto-12.jpeg' }
    ]
  }
];

export default function TimelineView({ onBack }: Props) {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  // State untuk melacak index media yang sedang aktif dilihat di dalam slider
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);

  // Fungsi navigasi slider
  const handleNextMedia = (e: React.MouseEvent, max: number) => {
    e.stopPropagation(); // Mencegah modal tertutup otomatis
    setActiveMediaIndex((prev) => (prev + 1 % max === max ? 0 : prev + 1));
  };

  const handlePrevMedia = (e: React.MouseEvent, max: number) => {
    e.stopPropagation();
    setActiveMediaIndex((prev) => (prev - 1 < 0 ? max - 1 : prev - 1));
  };

  const openLightbox = (memory: Memory) => {
    setSelectedMemory(memory);
    setActiveMediaIndex(0); // Reset index media ke 0 setiap kali membuka memori baru
  };

  return (
    <div className="w-full h-full p-6 md:p-10 flex flex-col relative z-10 overflow-hidden">
      
      {/* Tombol Back */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={onBack}
        className="absolute top-6 right-6 z-40 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 shadow-lg cursor-pointer group"
      >
        <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
      </motion.button>

      {/* Title */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 shrink-0">
        <h2 className="text-3xl md:text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-rose-200 drop-shadow-sm">Our Journey</h2>
        <p className="text-rose-200/60 font-sans tracking-[0.2em] text-xs uppercase mt-2">Milestones in Time</p>
      </motion.div>

      {/* Scrollable Timeline Content */}
      <div className="flex-1 overflow-y-auto pr-2 pb-12 custom-scrollbar relative z-10">
        <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-rose-gold/50 via-rose-gold/20 to-transparent md:-translate-x-1/2" />

        <div className="flex flex-col gap-12 mt-8">
          {memories.map((memory, index) => {
            const isEven = index % 2 === 0;
            const hasMedia = memory.media && memory.media.length > 0;

            return (
              <motion.div 
                key={memory.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                className={`flex flex-col md:flex-row relative items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="absolute left-[15px] md:left-1/2 w-6 h-6 rounded-full bg-burgundy-900 border-[3px] border-rose-gold shadow-[0_0_15px_rgba(183,110,121,0.5)] md:-translate-x-1/2 flex items-center justify-center z-10" />

                <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'} w-[calc(100%-4rem)]`}>
                  <motion.div 
                    whileHover={hasMedia ? { scale: 1.02, y: -3 } : {}}
                    onClick={() => hasMedia && openLightbox(memory)}
                    className={`bg-white/5 backdrop-blur-md p-6 rounded-2xl border ${hasMedia ? 'border-rose-400/30 hover:bg-white/10 cursor-pointer shadow-lg' : 'border-white/10'} w-full transition-all duration-300 relative group overflow-hidden`}
                  >
                    <div className={`flex items-center gap-2 mb-3 text-rose-gold/80 font-sans text-xs tracking-widest uppercase ${isEven ? 'justify-start' : 'md:justify-end justify-start'}`}>
                      {memory.icon}
                      <span>{memory.date}</span>
                    </div>
                    <h3 className="text-xl font-serif text-rose-100 mb-2">{memory.title}</h3>
                    <p className="text-sm font-sans font-light text-rose-100/70 leading-relaxed">
                      {memory.desc}
                    </p>

                    {/* Indikator Jumlah Media di Dalam Card */}
                    {hasMedia && (
                      <div className={`flex items-center gap-2 text-rose-300/60 text-xs font-sans mt-4 ${isEven ? 'justify-start' : 'md:justify-end justify-start'}`}>
                        <span>Contains {memory.media.length} items (Photos/Videos) • Tap to view</span>
                      </div>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* --- PREMIUM MULTI-MEDIA LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-burgundy-950/60 border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Tombol Close Modal */}
              <button 
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/60 hover:bg-rose-600 text-white rounded-full transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* AREA DISPLAY UTAMA CAROUSEL */}
              <div className="relative w-full bg-black flex items-center justify-center overflow-hidden flex-1 group/slider" style={{ minHeight: '40vh' }}>
                
                {/* Tombol Navigasi Kiri */}
                {selectedMemory.media.length > 1 && (
                  <button 
                    onClick={(e) => handlePrevMedia(e, selectedMemory.media.length)}
                    className="absolute left-4 z-40 p-2 rounded-full bg-black/40 text-white/70 hover:text-white hover:bg-black/70 transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}

                {/* Render Media Aktif Berdasarkan Index */}
                <div className="w-full h-full flex items-center justify-center p-2 max-h-[50vh]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMediaIndex}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.03 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {selectedMemory.media[activeMediaIndex].type === 'image' ? (
                        <img 
                          src={selectedMemory.media[activeMediaIndex].url} 
                          alt="Gallery item"
                          className="max-w-full max-h-[480px] object-contain rounded-lg"
                        />
                      ) : (
                        <div className="w-full max-w-2xl aspect-video bg-zinc-950 rounded-lg overflow-hidden relative shadow-inner">
                          <iframe 
                            src={`${selectedMemory.media[activeMediaIndex].url}?autoplay=0&controls=1`}
                            className="absolute top-0 left-0 w-full h-full"
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Tombol Navigasi Kanan */}
                {selectedMemory.media.length > 1 && (
                  <button 
                    onClick={(e) => handleNextMedia(e, selectedMemory.media.length)}
                    className="absolute right-4 z-40 p-2 rounded-full bg-black/40 text-white/70 hover:text-white hover:bg-black/70 transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}
              </div>

              {/* AREA THUMBNAILS (Miniatur Foto di Bawah) */}
              {selectedMemory.media.length > 1 && (
                <div className="p-4 bg-black/40 border-t border-white/5 flex gap-3 justify-center overflow-x-auto custom-scrollbar">
                  {selectedMemory.media.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveMediaIndex(idx)}
                      className={`relative w-16 h-12 rounded-md overflow-hidden border-2 transition-all shrink-0 ${idx === activeMediaIndex ? 'border-yellow-400 scale-105 shadow-md' : 'border-transparent opacity-40 hover:opacity-80'}`}
                    >
                      {item.type === 'image' ? (
                        <img src={item.url} className="w-full h-full object-cover" alt="Thumb" />
                      ) : (
                        <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-white">
                          <Play size={14} className="fill-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Teks Keterangan Card */}
              <div className="p-6 text-center bg-gradient-to-t from-burgundy-950 to-burgundy-900/40 shrink-0">
                <h3 className="text-xl font-serif text-white">{selectedMemory.title}</h3>
                <p className="text-rose-100/60 font-sans text-xs mt-1">Item {activeMediaIndex + 1} of {selectedMemory.media.length}</p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}