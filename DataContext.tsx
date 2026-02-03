import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { ACTIVITIES, IMAGES as INITIAL_IMAGES, SNACK_MENU, DEFAULT_CONFIG } from './constants';
import { Activity, SnackItem, AppConfig, Order, OrderItem } from './types';

// Updated version to force clear of old data
const DATA_VERSION = '1.7'; 

interface DataContextType {
  activities: Activity[];
  images: typeof INITIAL_IMAGES;
  snackMenu: SnackItem[];
  config: AppConfig;
  orders: Order[];
  updateActivity: (id: string, field: keyof Activity, value: any) => void;
  updateImage: (key: keyof typeof INITIAL_IMAGES, url: string) => void;
  updateSnackPrice: (id: number, newPrice: string) => void;
  updateConfig: (field: keyof AppConfig, value: string) => void;
  addOrder: (tableId: number, items: OrderItem[], total: number) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  
  const checkVersion = () => {
    const savedVersion = localStorage.getItem('kiosk_data_version');
    if (savedVersion !== DATA_VERSION) {
      console.log('Detected new data version. Resetting local storage.');
      localStorage.removeItem('kiosk_activities');
      localStorage.removeItem('kiosk_images');
      localStorage.removeItem('kiosk_snacks');
      localStorage.removeItem('kiosk_config');
      localStorage.removeItem('kiosk_orders');
      localStorage.setItem('kiosk_data_version', DATA_VERSION);
    }
  };

  const [activities, setActivities] = useState<Activity[]>(() => {
    checkVersion();
    const saved = localStorage.getItem('kiosk_activities');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // CRITICAL FIX: Re-hydrate icons because React components (functions) are lost during JSON.stringify
        return parsed.map((savedActivity: any) => {
          const defaultActivity = ACTIVITIES.find(a => a.id === savedActivity.id);
          return {
            ...savedActivity,
            // Restore the icon component from the static constants if missing
            icon: defaultActivity ? defaultActivity.icon : savedActivity.icon
          };
        });
      } catch (err) {
        console.error("Error loading activities from storage", err);
        return ACTIVITIES;
      }
    }
    return ACTIVITIES;
  });

  const [images, setImages] = useState<typeof INITIAL_IMAGES>(() => {
    const saved = localStorage.getItem('kiosk_images');
    return saved ? JSON.parse(saved) : INITIAL_IMAGES;
  });

  const [snackMenu, setSnackMenu] = useState<SnackItem[]>(() => {
    const saved = localStorage.getItem('kiosk_snacks');
    return saved ? JSON.parse(saved) : SNACK_MENU;
  });

  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('kiosk_config');
    return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kiosk_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist changes
  useEffect(() => {
    localStorage.setItem('kiosk_activities', JSON.stringify(activities));
  }, [activities]);
  
  useEffect(() => localStorage.setItem('kiosk_images', JSON.stringify(images)), [images]);
  useEffect(() => localStorage.setItem('kiosk_snacks', JSON.stringify(snackMenu)), [snackMenu]);
  useEffect(() => localStorage.setItem('kiosk_config', JSON.stringify(config)), [config]);
  useEffect(() => localStorage.setItem('kiosk_orders', JSON.stringify(orders)), [orders]);

  const updateActivity = (id: string, field: keyof Activity, value: any) => {
    setActivities(prev => prev.map(act => 
      act.id === id ? { ...act, [field]: value } : act
    ));
  };

  const updateImage = (key: keyof typeof INITIAL_IMAGES, url: string) => {
    setImages(prev => ({ ...prev, [key]: url }));

    const keyToActivityId: Record<string, string> = {
      'BOWLING': 'bowling',
      'LASER': 'laser',
      'ESCAPE': 'escape',
      'VR': 'vr',
      'KARAOKE': 'karaoke',
      'ARCADE': 'arcade',
      'SNACK': 'snack'
    };

    const activityId = keyToActivityId[key];
    if (activityId) {
      setActivities(prev => prev.map(act => 
        act.id === activityId ? { ...act, image: url } : act
      ));
    }
  };

  const updateSnackPrice = (id: number, newPrice: string) => {
    setSnackMenu(prev => prev.map(item => 
      item.id === id ? { ...item, price: newPrice } : item
    ));
  };

  const updateConfig = (field: keyof AppConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const addOrder = (tableId: number, items: OrderItem[], total: number) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      tableId,
      items,
      total,
      status: 'pending',
      timestamp: Date.now()
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const resetData = () => {
    setActivities(ACTIVITIES);
    setImages(INITIAL_IMAGES);
    setSnackMenu(SNACK_MENU);
    setConfig(DEFAULT_CONFIG);
    setOrders([]);
    localStorage.removeItem('kiosk_activities');
    localStorage.removeItem('kiosk_images');
    localStorage.removeItem('kiosk_snacks');
    localStorage.removeItem('kiosk_config');
    localStorage.removeItem('kiosk_orders');
    localStorage.setItem('kiosk_data_version', DATA_VERSION);
    window.location.reload();
  };

  return (
    <DataContext.Provider value={{ activities, images, snackMenu, config, orders, updateActivity, updateImage, updateSnackPrice, updateConfig, addOrder, updateOrderStatus, resetData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};