import React, { useState } from 'react';
import { X, Save, RefreshCw, Monitor, Lock, Unlock, Image as ImageIcon, Euro, Type, Wand2, Loader2, ClipboardList, CheckCircle, XCircle, Clock, Shield, User } from 'lucide-react';
import { useData } from '../DataContext';
import { IMAGES } from '../constants';
import { GoogleGenAI } from "@google/genai";
import { Order } from '../types';

interface AdminPanelProps {
  onClose: () => void;
}

type AccessLevel = 'admin' | 'staff' | null;

const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const { activities, images, snackMenu, config, orders, updateActivity, updateImage, updateSnackPrice, updateConfig, updateOrderStatus, resetData } = useData();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessLevel, setAccessLevel] = useState<AccessLevel>(null);
  const [pin, setPin] = useState('');
  const [activeTab, setActiveTab] = useState<'activities' | 'images' | 'snacks' | 'config' | 'orders'>('activities');

  // AI Editing State
  const [editingImageKey, setEditingImageKey] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePin = (digit: string) => {
    const newPin = pin + digit;
    setPin(newPin);
    
    // ADMIN CODE: 1234
    if (newPin === '1234') {
        setIsAuthenticated(true);
        setAccessLevel('admin');
        setActiveTab('orders'); // Default to orders for admin too, often most important
    }
    // STAFF CODE: 0000
    else if (newPin === '0000') {
        setIsAuthenticated(true);
        setAccessLevel('staff');
        setActiveTab('orders');
    }

    if (newPin.length >= 4 && newPin !== '1234' && newPin !== '0000') {
      setTimeout(() => setPin(''), 500);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const handleAiEdit = async (key: keyof typeof IMAGES, currentUrl: string) => {
    if (!aiPrompt) return;
    setIsGenerating(true);

    try {
      const imageResponse = await fetch(currentUrl, { mode: 'cors' }).catch(() => null);
      if (!imageResponse || !imageResponse.ok) {
          throw new Error("Impossible de télécharger l'image source (CORS ?)");
      }

      const blob = await imageResponse.blob();
      const base64Original = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      
      const base64Data = base64Original.split(',')[1];
      const mimeType = imageResponse.headers.get('content-type') || 'image/jpeg';

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { 
              inlineData: { 
                mimeType: mimeType, 
                data: base64Data 
              } 
            },
            { text: `Edit this image: ${aiPrompt}` }
          ]
        }
      });

      let newImageUrl = '';
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            newImageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (newImageUrl) {
        updateImage(key, newImageUrl);
        setEditingImageKey(null);
        setAiPrompt('');
      } else {
        alert("L'IA n'a pas renvoyé d'image. Essayez une instruction différente.");
      }

    } catch (e) {
      console.error("AI Generation Error:", e);
      alert("Erreur: " + (e instanceof Error ? e.message : "Inconnue"));
    } finally {
      setIsGenerating(false);
    }
  };

  const editableImages: { key: keyof typeof IMAGES; label: string }[] = [
    { key: 'ATTRACT_BG', label: 'Écran de Veille (Fond)' },
    { key: 'MENU_BG', label: 'Menu Principal (Fond)' },
    { key: 'MAP', label: 'Plan du Centre' },
    { key: 'BOWLING', label: 'Bowling' },
    { key: 'LASER', label: 'Laser Game' },
    { key: 'ESCAPE', label: 'Escape Game' },
    { key: 'VR', label: 'Réalité Virtuelle' },
    { key: 'KARAOKE', label: 'Karaoke' },
    { key: 'ARCADE', label: 'Arcade' },
    { key: 'SNACK', label: 'Snack / Restaurant' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center">
        <div className="bg-gray-900 p-8 rounded-3xl border border-white/10 w-96 text-center shadow-2xl">
          <Lock size={48} className="mx-auto text-neon-pink mb-4" />
          <h2 className="text-2xl text-white font-display mb-2">Accès Sécurisé</h2>
          <p className="text-gray-500 mb-6 text-sm">Entrez votre code personnel</p>
          
          <div className="flex justify-center gap-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`w-4 h-4 rounded-full transition-all ${pin.length >= i ? 'bg-neon-pink scale-125' : 'bg-gray-700'}`} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button key={num} onClick={() => handlePin(num.toString())} className="h-16 rounded-xl bg-gray-800 text-2xl font-bold text-white active:bg-neon-pink active:text-black transition-colors hover:bg-gray-700">
                {num}
              </button>
            ))}
            <button onClick={() => setPin('')} className="h-16 rounded-xl bg-red-900/30 text-red-500 font-bold hover:bg-red-900/50">C</button>
            <button onClick={() => handlePin('0')} className="h-16 rounded-xl bg-gray-800 text-2xl font-bold text-white hover:bg-gray-700">0</button>
            <button onClick={onClose} className="h-16 rounded-xl bg-gray-700 text-white font-bold hover:bg-gray-600"><X size={24} className="mx-auto" /></button>
          </div>
          <div className="text-xs text-gray-600 mt-4">
            Admin: 1234 | Staff: 0000
          </div>
        </div>
      </div>
    );
  }

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const historyOrders = orders.filter(o => o.status !== 'pending');

  return (
    <div className="fixed inset-0 z-[60] bg-gray-900 flex flex-col font-sans">
      {/* Header */}
      <div className={`p-6 flex justify-between items-center border-b shrink-0 ${accessLevel === 'staff' ? 'bg-gray-900 border-neon-blue/30' : 'bg-gray-800 border-white/10'}`}>
        <h2 className="text-2xl font-display text-white flex items-center gap-3">
          {accessLevel === 'admin' ? <Shield className="text-neon-pink" /> : <User className="text-neon-blue" />}
          {accessLevel === 'admin' ? 'Admin Master' : 'Mode Staff'}
        </h2>
        
        <div className="flex gap-4">
          <button onClick={toggleFullscreen} className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors">
            <Monitor size={20} /> <span className="hidden md:inline">Plein Écran</span>
          </button>
          
          {/* Only show Reset button for Admin */}
          {accessLevel === 'admin' && (
            <button onClick={() => { if(confirm('Réinitialiser toutes les données par défaut ?')) resetData(); }} className="bg-red-900/30 text-red-400 border border-red-900/50 hover:bg-red-900/50 px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors">
              <RefreshCw size={20} /> <span className="hidden md:inline">Reset Usine</span>
            </button>
          )}
          
          <button onClick={onClose} className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-bold transition-colors">
            Fermer
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-4 gap-4 bg-gray-800/50 overflow-x-auto shrink-0 border-b border-white/5">
        <button onClick={() => setActiveTab('orders')} className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 whitespace-nowrap ${activeTab === 'orders' ? 'bg-orange-500 text-black' : 'bg-gray-700 text-gray-400'}`}>
          <ClipboardList size={18} /> Commandes 
          {pendingOrders.length > 0 && <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">{pendingOrders.length}</span>}
        </button>

        {/* RESTRICTED TABS - ONLY FOR ADMIN */}
        {accessLevel === 'admin' && (
            <>
                <button onClick={() => setActiveTab('config')} className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 whitespace-nowrap ${activeTab === 'config' ? 'bg-white text-black' : 'bg-gray-700 text-gray-400'}`}><Type size={18} /> Titres & Textes</button>
                <button onClick={() => setActiveTab('activities')} className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap ${activeTab === 'activities' ? 'bg-neon-blue text-black' : 'bg-gray-700 text-gray-400'}`}>Activités</button>
                <button onClick={() => setActiveTab('snacks')} className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap ${activeTab === 'snacks' ? 'bg-neon-green text-black' : 'bg-gray-700 text-gray-400'}`}>Snack & Prix</button>
                <button onClick={() => setActiveTab('images')} className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap ${activeTab === 'images' ? 'bg-neon-pink text-black' : 'bg-gray-700 text-gray-400'}`}>Images & Map</button>
            </>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        
        {/* ORDERS TAB (Available to both) */}
        {activeTab === 'orders' && (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pending Orders Column */}
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-4 flex items-center gap-2"><Clock /> En Attente ({pendingOrders.length})</h3>
                <div className="space-y-4">
                  {pendingOrders.length === 0 ? (
                    <div className="text-gray-500 italic p-4 border border-white/5 rounded-xl bg-gray-800/50">Aucune commande en attente.</div>
                  ) : (
                    pendingOrders.map(order => (
                      <div key={order.id} className="bg-gray-800 border-l-4 border-orange-500 rounded-xl p-4 shadow-lg animate-in fade-in slide-in-from-left-4">
                        <div className="flex justify-between items-start mb-3 border-b border-white/10 pb-2">
                           <div>
                             <span className="text-xs text-gray-400 uppercase tracking-widest">Table</span>
                             <div className="text-2xl font-bold text-white">#{order.tableId}</div>
                           </div>
                           <div className="text-right">
                             <div className="text-xs text-gray-400">{new Date(order.timestamp).toLocaleTimeString()}</div>
                             <div className="text-lg font-bold text-orange-500">#{order.id}</div>
                           </div>
                        </div>
                        <div className="space-y-2 mb-4">
                           {order.items.map((item, idx) => (
                             <div key={idx} className="flex justify-between text-gray-300">
                               <span><span className="font-bold text-white">{item.quantity}x</span> {item.name}</span>
                               <span>{item.price}</span>
                             </div>
                           ))}
                        </div>
                        <div className="flex justify-between items-center pt-2">
                           <div className="font-bold text-xl text-white">Total: {order.total.toFixed(2)}€</div>
                           <div className="flex gap-2">
                             <button onClick={() => updateOrderStatus(order.id, 'cancelled')} className="p-2 bg-gray-700 hover:bg-red-900/50 text-red-400 rounded-lg transition-colors"><XCircle size={20} /></button>
                             <button onClick={() => updateOrderStatus(order.id, 'completed')} className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg flex items-center gap-2 transition-colors"><CheckCircle size={18} /> Prêt</button>
                           </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Completed/History Column */}
              <div>
                <h3 className="text-xl font-bold text-gray-400 mb-4 flex items-center gap-2"><ClipboardList /> Historique Récent</h3>
                <div className="space-y-4 opacity-70">
                   {historyOrders.slice(0, 5).map(order => (
                      <div key={order.id} className={`bg-gray-800 border-l-4 ${order.status === 'completed' ? 'border-green-500' : 'border-red-500'} rounded-xl p-4`}>
                        <div className="flex justify-between items-center">
                           <div>
                             <span className="font-bold text-white">Table #{order.tableId}</span>
                             <span className="text-gray-400 text-sm ml-2">({order.items.length} articles)</span>
                           </div>
                           <span className={`text-sm font-bold uppercase ${order.status === 'completed' ? 'text-green-500' : 'text-red-500'}`}>
                             {order.status === 'completed' ? 'Terminé' : 'Annulé'}
                           </span>
                        </div>
                      </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ADMIN ONLY CONTENT */}
        {accessLevel === 'admin' && (
            <>
                {/* CONFIG TAB */}
                {activeTab === 'config' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="bg-black/40 p-8 rounded-3xl border border-white/10">
                            <h3 className="text-2xl font-display text-white mb-6 border-b border-white/10 pb-2">Écran de Veille</h3>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-gray-400 text-sm mb-2 font-bold uppercase tracking-wider">Titre Principal</label>
                                    <input 
                                        type="text" 
                                        value={config.attractTitle} 
                                        onChange={(e) => updateConfig('attractTitle', e.target.value)} 
                                        className="w-full bg-gray-800 border-2 border-gray-700 focus:border-neon-blue rounded-xl p-4 text-white text-xl font-bold outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm mb-2 font-bold uppercase tracking-wider">Sous-titre</label>
                                    <input 
                                        type="text" 
                                        value={config.attractSubtitle} 
                                        onChange={(e) => updateConfig('attractSubtitle', e.target.value)} 
                                        className="w-full bg-gray-800 border-2 border-gray-700 focus:border-neon-blue rounded-xl p-4 text-white text-xl font-bold outline-none transition-colors"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-black/40 p-8 rounded-3xl border border-white/10">
                            <h3 className="text-2xl font-display text-white mb-6 border-b border-white/10 pb-2">Menu Principal</h3>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-gray-400 text-sm mb-2 font-bold uppercase tracking-wider">Titre Menu</label>
                                    <input 
                                        type="text" 
                                        value={config.menuTitle} 
                                        onChange={(e) => updateConfig('menuTitle', e.target.value)} 
                                        className="w-full bg-gray-800 border-2 border-gray-700 focus:border-neon-blue rounded-xl p-4 text-white text-xl font-bold outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm mb-2 font-bold uppercase tracking-wider">Sous-titre</label>
                                    <input 
                                        type="text" 
                                        value={config.menuSubtitle} 
                                        onChange={(e) => updateConfig('menuSubtitle', e.target.value)} 
                                        className="w-full bg-gray-800 border-2 border-gray-700 focus:border-neon-blue rounded-xl p-4 text-white text-xl font-bold outline-none transition-colors"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ACTIVITIES TAB */}
                {activeTab === 'activities' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                        {activities.map(activity => (
                            <div key={activity.id} className="bg-gray-800 p-6 rounded-2xl border border-white/5 flex gap-4">
                                <div className={`w-16 h-16 rounded-xl bg-gray-900 flex items-center justify-center text-${activity.color} shrink-0`}>
                                    <activity.icon size={32} />
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="flex justify-between">
                                        <h4 className="font-bold text-xl text-white">{activity.title}</h4>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs text-gray-400 block mb-1 uppercase">Attente</label>
                                            <input 
                                                type="text" 
                                                value={activity.waitingTime || ''} 
                                                onChange={(e) => updateActivity(activity.id, 'waitingTime', e.target.value)}
                                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-400 block mb-1 uppercase">Joueurs</label>
                                            <input 
                                                type="text" 
                                                value={activity.players || ''} 
                                                onChange={(e) => updateActivity(activity.id, 'players', e.target.value)}
                                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* SNACKS TAB */}
                {activeTab === 'snacks' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {snackMenu.map(item => (
                            <div key={item.id} className="bg-gray-800 p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                                <div className="text-4xl">{item.image}</div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-white mb-2">{item.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <Euro size={16} className="text-neon-green" />
                                        <input 
                                            type="text" 
                                            value={item.price} 
                                            onChange={(e) => updateSnackPrice(item.id, e.target.value)}
                                            className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-1 text-neon-green font-bold w-24"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* IMAGES TAB */}
                {activeTab === 'images' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto pb-20">
                        {editableImages.map(img => (
                            <div key={img.key} className="bg-gray-800 p-6 rounded-3xl border border-white/10 group">
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="font-bold text-white text-lg">{img.label}</h4>
                                    <button 
                                        onClick={() => setEditingImageKey(editingImageKey === img.key ? null : img.key)}
                                        className={`p-2 rounded-lg transition-colors ${editingImageKey === img.key ? 'bg-neon-pink text-black' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
                                    >
                                        <Wand2 size={20} />
                                    </button>
                                </div>
                                
                                <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden mb-4 relative">
                                    <img src={images[img.key]} alt={img.label} className="w-full h-full object-cover" />
                                </div>

                                {editingImageKey === img.key ? (
                                    <div className="bg-gray-900 p-4 rounded-xl border border-neon-pink/30 animate-in fade-in slide-in-from-top-2">
                                        <label className="block text-neon-pink text-sm font-bold mb-2 flex items-center gap-2">
                                            <Wand2 size={14} />
                                            MODIFICATION IA (Gemini)
                                        </label>
                                        <textarea 
                                            value={aiPrompt}
                                            onChange={(e) => setAiPrompt(e.target.value)}
                                            placeholder="Décrivez les modifications (ex: Ajoutez des néons bleus, rendez l'ambiance plus sombre...)"
                                            className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white text-sm min-h-[80px] mb-3 focus:border-neon-pink outline-none"
                                        />
                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => handleAiEdit(img.key, images[img.key])}
                                                disabled={isGenerating || !aiPrompt}
                                                className="flex-1 bg-neon-pink text-black font-bold py-2 rounded-lg hover:bg-white transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
                                            >
                                                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
                                                {isGenerating ? 'Génération...' : 'Générer'}
                                            </button>
                                            <button 
                                                onClick={() => setEditingImageKey(null)}
                                                className="px-4 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600"
                                            >
                                                Annuler
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-gray-500 text-xs mb-1 uppercase">URL de l'image</label>
                                        <div className="flex gap-2">
                                            <input 
                                                type="text" 
                                                value={images[img.key]} 
                                                onChange={(e) => updateImage(img.key, e.target.value)}
                                                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-gray-300 text-sm truncate focus:text-white"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;