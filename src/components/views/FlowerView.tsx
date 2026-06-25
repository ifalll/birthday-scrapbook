import { motion } from 'framer-motion';
import { X, Sparkles, Flower } from 'lucide-react';

interface Props {
  onBack: () => void;
}

// Data apresiasi dengan teks yang lebih kasual, manis, dan personal
const appreciations = [
  { id: 1, text: "Aku emang nggak sejago itu ngerangkai bunga asli, makanya aku ngerangkai barisan kode ini khusus buat kamu. Hehe.", top: "15%", left: "8%", delay: 0 },
  { id: 2, text: "Dari awal kita kenal, kamu selalu jadi hal ter-random tapi paling berharga yang pernah kejadian di hidupku.", top: "10%", left: "65%", delay: 1.5 },
  { id: 3, text: "Ngeliat kamu ketawa itu beneran jadi mood booster paling ampuh buat aku setiap hari.", top: "50%", left: "5%", delay: 0.8 },
  { id: 4, text: "Makasih ya udah jadi alasan buat aku sering senyum-senyum sendiri akhir-akhir ini.", top: "45%", left: "70%", delay: 2.2 },
  { id: 5, text: "Happy birthday buat orang yang selalu bikin hari-hariku kerasa jauh lebih gampang dan seru!", top: "80%", left: "15%", delay: 1.2 },
  { id: 6, text: "Nggak sabar deh rasanya buat ngerayain ulang tahun kamu yang berikutnya, dan berikutnya lagi bareng-bareng.", top: "75%", left: "60%", delay: 0.5 },
];

export default function FlowerView({ onBack }: Props) {
  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-4 z-10">
      
      {/* Tombol Back Premium */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onBack}
        className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all cursor-pointer group"
      >
        <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
      </motion.button>

      {/* Center Piece: Ethereal Glowing Flower */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center justify-center"
      >
        {/* Aura Cahaya di Belakang Bunga */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-64 h-64 bg-rose-gold/30 rounded-full blur-[60px] pointer-events-none"
        />
        
        {/* Ikon Bunga Utama */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="relative w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center z-10"
        >
          {/* Cincin Putar di sekeliling bunga */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-dashed border-rose-gold/40 rounded-full"
          />
          <Flower size={64} className="text-rose-200 drop-shadow-[0_0_15px_rgba(255,200,200,0.8)]" strokeWidth={1} />
          
          {/* Percikan Bintang Kecil */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sparkles size={24} className="text-yellow-200/80 absolute -top-2" strokeWidth={1.5} />
            <Sparkles size={20} className="text-rose-100/80 absolute -bottom-4 right-2" strokeWidth={1.5} />
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center mt-6 z-10"
        >
          <h3 className="font-serif italic text-3xl text-rose-100 tracking-wider drop-shadow-md">
            For You
          </h3>
          <p className="text-rose-200/60 font-sans tracking-[0.2em] text-xs uppercase mt-2">
            A Garden of Thoughts
          </p>
        </motion.div>
      </motion.div>

      {/* Glassmorphism Floating Appreciations */}
      {appreciations.map((item) => (
        <motion.div
          key={item.id}
          style={{ top: item.top, left: item.left }}
          className="absolute max-w-[150px] md:max-w-[220px] z-20"
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: item.delay + 0.5, ease: "easeOut" }}
        >
          {/* Animasi Melayang Kompleks (Naik-turun + Rotasi mikroskopis) */}
          <motion.div
            animate={{ 
              y: [0, -15, 0], 
              rotate: [0, 2, -1, 0] 
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 5 + (item.delay % 2), // Variasi durasi agar tidak sinkron
              ease: "easeInOut",
              delay: item.delay 
            }}
            className="bg-white/5 backdrop-blur-md p-4 md:p-5 rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.15)] hover:bg-white/10 hover:border-rose-300/30 transition-colors duration-300 cursor-default group"
          >
            {/* Sorotan cahaya dekoratif */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl pointer-events-none" />
            
            <p className="text-xs md:text-sm text-rose-100/90 font-sans font-light text-center leading-relaxed group-hover:text-white transition-colors drop-shadow-sm">
              "{item.text}"
            </p>
          </motion.div>
        </motion.div>
      ))}

    </div>
  );
}