import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScreenState, Activity } from './types';
import AttractScreen from './components/AttractScreen';
import MainMenu from './components/MainMenu';
import ActivityView from './components/ActivityView';
import SnackView from './components/SnackView';
import MapModal from './components/MapModal';
import AdminPanel from './components/AdminPanel';
import { Home, Map as MapIcon, ChevronLeft, Lock } from 'lucide-react';
import { useData } from './DataContext';

const IDLE_TIMEOUT_MS = 60000; // 60 seconds

const App: React.FC = () => {
  const { activities, images } = useData();
  const [currentScreen, setCurrentScreen] = useState<ScreenState>(ScreenState.ATTRACT);
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  const selectedActivity = activities.find(a => a.id === selectedActivityId) || null;

  const isActivityScreen = (screen: ScreenState) => {
    return [
      ScreenState.BOWLING, 
      ScreenState.LASER, 
      ScreenState.ESCAPE, 
      ScreenState.VR, 
      ScreenState.KARAOKE, 
      ScreenState.ARCADE
    ].includes(screen);
  };

  const resetIdleTimer = useCallback(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const reset = () => {
      clearTimeout(timeoutId);
      if (currentScreen !== ScreenState.ATTRACT && !showAdmin) {
        timeoutId = setTimeout(() => {
          setCurrentScreen(ScreenState.ATTRACT);
          setSelectedActivityId(null);
          setShowMap(false);
        }, IDLE_TIMEOUT_MS);
      }
    };
    window.addEventListener('touchstart', reset, { passive: true });
    window.addEventListener('click', reset, { passive: true });
    reset();
    return () => {
      window.removeEventListener('touchstart', reset);
      window.removeEventListener('click', reset);
      clearTimeout(timeoutId);
    };
  }, [currentScreen, showAdmin]);

  useEffect(() => {
    return resetIdleTimer();
  }, [resetIdleTimer]);

  const handleActivitySelect = (activity: Activity) => {
    if (activity.screen === ScreenState.SNACK) {
      setCurrentScreen(ScreenState.SNACK);
    } else {
      setSelectedActivityId(activity.id);
      setCurrentScreen(activity.screen);
    }
  };

  const goHome = () => {
    setCurrentScreen(ScreenState.HOME);
    setSelectedActivityId(null);
  };

  return (
    <div className="w-full h-screen bg-[#050510] text-white overflow-hidden relative font-sans flex flex-col">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Background Image if available, otherwise fallback gradient is integrated */}
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="absolute inset-0"
         >
            {/* If we are not in attract screen, show the custom menu background */}
            {currentScreen !== ScreenState.ATTRACT && (
               <img 
                 src={images.MENU_BG} 
                 alt="Background" 
                 className="w-full h-full object-cover opacity-30"
               />
            )}
         </motion.div>
         
         {/* Overlay Gradient for readability */}
         <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/90 via-[#050510]/80 to-[#020205]" />
      </div>

      {/* Screen Router */}
      <div className="flex-1 relative z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentScreen === ScreenState.ATTRACT && (
            <motion.div 
              key="attract"
              exit={{ opacity: 0 }} 
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-50"
            >
              <AttractScreen onActivate={() => setCurrentScreen(ScreenState.HOME)} />
            </motion.div>
          )}

          {currentScreen === ScreenState.HOME && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <MainMenu onSelectActivity={handleActivitySelect} />
            </motion.div>
          )}

          {isActivityScreen(currentScreen) && selectedActivity && (
            <motion.div 
              key="activity"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <ActivityView activity={selectedActivity} onBook={() => {}} />
            </motion.div>
          )}

          {currentScreen === ScreenState.SNACK && (
            <motion.div 
              key="snack"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <SnackView />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Bottom Navigation - Removed Backdrop Blur */}
      {currentScreen !== ScreenState.ATTRACT && (
        <div 
          className="absolute bottom-0 left-0 w-full h-24 bg-gray-900 border-t border-white/10 flex justify-between items-center px-8 z-50 shadow-2xl"
        >
          {/* Back Button */}
          <div className="w-1/3 flex items-center gap-4">
            {currentScreen !== ScreenState.HOME && (
              <button 
                onClick={goHome} 
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors active:scale-95"
              >
                <div className="w-12 h-12 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center">
                   <ChevronLeft size={28} />
                </div>
                <span className="text-lg font-display font-bold uppercase tracking-wider hidden md:block">Retour</span>
              </button>
            )}
            
            <button onClick={() => setShowAdmin(true)} className="p-4 opacity-0 hover:opacity-10">
                <Lock size={24} />
            </button>
          </div>

          {/* Home Center Button */}
          <div className="w-1/3 flex justify-center -mt-16">
            <button 
              onClick={goHome} 
              className={`w-24 h-24 rounded-full flex items-center justify-center shadow-xl border-[6px] border-[#050510] transition-transform active:scale-95 ${
                currentScreen === ScreenState.HOME 
                  ? 'bg-neon-blue text-black' 
                  : 'bg-gray-800 text-gray-500 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Home size={36} />
            </button>
          </div>

          {/* Map Button */}
          <div className="w-1/3 flex justify-end">
            <button 
              onClick={() => setShowMap(true)} 
              className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors active:scale-95"
            >
              <span className="text-lg font-display font-bold uppercase tracking-wider hidden md:block">Plan</span>
              <div className="w-12 h-12 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center">
                <MapIcon size={24} />
              </div>
            </button>
          </div>
        </div>
      )}

      <AnimatePresence>
        {showMap && <MapModal onClose={() => setShowMap(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}
      </AnimatePresence>
      
    </div>
  );
};

export default App;