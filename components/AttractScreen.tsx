import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../DataContext';

interface AttractScreenProps {
  onActivate: () => void;
}

const AttractScreen: React.FC<AttractScreenProps> = ({ onActivate }) => {
  const { images, config } = useData();

  return (
    <div 
      className="relative w-full h-full overflow-hidden bg-black cursor-pointer group"
      onClick={onActivate}
    >
      {/* Performance: Static image with initial fade-in only. No infinite loop. */}
      <div className="absolute inset-0 bg-black">
        <motion.img 
            src={images.ATTRACT_BG}
            alt="Attract Background"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1 }}
            loading="lazy"
            decoding="async"
        />
      </div>
      
      {/* Simple Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 p-10">
        <div className="mb-16 relative">
          <h1 className="font-display text-8xl md:text-[9rem] text-white font-bold uppercase tracking-tighter leading-none drop-shadow-md">
            {config.attractTitle}
          </h1>
          
          <div className="w-32 h-2 bg-neon-blue mx-auto mt-6 rounded-full" />
          
          <p className="font-sans text-2xl md:text-3xl text-gray-300 tracking-[0.4em] uppercase font-light mt-6">
            {config.attractSubtitle}
          </p>
        </div>

        {/* Optimized CTA Button: No Blur, just solid semi-transparent color */}
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="bg-gray-800/90 border-2 border-neon-blue/50 text-white font-display text-3xl font-bold px-12 py-6 rounded-full uppercase tracking-wider shadow-lg hover:bg-neon-blue hover:text-black transition-colors"
        >
            Toucher l'écran
        </motion.button>
      </div>
    </div>
  );
};

export default AttractScreen;