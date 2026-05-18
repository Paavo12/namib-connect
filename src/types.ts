export interface Business {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  category: BusinessCategory;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  rating: number;
  reviewCount: number;
  imageUrl: string;
  whatsappNumber: string;
  verified: boolean;
  promotions: Promotion[];
  createdAt: number;
}

export type BusinessCategory = 
  | 'Hair Salon' 
  | 'Barbershop' 
  | 'Electrician' 
  | 'Plumber' 
  | 'Car Rental' 
  | 'Cleaning' 
  | 'Catering'
  | 'Other';

export interface Service {
  id: string;
  businessId: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
}

export interface Appointment {
  id: string;
  businessId: string;
  clientId: string;
  serviceId: string;
  startTime: number;
  endTime: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: number;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  discountPercentage?: number;
  validUntil: number;
}

export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  role: 'client' | 'provider' | 'admin';
  isPaid: boolean;
  subscriptionExpires?: number;
  phone?: string;
  nationalId?: string;
  physicalAddress?: string;
  isKycVerified?: boolean;
  createdAt: number;
}
