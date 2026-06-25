import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, HeartHandshake } from 'lucide-react';

interface Props {
  onBack: () => void;
}

// Data foto polaroid. 
// GANTI 'url' dengan nama file fotomu yang ada di folder public (jangan lupa pakai garis miring '/' di depannya)
const photos = [
  { id: 1, url: '/foto-1.jpeg', rotation: -8, x: -30, y: 20 },
  { id: 2, url: '/foto-6.jpeg', rotation: 12, x: 30, y: -10 },
  { id: 3, url: '/foto-8.jpeg', rotation: -4, x: 10, y: 40 },
];

export default function MessageView({ onBack }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePhotoId, setActivePhotoId] = useState<number | null>(null);

  return (
    <div className="w-full h-full p-6 md:p-10 flex flex-col relative z-10">
      
      {/* Tombol Close Glassmorphism */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onBack}
        className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all cursor-pointer group"
      >
        <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
      </motion.button>

      <div className="flex-1 flex flex-col md:flex-row gap-10 mt-8 h-full">
        
        {/* Kolom Kiri: Surat Premium */}
        <motion.div 
          initial={{ opacity: 0, x: -40, rotateY: 20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ perspective: '1000px' }}
          className="flex-1 relative h-full flex flex-col"
        >
          {/* Desain Kertas Surat */}
          <div className="flex-1 bg-gradient-to-br from-[#FFFCF8] to-[#F5EBE1] rounded-sm p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4),inset_0_0_20px_rgba(255,255,255,0.8)] relative overflow-y-auto border border-white/60 custom-scrollbar">
            
            {/* Ornamen Pin Emas di atas surat */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.3)] border border-yellow-200" />
            
            <div className="flex items-center gap-3 mb-6 border-b border-rose-gold/20 pb-4">
              <HeartHandshake className="text-rose-gold w-8 h-8 shrink-0" strokeWidth={1.5} />
              <h3 className="text-2xl md:text-3xl font-serif italic text-burgundy-900 leading-tight">
                Happy Birthday, Sayang! 🤍
              </h3>
            </div>
            
            {/* Tipografi Editorial & Isi Surat Pribadi */}
            <div className="text-burgundy-800/90 space-y-4 font-sans font-light leading-relaxed text-sm md:text-[15px] tracking-wide">
              <p>
                Hari ini kan hari spesial kamu, jadi aku kepikiran buat ngasih sesuatu yang beda. Daripada ngasih kado yang biasa aja, web ini sengaja aku <i>coding</i> dan rancang sendiri khusus buat kamu. Hehe.
              </p>
              <p>
                Kalau inget-inget lagi tanggal 29 November tahun lalu, aku bener-bener nggak nyangka sapaan canggung kita waktu itu bakal bawa kita sejauh ini. Dari yang awalnya cuma ngobrol panjang pas malam-malam di bulan Desember, sampai akhirnya kita ngelewatin banyak banget momen seru bareng. 
              </p>
              <p>
                Makasih ya udah hadir. Makasih udah jadi <i>support system</i> aku di tengah pusingnya nugas dan skripsi belakangan ini. Kamu bikin duniaku jauh lebih berwarna, dan ngeliat kamu senyum itu bener-bener hal yang selalu pengen aku pastiin ada setiap harinya.
              </p>
              <p>
                Di umur kamu yang baru ini, semoga semua hal baik selalu ngikutin kamu. Semoga apa pun yang lagi kamu usahain bisa pelan-pelan terwujud ya. Selamat bertambah umur, cantiknya aku.
              </p>
              
              <p className="font-medium text-rose-gold italic text-right pt-6">
                With all my love,<br/>
                <span className="text-lg">Gustiar</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Kolom Kanan: 3D Interactive Polaroid Stack */}
        <motion.div 
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex-1 relative flex items-center justify-center min-h-[400px]"
        >
          {photos.map((photo, index) => {
            const isActive = activePhotoId === photo.id;
            
            return (
              <motion.div
                key={photo.id}
                drag
                dragConstraints={containerRef}
                dragElastic={0.1}
                dragMomentum={false}
                onDragStart={() => setActivePhotoId(photo.id)}
                onHoverStart={() => setActivePhotoId(photo.id)}
                
                // Fisika animasi tingkat lanjut
                initial={{ rotate: photo.rotation, x: photo.x, y: photo.y + 50, opacity: 0 }}
                animate={{ 
                  rotate: isActive ? 0 : photo.rotation, 
                  x: photo.x,
                  y: photo.y,
                  opacity: 1,
                  scale: isActive ? 1.05 : 1,
                  zIndex: isActive ? 50 : 10 + index,
                }}
                whileHover={{ scale: 1.08, zIndex: 60 }}
                whileDrag={{ scale: 1.12, cursor: "grabbing", zIndex: 70 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 25,
                  opacity: { duration: 0.4, delay: index * 0.15 }
                }}
                
                // Desain fisik Polaroid
                className="absolute bg-[#FAFAFA] p-3 pb-14 rounded-sm shadow-[0_15px_35px_rgba(0,0,0,0.3)] border border-white/50 cursor-grab will-change-transform"
              >
                {/* Efek kilauan kaca di atas foto */}
                <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-white/0 via-white/10 to-white/0" />
                
                {/* Frame Foto */}
                <div className="w-44 h-48 md:w-56 md:h-60 bg-zinc-200 overflow-hidden relative shadow-inner flex items-center justify-center text-zinc-400 text-xs text-center px-4">
                  {/* FOTO ASLI - Jika image tidak meload (misal nama file salah), teks alt ini akan muncul */}
                  <img 
                    src={photo.url} 
                    alt={`Memory ${photo.id}`}
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none filter contrast-[1.05] brightness-[1.02] z-10"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                  <span>Upload<br/>{photo.url}<br/>ke folder public</span>
                  {/* Overlay filter vintage tipis */}
                  <div className="absolute inset-0 bg-rose-900/5 mix-blend-overlay z-20 pointer-events-none" />
                </div>
                
                {/* Coretan tulisan tangan di Polaroid */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full text-center">
                  <span className="font-serif italic text-zinc-500 text-xs tracking-widest opacity-60">
                    Precious Moment
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
      </div>
    </div>
  );
}