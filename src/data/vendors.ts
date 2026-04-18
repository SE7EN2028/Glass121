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
  logo: string;
}

export const vendors: Vendor[] = [
  {
    id: 'v-001',
    name: 'Gujarat Glass Works',
    location: 'Vadodara, Gujarat',
    rating: 4.7,
    deliveryDays: 5,
    minOrderQty: 50,
    priceMultiplier: 0.95,
    specialties: ['Float Glass', 'Tempered Glass', 'Large Format Panels'],
    certifications: ['ISO 9001:2015', 'IS 2553', 'BIS Certified'],
    logo: '/vendors/ggw.png',
  },
  {
    id: 'v-002',
    name: 'Deccan Glassworth',
    location: 'Hyderabad, Telangana',
    rating: 4.5,
    deliveryDays: 3,
    minOrderQty: 25,
    priceMultiplier: 1.05,
    specialties: ['Laminated Glass', 'Low-E Glass', 'DGU Units'],
    certifications: ['ISO 9001:2015', 'EN 12150', 'IGCC Certified'],
    logo: '/vendors/dg.png',
  },
  {
    id: 'v-003',
    name: 'Rajasthan Float Glass Ltd.',
    location: 'Jaipur, Rajasthan',
    rating: 4.3,
    deliveryDays: 7,
    minOrderQty: 100,
    priceMultiplier: 0.90,
    specialties: ['Tinted Glass', 'Frosted Glass', 'Mirrors'],
    certifications: ['ISO 14001', 'IS 2553', 'Green Building Compliant'],
    logo: '/vendors/rfg.png',
  },
];
