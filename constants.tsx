import { Gamepad2, Crosshair, Lock, Pizza, MapPin, Glasses, Mic2, Tv } from 'lucide-react';
import { Activity, SnackItem, EscapeRoom, ScreenState, AppConfig } from './types';

export const DEFAULT_CONFIG: AppConfig = {
  attractTitle: "NEON PULSE",
  attractSubtitle: "CENTRE DE LOISIRS AUGMENTÉ",
  menuTitle: "CHOISISSEZ VOTRE AVENTURE",
  menuSubtitle: "Glissez pour découvrir nos univers"
};

// Updated Unsplash URLs for better reliability and theme matching
export const IMAGES = {
  // Neon Arcade / Gaming Vibe (General background)
  ATTRACT_BG: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1920&auto=format&fit=crop",
  // Main Menu Background - Darker abstract neon or building interior
  MENU_BG: "https://images.unsplash.com/photo-1519608487953-e999c9dc746f?q=80&w=1920&auto=format&fit=crop",
  // Bowling Alley (Pins close up or alley view)
  BOWLING: "https://images.unsplash.com/photo-1538513633433-8cbfa5634e00?q=80&w=1200&auto=format&fit=crop",
  // Neon/Cyberpunk city (Laser Tag)
  LASER: "https://images.unsplash.com/photo-1627448332468-19aa83e40702?q=80&w=1200&auto=format&fit=crop",
  // Mysterious / Dark Texture (Escape Room)
  ESCAPE: "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=1200&auto=format&fit=crop",
  // Food / Burger & Pizza
  SNACK: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
  // Game Center Floor Plan / Blueprint style
  MAP: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop",
  // VR Headset
  VR: "https://images.unsplash.com/photo-1592478411213-61535fdd86f2?q=80&w=1200&auto=format&fit=crop",
  // Karaoke Microphone
  KARAOKE: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
  // Arcade Machines
  ARCADE: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop"
};

export const ACTIVITIES: Activity[] = [
  {
    id: 'bowling',
    title: 'Bowling Neon',
    description: '12 Pistes professionnelles avec ambiance cosmique.',
    icon: Gamepad2,
    image: IMAGES.BOWLING,
    color: 'neon-blue',
    screen: ScreenState.BOWLING,
    waitingTime: '15 min',
    players: '1-6',
    pricePlans: [
        { title: 'Partie Standard', price: '8€', detail: 'Par personne / par partie' },
        { title: 'Forfait 2h', price: '14€', detail: 'Location chaussures incluse' },
        { title: 'Tarif Étudiant', price: '6€', detail: 'Sur présentation de carte' },
        { title: 'Piste VIP', price: '60€', detail: 'Max 6 pers, 1h, 1 Boisson incl.' }
    ],
    previewItems: [
        { title: 'Piste Cosmique', image: 'https://images.unsplash.com/photo-1538513633433-8cbfa5634e00?q=80&w=600&auto=format&fit=crop' },
        { title: 'Zone Lounge', image: 'https://images.unsplash.com/photo-1560185007-c579be687395?q=80&w=600&auto=format&fit=crop' },
        { title: 'Boules Pro', image: 'https://images.unsplash.com/photo-1610416867332-901c828cb0df?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: 'laser',
    title: 'Laser Game',
    description: 'Affrontez vos amis dans notre labyrinthe de 500m².',
    icon: Crosshair,
    image: IMAGES.LASER,
    color: 'neon-pink',
    screen: ScreenState.LASER,
    waitingTime: 'Dispo',
    players: '4-20',
    pricePlans: [
        { title: 'Solo Mission', price: '10€', detail: '20 minutes de jeu' },
        { title: 'Double Impact', price: '18€', detail: '2 parties de 20 min' },
        { title: 'Pass Unlimited', price: '25€', detail: 'Jeu illimité (Mardi soir)' }
    ],
    previewItems: [
        { title: 'Labyrinthe', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop' },
        { title: 'Équipement V3', image: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=600&auto=format&fit=crop' },
        { title: 'Base Rouge', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: 'escape',
    title: 'Escape Game',
    description: '3 Salles, 60 minutes. Saurez-vous vous échapper ?',
    icon: Lock,
    image: IMAGES.ESCAPE,
    color: 'neon-purple',
    screen: ScreenState.ESCAPE,
    waitingTime: 'Sur résa',
    players: '3-6',
    pricePlans: [
        { title: 'Duo', price: '30€', detail: 'Par personne' },
        { title: 'Squad (3-4)', price: '25€', detail: 'Par personne' },
        { title: 'Team (5-6)', price: '22€', detail: 'Par personne' }
    ],
    previewItems: [
        { title: 'Sherlock Room', image: 'https://images.unsplash.com/photo-1565551932427-46487e937d37?q=80&w=600&auto=format&fit=crop' },
        { title: 'Zombie Lab', image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=600&auto=format&fit=crop' },
        { title: 'Temple Maya', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: 'vr',
    title: 'Réalité Virtuelle',
    description: 'Exploration spatiale et combats de robots en VR.',
    icon: Glasses,
    image: IMAGES.VR,
    color: 'neon-blue',
    screen: ScreenState.VR,
    waitingTime: '5 min',
    players: '1-4',
    pricePlans: [
        { title: 'Découverte', price: '15€', detail: '30 minutes' },
        { title: 'Immersion', price: '28€', detail: '1 heure' },
        { title: 'Groupe (4)', price: '100€', detail: '1 heure / 4 postes' }
    ],
    previewItems: [
        { title: 'Space Pirates', image: 'https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?q=80&w=600&auto=format&fit=crop' },
        { title: 'Zombie VR', image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=600&auto=format&fit=crop' },
        { title: 'Simulateur F1', image: 'https://images.unsplash.com/photo-1592478411213-61535fdd86f2?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: 'karaoke',
    title: 'Karaoke Box',
    description: 'Chantez comme une star dans nos box privés insonorisés.',
    icon: Mic2,
    image: IMAGES.KARAOKE,
    color: 'neon-pink',
    screen: ScreenState.KARAOKE,
    waitingTime: 'Dispo',
    players: '2-10',
    pricePlans: [
        { title: 'Small Box', price: '30€', detail: '1h / Jusqu\'à 4 pers' },
        { title: 'Medium Box', price: '50€', detail: '1h / Jusqu\'à 8 pers' },
        { title: 'Party Box', price: '80€', detail: '1h / Jusqu\'à 15 pers' }
    ],
    previewItems: [
        { title: 'Box Disco', image: 'https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=600&auto=format&fit=crop' },
        { title: 'Box Rock', image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=600&auto=format&fit=crop' },
        { title: 'Catalogue', image: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: 'arcade',
    title: 'Arcade Retro',
    description: 'Retrogaming, flippers et bornes japonaises.',
    icon: Gamepad2,
    image: IMAGES.ARCADE,
    color: 'neon-purple',
    screen: ScreenState.ARCADE,
    waitingTime: 'Accès libre',
    players: 'Solo/Duo',
    pricePlans: [
        { title: '1 Jeton', price: '1€', detail: '1 partie' },
        { title: '12 Jetons', price: '10€', detail: '+ 2 offerts' },
        { title: '30 Jetons', price: '20€', detail: '+ 10 offerts' }
    ],
    previewItems: [
        { title: 'Pac-Man', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop' },
        { title: 'Flippers', image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=600&auto=format&fit=crop' },
        { title: 'Racing', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: 'snack',
    title: 'Le Snack',
    description: 'Pizzas, Burgers et Boissons rafraîchissantes.',
    icon: Pizza,
    image: IMAGES.SNACK,
    color: 'neon-green',
    screen: ScreenState.SNACK,
    price: 'Carte variée',
  }
];

export const ESCAPE_ROOMS: EscapeRoom[] = [
  { id: 'sherlock', name: 'Le Bureau de Sherlock', difficulty: 3, theme: 'Detective', duration: '60 min', nextSlot: '14:30' },
  { id: 'zombie', name: 'Laboratoire Zombie', difficulty: 4, theme: 'Horror', duration: '60 min', nextSlot: '15:00' },
  { id: 'temple', name: 'Le Temple Perdu', difficulty: 2, theme: 'Adventure', duration: '60 min', nextSlot: '14:15' },
];

export const SNACK_MENU: SnackItem[] = [
  { id: 1, name: 'Combo Strike (Pizza + Soda)', price: '12.00€', category: 'combo', image: '🍕' },
  { id: 2, name: 'Burger Classic', price: '9.50€', category: 'food', image: '🍔' },
  { id: 3, name: 'Nachos XXL', price: '7.00€', category: 'food', image: '🧀' },
  { id: 4, name: 'Coca-Cola', price: '3.50€', category: 'drink', image: '🥤' },
  { id: 5, name: 'Bière Blonde (50cl)', price: '6.00€', category: 'drink', image: '🍺' },
  { id: 6, name: 'Hot Dog NY', price: '6.50€', category: 'food', image: '🌭' },
  { id: 7, name: 'Fanta Orange', price: '3.50€', category: 'drink', image: '🥤' },
  { id: 8, name: 'Eau Minérale', price: '2.00€', category: 'drink', image: '💧' },
];