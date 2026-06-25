import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import CustomCursor from './ui/CustomCursor';

interface LayoutProps {
  children: ReactNode;
}

function FloatingParticles({ mouseX, mouseY }: { mouseX: number, mouseY: number }) {
  const particles = Array.from({ length: 20 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-rose-200/40 rounded-full blur-[1px]"
          animate={{
            x: (mouseX * (i % 5 === 0 ? -0.02 : 0.01)) + (Math.random() * 100),
            y: (mouseY * (i % 3 === 0 ? 0.02 : -0.01)) + (Math.random() * 100),
          }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export default function Layout({ children }: LayoutProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 relative bg-black font-sans overflow-hidden">
      
      {/* 🌟 FITUR BARU: Cinematic Background Image 🌟 */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img 
          // GANTI URL INI: Jika fotonya ada di folder public bernama foto-pacar.jpg, ubah src menjadi "/foto-pacar.jpg"
          src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000&auto=format&fit=crop" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover opacity-50" // Opacity dikurangi agar tidak silau
          // Efek Ken Burns: Foto perlahan membesar berulang-ulang
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        {/* Vignette & Gradient Overlay: Agar pinggiran gelap dan teks menu tetap terbaca */}
        <div className="absolute inset-0 bg-gradient-to-br from-burgundy-900/80 via-burgundy-900/50 to-black/90 mix-blend-multiply" />
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] pointer-events-none" />
      </div>

      <CustomCursor />
      <FloatingParticles mouseX={mousePos.x} mouseY={mousePos.y} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full max-w-4xl h-[85vh] min-h-[600px] overflow-hidden rounded-[2.5rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-20"
      >
        <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
        <div className="w-full h-full relative z-10">
          {children}
        </div>
      </motion.div>
    </div>
  );
}