// Global Types
export interface Tattoo {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  artist: string;
  category: TattooCategory;
  createdAt: Date;
}

export type TattooCategory = 
  | 'traditional' 
  | 'realism' 
  | 'tribal' 
  | 'japanese' 
  | 'minimalist' 
  | 'watercolor' 
  | 'geometric'
  | 'blackwork';

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  tattooId?: string;
  createdAt: Date;
  imageUrl?: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  tattooType: string;
  description: string;
  status: AppointmentStatus;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface TimeSlot {
  time: string;
  available: boolean;
}
