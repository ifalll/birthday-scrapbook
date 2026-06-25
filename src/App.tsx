import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import Layout from './components/Layout';
import EnvelopeView from './components/views/EnvelopeView';
import MainMenuView from './components/views/MainMenuView';
import MessageView from './components/views/MessageView';
import FlowerView from './components/views/FlowerView';
import CakeMusicView from './components/views/CakeMusicView';
import TimelineView from './components/views/TimelineView';

export type ViewState = 'envelope' | 'mainMenu' | 'message' | 'flower' | 'cakeMusic' | 'timeline';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('envelope');
  
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/lagu-romantis.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
  }, []);

  const handleStartExperience = () => {
    setCurrentView('mainMenu');
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => console.log("Autoplay blocked:", err));
    }
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // PERBAIKAN: Mengganti ease array ke string "easeOut" untuk menghindari error TypeScript
  const pageTransition = {
  initial: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 1.05, filter: "blur(10px)" },
  transition: { 
    duration: 0.8, 
    ease: "easeOut" as const // <-- Tambahkan "as const" di sini
  } 
};

  return (
    <Layout>
      <AnimatePresence>
        {currentView !== 'envelope' && (
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onClick={toggleAudio}
            className="absolute top-6 left-6 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer"
          >
            {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {currentView === 'envelope' && (
          <motion.div key="envelope" {...pageTransition} className="absolute inset-0">
            <EnvelopeView onOpen={handleStartExperience} />
          </motion.div>
        )}

        {currentView === 'mainMenu' && (
          <motion.div key="mainMenu" {...pageTransition} className="absolute inset-0">
            <MainMenuView onNavigate={setCurrentView} />
          </motion.div>
        )}

        {currentView === 'message' && (
          <motion.div key="message" {...pageTransition} className="absolute inset-0">
            <MessageView onBack={() => setCurrentView('mainMenu')} />
          </motion.div>
        )}

        {currentView === 'flower' && (
          <motion.div key="flower" {...pageTransition} className="absolute inset-0">
            <FlowerView onBack={() => setCurrentView('mainMenu')} />
          </motion.div>
        )}

        {currentView === 'cakeMusic' && (
          <motion.div key="cakeMusic" {...pageTransition} className="absolute inset-0">
            <CakeMusicView onBack={() => setCurrentView('mainMenu')} />
          </motion.div>
        )}

        {currentView === 'timeline' && (
          <motion.div key="timeline" {...pageTransition} className="absolute inset-0">
            <TimelineView onBack={() => setCurrentView('mainMenu')} />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}