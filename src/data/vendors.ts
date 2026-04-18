export interface Vendor {
  id: string;
  name: string;
  location: string;
  rating: number;
  deliveryDays: number;
  minOrderQty: number;
  priceMultiplier: number;
  specialties: string[];
  certifications: string[];
}

export const vendors: Vendor[] = [
  {
    id: 'v-001',
    name: 'Pilkington Glass Works',
    location: 'Manchester, United Kingdom',
    rating: 4.7,
    deliveryDays: 5,
    minOrderQty: 50,
    priceMultiplier: 0.95,
    specialties: ['Float Glass', 'Tempered Glass', 'Large Format Panels'],
    certifications: ['ISO 9001:2015', 'EN 12150', 'CE Marked'],
  },
  {
    id: 'v-002',
    name: 'Guardian Glass Europe',
    location: 'Luxembourg City, Luxembourg',
    rating: 4.5,
    deliveryDays: 3,
    minOrderQty: 25,
    priceMultiplier: 1.05,
    specialties: ['Laminated Glass', 'Low-E Glass', 'DGU Units'],
    certifications: ['ISO 9001:2015', 'EN 14449', 'IGCC Certified'],
  },
  {
    id: 'v-003',
    name: 'AGC Glass North America',
    location: 'Alpharetta, Georgia, USA',
    rating: 4.3,
    deliveryDays: 7,
    minOrderQty: 100,
    priceMultiplier: 0.90,
    specialties: ['Tinted Glass', 'Frosted Glass', 'Specialty Coatings'],
    certifications: ['ISO 14001', 'LEED Compliant', 'ANSI Z97.1'],
  },
];
