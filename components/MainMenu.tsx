import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useData } from '../DataContext';
import { Activity } from '../types';
import { ArrowRight, Newspaper, X, Loader, Bell, AlertCircle } from 'lucide-react';

interface MainMenuProps {
  onSelectActivity: (activity: Activity) => void;
}

interface NewsPost {
  id: number;
  title: string;
  body: string;
}

// Performance: Reduced stagger time and removed spring physics for linear transitions
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.3 } }
};

const getColorHex = (color: string) => {
  const colors: Record<string, string> = {
    'neon-blue': '#00f3ff',
    'neon-pink': '#ff00ff',
    'neon-green': '#0aff00',
    'neon-purple': '#bd00ff',
  };
  return colors[color] || '#ffffff';
};

const MainMenu: React.FC<MainMenuProps> = ({ onSelectActivity }) => {
  const { activities, config } = useData();
  const [showNews, setShowNews] = useState(false);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      // Simulate potential error for demonstration if needed, 
      // but for now keeping stable mock data.
      /* 
      if (Math.random() > 0.8) throw new Error("Service indisponible");
      */
      const mockNews: NewsPost[] = [
        { id: 1, title: "Soirée Disco Bowling", body: "Ce vendredi ! DJ Live & Cocktails." },
        { id: 2, title: "Nouveau Jeu VR", body: "'Space Pirates' est arrivé. Testez-le !" },
        { id: 3, title: "Tournoi Laser", body: "Inscriptions ouvertes pour le 25 du mois." },
      ];
      setNews(mockNews);
    } catch (err) {
      setError("Impossible de récupérer les actualités. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenNews = () => {
    setShowNews(true);
    fetchNews();
  };

  return (
    <div className="w-full h-full flex flex-col relative bg-transparent">
      
      {/* Header */}
      <div className="pt-24 md:pt-32 px-6 mb-10 flex-shrink-0 z-10 flex flex-col items-center text-center gap-6">
        <div>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-2 uppercase tracking-tighter">
             {config.menuTitle}
          </h2>
          <div className="h-1 w-32 bg-neon-blue mx-auto rounded-full" />
        </div>
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-widest uppercase font-display">
          {config.menuSubtitle}
        </p>
        
        <button 
          onClick={handleOpenNews}
          className="bg-gray-800 hover:bg-gray-700 border border-white/10 text-white px-6 py-3 rounded-full flex items-center gap-3 transition-colors"
        >
          <Bell size={20} className="text-neon-blue" />
          <span className="uppercase tracking-widest text-sm font-bold">Actualités</span>
        </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto px-6 md:px-16 pb-48 no-scrollbar">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {activities.map((activity) => {
            const glowColor = getColorHex(activity.color);
            return (
              <motion.button
                key={activity.id}
                variants={itemVariants}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectActivity(activity)}
                style={{ '--glow-color': glowColor } as React.CSSProperties}
                className={`relative overflow-hidden rounded-[2rem] bg-gray-900 border border-gray-800 text-left h-[260px] md:h-[300px] transition-colors hover:border-[var(--glow-color)] group`}
              >
                {/* Image - No blur, simple opacity */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={activity.image} 
                    alt={activity.title} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-30 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />
                </div>
                
                {/* Decorative Corners - Moved from AttractScreen */}
                <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-white/20 rounded-tl-xl group-hover:border-[var(--glow-color)] transition-colors" />
                <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-white/20 rounded-tr-xl group-hover:border-[var(--glow-color)] transition-colors" />
                <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-white/20 rounded-bl-xl group-hover:border-[var(--glow-color)] transition-colors" />
                <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-white/20 rounded-br-xl group-hover:border-[var(--glow-color)] transition-colors" />

                {/* Content */}
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-8">
                  <div className="flex justify-between items-start">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gray-800 border border-white/10 text-${activity.color} shadow-lg`}>
                      <activity.icon size={28} />
                    </div>
                    
                    {activity.waitingTime && (
                       <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-xs font-bold uppercase tracking-wide text-gray-300 flex items-center gap-2">
                         <span className={`w-2 h-2 rounded-full bg-${activity.color}`} />
                         {activity.waitingTime}
                       </span>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-display text-3xl font-bold text-white mb-2 uppercase tracking-wide leading-none group-hover:text-[var(--glow-color)] transition-colors">
                      {activity.title}
                    </h3>
                    
                    <div className="flex justify-between items-end mt-2">
                      <p className="text-gray-400 text-lg line-clamp-1 max-w-[85%] font-light">
                        {activity.description}
                      </p>
                      
                      <ArrowRight size={24} className="text-white group-hover:text-[var(--glow-color)] transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* News Modal - Simplified */}
      <AnimatePresence>
        {showNews && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 md:p-12"
            onClick={() => setShowNews(false)}
          >
            <div 
              className="bg-gray-900 border border-white/10 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gray-800">
                <h3 className="font-display text-2xl text-white">Actualités</h3>
                <button onClick={() => setShowNews(false)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors"><X /></button>
              </div>
              <div className="p-8 overflow-y-auto space-y-4">
                 {loading ? (
                    <div className="text-center py-10"><Loader className="animate-spin mx-auto text-neon-blue" /></div>
                 ) : error ? (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                        <AlertCircle size={48} className="text-red-500 mb-4" />
                        <h4 className="text-xl font-bold text-white mb-2">Erreur</h4>
                        <p className="text-gray-400 mb-6 max-w-md">{error}</p>
                        <button 
                            onClick={fetchNews}
                            className="px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-white font-bold transition-colors border border-white/10 flex items-center gap-2"
                        >
                            <Loader size={16} className={loading ? "animate-spin" : "hidden"} />
                            Réessayer
                        </button>
                    </div>
                 ) : (
                  news.map(n => (
                    <div key={n.id} className="bg-gray-800 p-4 rounded-xl border-l-4 border-neon-blue">
                      <h4 className="text-xl font-bold text-white mb-1">{n.title}</h4>
                      <p className="text-gray-400">{n.body}</p>
                    </div>
                  ))
                 )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MainMenu;