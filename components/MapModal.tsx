import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, MapPin, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';
import { useData } from '../DataContext';

interface MapModalProps {
  onClose: () => void;
}

const MapModal: React.FC<MapModalProps> = ({ onClose }) => {
  const { images } = useData();
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const lastPosition = useRef({ x: 0, y: 0 });

  const handleZoom = (delta: number) => {
    setScale(prev => {
      const newScale = Math.min(Math.max(1, prev + delta), 4);
      if (newScale === 1) setPosition({ x: 0, y: 0 });
      return newScale;
    });
  };

  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
    lastPosition.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    setPosition({
      x: e.clientX - lastPosition.current.x,
      y: e.clientY - lastPosition.current.y
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div 
        className="relative bg-gray-900 w-full max-w-4xl h-[85vh] rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 flex justify-between items-center border-b border-white/10 bg-gray-800 z-10 shrink-0">
          <h2 className="font-display text-3xl md:text-4xl text-white">Plan du Centre</h2>
          <button onClick={onClose} className="p-3 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        
        <div 
          className="relative flex-1 bg-gray-950 overflow-hidden cursor-move touch-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
           {/* Interactive Content */}
           <div 
             className="w-full h-full relative origin-center transition-transform duration-100 ease-out will-change-transform"
             style={{ 
               transform: `translate(${position.x}px, ${position.y}px) scale(${scale})` 
             }}
           >
             <img 
                 src={images.MAP} 
                 alt="Map" 
                 className="w-full h-full object-contain pointer-events-none opacity-80" 
             />
             
             {/* Pins Overlay */}
             <div className="absolute inset-0 pointer-events-none">
                 {/* You Are Here */}
                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="relative">
                      <MapPin size={48} className="text-neon-pink" fill="currentColor" />
                    </div>
                    <span 
                      className="bg-neon-pink text-white font-bold px-3 py-1 rounded-md mt-1 shadow-lg whitespace-nowrap border border-white/20"
                      style={{ transform: `scale(${Math.max(0.6, 1/scale)})` }}
                    >
                      VOUS ÊTES ICI
                    </span>
                 </div>

                 {/* Bowling Pin */}
                 <div className="absolute top-[25%] left-[25%] flex flex-col items-center">
                    <MapPin size={32} className="text-neon-blue" fill="#00f3ff" />
                    <span 
                      className="text-white text-xs font-bold bg-black/80 px-2 py-0.5 rounded mt-1 border border-white/10"
                      style={{ transform: `scale(${Math.max(0.6, 1/scale)})` }}
                    >
                      Bowling
                    </span>
                 </div>
             </div>
           </div>

           {/* Controls */}
           <div className="absolute bottom-8 right-8 flex flex-col gap-3">
              <button 
                onClick={() => handleZoom(0.5)}
                className="w-12 h-12 bg-gray-800 border border-white/20 rounded-xl flex items-center justify-center text-white shadow-xl active:scale-95 transition-transform"
              >
                <ZoomIn size={24} />
              </button>
              <button 
                onClick={() => handleZoom(-0.5)}
                className="w-12 h-12 bg-gray-800 border border-white/20 rounded-xl flex items-center justify-center text-white shadow-xl active:scale-95 transition-transform"
              >
                <ZoomOut size={24} />
              </button>
              <button 
                onClick={handleReset}
                className="w-12 h-12 bg-gray-800 border border-white/20 rounded-xl flex items-center justify-center text-white shadow-xl active:scale-95 transition-transform mt-2"
              >
                <RefreshCw size={20} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MapModal;