import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../DataContext';
import { Utensils, Info, Coffee, Pizza, Sparkles, Plus, Minus, ShoppingCart, CheckCircle, Clock, X } from 'lucide-react';
import { SnackItem } from '../types';

interface CartItem extends SnackItem {
  quantity: number;
}

const SnackView: React.FC = () => {
  const { snackMenu, addOrder } = useData();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderStatus, setOrderStatus] = useState<'idle' | 'sending' | 'confirmed'>('idle');
  
  // Simulate a unique table ID
  const tableId = useMemo(() => Math.floor(Math.random() * 20) + 1, []);

  // Performance: Simple fade in
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.3 } }
  };

  const addToCart = (item: SnackItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const price = parseFloat(item.price.replace('€', ''));
      return acc + (price * item.quantity);
    }, 0);
  }, [cart]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSendOrder = () => {
    setOrderStatus('sending');
    
    // Add real order to context
    addOrder(tableId, cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
    })), cartTotal);

    setTimeout(() => {
      setOrderStatus('confirmed');
      setCart([]); // Clear local cart as order is "sent"
      setTimeout(() => {
        setIsOrderModalOpen(false);
        setOrderStatus('idle');
      }, 4000);
    }, 1500);
  };

  const foods = snackMenu.filter(item => item.category === 'food' || item.category === 'combo');
  const drinks = snackMenu.filter(item => item.category === 'drink');

  const MenuSection = ({ title, icon: Icon, items }: { title: string, icon: any, items: SnackItem[] }) => (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-6">
         <div className="p-3 rounded-xl bg-neon-green/10 text-neon-green"><Icon size={24} /></div>
         <h3 className="text-3xl font-display font-bold text-white uppercase tracking-tight">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {items.map((menuItem) => (
          <div 
            key={menuItem.id}
            className="bg-gray-900 border border-white/5 rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                {menuItem.image}
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-display text-lg font-bold text-white mb-1 leading-tight">{menuItem.name}</h4>
                </div>
                <div className="flex justify-between items-end mt-2">
                   <span className="text-xl font-display font-bold text-neon-green tracking-tight">{menuItem.price}</span>
                   
                   <button 
                     onClick={() => addToCart(menuItem)}
                     className="bg-white text-black p-2 rounded-lg hover:bg-neon-green transition-colors active:scale-95"
                   >
                      <Plus size={20} />
                   </button>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col pt-32 px-6 md:px-12 pb-40 relative">
      
      {/* Header Info */}
      <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
        <div>
          <h2 className="font-display text-5xl md:text-6xl text-neon-green mb-2 uppercase tracking-tighter">Le Snack</h2>
          <p className="text-xl text-gray-400 font-light">Commandez depuis votre table</p>
        </div>
        <div className="bg-gray-800 px-6 py-3 rounded-xl border border-white/10 text-center">
            <span className="text-gray-400 text-xs uppercase tracking-widest block">Votre Table</span>
            <span className="text-3xl font-display font-bold text-white">#{tableId}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
        >
           <MenuSection title="Faim de Loup" icon={Pizza} items={foods} />
           <MenuSection title="Bar & Boissons" icon={Coffee} items={drinks} />
        </motion.div>
      </div>

      {/* Floating Cart Bar */}
      <AnimatePresence>
        {cartCount > 0 && (
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="absolute bottom-28 left-6 right-6 md:left-12 md:right-12 z-40"
            >
                <div className="bg-neon-green text-black rounded-2xl p-4 shadow-2xl flex justify-between items-center cursor-pointer hover:brightness-110 transition-all" onClick={() => setIsOrderModalOpen(true)}>
                    <div className="flex items-center gap-4">
                        <div className="bg-black text-neon-green font-bold w-10 h-10 rounded-full flex items-center justify-center">
                            {cartCount}
                        </div>
                        <span className="font-bold text-lg uppercase tracking-wide">Voir la commande</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-display font-bold text-2xl">{cartTotal.toFixed(2)}€</span>
                        <div className="bg-black/10 p-2 rounded-lg">
                           <ShoppingCart size={24} />
                        </div>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Order Modal */}
      <AnimatePresence>
        {isOrderModalOpen && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
                onClick={() => setIsOrderModalOpen(false)}
            >
                <motion.div 
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="bg-gray-900 w-full max-w-lg rounded-3xl border border-white/10 overflow-hidden flex flex-col max-h-[80vh]"
                    onClick={(e) => e.stopPropagation()}
                >
                    {orderStatus === 'idle' ? (
                        <>
                            <div className="p-6 bg-gray-800 border-b border-white/10 flex justify-between items-center">
                                <h3 className="text-2xl font-display font-bold text-white">Votre Commande</h3>
                                <button onClick={() => setIsOrderModalOpen(false)}><X className="text-gray-400 hover:text-white" /></button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center bg-black/20 p-4 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <span className="text-2xl">{item.image}</span>
                                            <div>
                                                <div className="text-white font-bold">{item.name}</div>
                                                <div className="text-neon-green text-sm">{item.price}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-1">
                                            <button onClick={() => removeFromCart(item.id)} className="p-1 hover:text-red-400 transition-colors"><Minus size={16} /></button>
                                            <span className="font-bold w-4 text-center">{item.quantity}</span>
                                            <button onClick={() => addToCart(item)} className="p-1 hover:text-green-400 transition-colors"><Plus size={16} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-6 bg-gray-800 border-t border-white/10">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-400 uppercase tracking-widest text-sm">Total à payer</span>
                                    <span className="text-3xl font-display font-bold text-white">{cartTotal.toFixed(2)}€</span>
                                </div>
                                <button 
                                    onClick={handleSendOrder}
                                    className="w-full bg-neon-green text-black font-bold font-display text-xl py-4 rounded-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    <Utensils size={24} />
                                    ENVOYER EN CUISINE
                                </button>
                                <p className="text-center text-gray-500 text-xs mt-4">
                                    Le paiement se fera auprès du serveur à la fin du repas.
                                </p>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]">
                            {orderStatus === 'sending' ? (
                                <>
                                    <Clock size={64} className="text-neon-blue animate-pulse mb-6" />
                                    <h3 className="text-2xl font-bold text-white mb-2">Envoi en cours...</h3>
                                    <p className="text-gray-400">Transmission à la cuisine</p>
                                </>
                            ) : (
                                <>
                                    <div className="w-20 h-20 bg-neon-green rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle size={48} className="text-black" />
                                    </div>
                                    <h3 className="text-3xl font-display font-bold text-white mb-4">Commande Reçue !</h3>
                                    <p className="text-gray-300 text-lg mb-8">
                                        Asseyez-vous, détendez-vous. <br/>
                                        Vos snacks arrivent bientôt à la <strong className="text-neon-green">Table {tableId}</strong>.
                                    </p>
                                    <div className="bg-gray-800 p-4 rounded-xl text-sm text-gray-400">
                                        Votre note reste ouverte jusqu'au paiement final avec le serveur.
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SnackView;