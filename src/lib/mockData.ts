import { Business } from '../types';

export const MOCK_BUSINESSES: Business[] = [
  {
    id: '1',
    ownerId: 'owner1',
    name: "Golden Scissors Salon",
    description: "Premium hair styling and coloring services. We specialize in modern cuts and professional hair treatments for all hair types.",
    category: 'Hair Salon',
    location: {
      address: "123 Independence Ave, Windhoek",
      lat: -22.5597,
      lng: 17.0832,
    },
    rating: 4.8,
    reviewCount: 124,
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop",
    whatsappNumber: "264811234567",
    verified: true,
    promotions: [
      {
        id: 'p1',
        title: "First-time Client",
        description: "20% off your first visit",
        validUntil: Date.now() + 86400000 * 30,
      }
    ],
    createdAt: Date.now(),
  },
  {
    id: '2',
    ownerId: 'owner2',
    name: "Precision Fades Barber",
    description: "Traditional barbering with a modern twist. Expert fades, beard trims, and hot towel shaves for the modern gentleman.",
    category: 'Barbershop',
    location: {
      address: "45 Storch St, Windhoek",
      lat: -22.5701,
      lng: 17.0732,
    },
    rating: 4.9,
    reviewCount: 350,
    imageUrl: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1000&auto=format&fit=crop",
    whatsappNumber: "264819876543",
    verified: true,
    promotions: [],
    createdAt: Date.now(),
  },
  {
    id: '3',
    ownerId: 'owner3',
    name: "Rapid Response Plumbers",
    description: "24/7 emergency plumbing services. Leaks, clogs, and solar geyser installations handled by certified Namibian professionals.",
    category: 'Plumber',
    location: {
      address: "78 Sam Nujoma Dr, Windhoek",
      lat: -22.5622,
      lng: 17.0851,
    },
    rating: 4.6,
    reviewCount: 89,
    imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=1000&auto=format&fit=crop",
    whatsappNumber: "264811122334",
    verified: true,
    promotions: [
      {
        id: 'p2',
        title: "Solar Special",
        description: "N$500 off solar geyser installations",
        validUntil: Date.now() + 86400000 * 15,
      }
    ],
    createdAt: Date.now(),
  },
  {
    id: '4',
    ownerId: 'owner4',
    name: "Eco-Spark Electricians",
    description: "Professional electrical auditing, wiring, and repair. Specialized in solar energy solutions and smart home integration.",
    category: 'Electrician',
    location: {
      address: "12 Edison St, Windhoek",
      lat: -22.6105,
      lng: 17.0911,
    },
    rating: 4.7,
    reviewCount: 56,
    imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1000&auto=format&fit=crop",
    whatsappNumber: "264815556677",
    verified: true,
    promotions: [],
    createdAt: Date.now(),
  },
  {
    id: '5',
    ownerId: 'owner5',
    name: "Safari Wheels Car Rental",
    description: "Explore Namibia with our fleet of reliable 4x4s and economy vehicles. Flexible rental terms and 24/7 roadside assistance.",
    category: 'Car Rental',
    location: {
      address: "Windhoek International Airport",
      lat: -22.4842,
      lng: 17.4708,
    },
    rating: 4.5,
    reviewCount: 215,
    imageUrl: "https://images.unsplash.com/photo-1517406833235-930219669527?q=80&w=1000&auto=format&fit=crop",
    whatsappNumber: "264812223334",
    verified: true,
    promotions: [
      {
        id: 'p2',
        title: "Early Bird Safari",
        description: "15% off for rentals exceeding 10 days",
        validUntil: Date.now() + 86400000 * 60,
      }
    ],
    createdAt: Date.now(),
  }
];
