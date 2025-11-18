import { TattooCategory } from "@/types";

export const TATTOO_CATEGORIES: { value: TattooCategory; label: string }[] = [
  { value: 'traditional', label: 'Traditional' },
  { value: 'realism', label: 'Realismo' },
  { value: 'tribal', label: 'Tribal' },
  { value: 'japanese', label: 'Japonés' },
  { value: 'minimalist', label: 'Minimalista' },
  { value: 'watercolor', label: 'Acuarela' },
  { value: 'geometric', label: 'Geométrico' },
  { value: 'blackwork', label: 'Blackwork' },
];

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00',
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];

export const NAVIGATION_ITEMS = [
  { id: 'gallery', label: 'Galería', icon: 'Image' },
  { id: 'reviews', label: 'Reseñas', icon: 'Star' },
  { id: 'booking', label: 'Agendar', icon: 'Calendar' },
];
