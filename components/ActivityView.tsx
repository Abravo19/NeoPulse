import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from '../types';
import { Info, Sparkles, MapPin, Ticket, Camera, Clock, Users } from 'lucide-react';

interface ActivityViewProps {
  activity: Activity;
  onBook: () => void;
}

// Performance: Solid background instead of blur
const BentoBox = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.3 }}
    className={`bg-gray-900 border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-colors ${className}`}
  >
    {children}
  </motion.div>
);

const SectionHeader = ({ icon: Icon, title, color }: { icon: any, title: string, color: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <Icon className={`text-${color}`} size={24} />
    <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase">{title}</h3>
  </div>
);

// --- UNIFIED STANDARD LAYOUT ---
const StandardLayout = ({ activity }: { activity: Activity }) => {
  return (
    <div className="mt-8 pb-32 space-y-8">
       
       {/* Preview Gallery - Horizontal Scroll */}
       {activity.previewItems && (
         <div>
            <SectionHeader icon={Camera} title="Aperçu" color={activity.color} />
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {activity.previewItems.map((item, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="min-w-[200px] md:min-w-[250px] aspect-[4/3] rounded-2xl overflow-hidden relative group border border-white/10"
                    >
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                            <span className="text-white font-bold text-sm uppercase tracking-wide">{item.title}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
         </div>
       )}

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Info & Features */}
           <div className="space-y-6">
                <BentoBox className="bg-gray-900 h-full">
                    <SectionHeader icon={Info} title="L'Expérience" color={activity.color} />
                    <p className="text-gray-300 leading-relaxed text-lg font-light mb-6">
                        {activity.description}
                    </p>
                    <div className="flex items-center gap-6 text-gray-400">
                        {activity.players && (
                             <div className="flex items-center gap-2">
                                <Users size={18} className={`text-${activity.color}`} />
                                <span className="text-sm font-bold uppercase">{activity.players} Joueurs</span>
                             </div>
                        )}
                        {activity.waitingTime && (
                             <div className="flex items-center gap-2">
                                <Clock size={18} className={`text-${activity.color}`} />
                                <span className="text-sm font-bold uppercase">{activity.waitingTime}</span>
                             </div>
                        )}
                    </div>
                </BentoBox>
           </div>

           {/* Pricing Plans Grid */}
           <div className="space-y-4">
               <SectionHeader icon={Ticket} title="Tarifs" color={activity.color} />
               <div className="grid grid-cols-1 gap-3">
                   {activity.pricePlans?.map((plan, idx) => (
                       <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + (idx * 0.1) }}
                            className="bg-gray-800/50 border border-white/5 rounded-xl p-4 flex justify-between items-center group hover:bg-gray-800 transition-colors"
                       >
                           <div>
                               <h4 className="text-white font-bold text-lg">{plan.title}</h4>
                               <p className="text-gray-400 text-xs uppercase tracking-wider">{plan.detail}</p>
                           </div>
                           <div className={`text-2xl font-display font-bold text-${activity.color}`}>
                               {plan.price}
                           </div>
                       </motion.div>
                   ))}
               </div>
           </div>
       </div>
    </div>
  );
};

// --- MAIN WRAPPER ---

const ActivityView: React.FC<ActivityViewProps> = ({ activity }) => {
  return (
    <div className="h-full flex flex-col pt-24 md:pt-32 px-6 md:px-12">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Hero Section */}
        <div className="relative w-full h-48 md:h-64 rounded-[2.5rem] overflow-hidden shadow-xl mb-8 group bg-gray-900">
          <img 
            src={activity.image} 
            className="w-full h-full object-cover opacity-60"
            alt={activity.title}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/60 to-transparent" />
          
          <div className="absolute bottom-0 left-0 p-8 md:p-10 max-w-2xl">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900 border border-white/10 text-${activity.color} text-xs font-bold uppercase tracking-wider mb-4`}>
                <activity.icon size={14} /> Activité Vedette
              </div>
              <h2 className="font-display text-4xl md:text-6xl text-white uppercase font-bold tracking-tighter leading-none mb-2">
                {activity.title}
              </h2>
          </div>
        </div>

        {/* Content Injection */}
        <StandardLayout activity={activity} />
      </div>

      {/* Floating Action Bar (Solid Color) */}
      <div className="absolute bottom-24 left-6 right-6 md:left-12 md:right-12">
        <div className="bg-gray-900 border border-white/10 rounded-2xl p-4 flex justify-between items-center shadow-2xl">
           <div className="flex items-center gap-4 pl-4">
              <div className={`p-3 bg-gray-800 rounded-xl text-${activity.color}`}>
                 <MapPin size={24} />
              </div>
              <div className="hidden md:block">
                 <p className="text-white font-bold text-sm">Zone {activity.title}</p>
                 <p className="text-gray-400 text-xs">Aile Nord, Niveau 1</p>
              </div>
           </div>
           
           <button className={`bg-${activity.color} text-black font-display font-bold text-lg px-8 py-3 rounded-xl shadow-lg active:scale-95 transition-transform`}>
              INFO COMPTOIR
           </button>
        </div>
      </div>
    </div>
  );
};

export default ActivityView;