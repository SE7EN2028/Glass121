export interface ServicePartner {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  experience: string;
  services: string[];
  image: string;
}

export const servicePartners: ServicePartner[] = [
  {
    id: 'sp-01',
    name: 'GlazeTech Installations',
    specialty: 'Installer',
    location: 'Mumbai, Maharashtra',
    rating: 4.8,
    experience: '15+ years',
    services: ['Curtain Wall Installation', 'Structural Glazing', 'Shopfront Glazing', 'Skylight Installation'],
    image: '/images/partners/glazetech.jpg',
  },
  {
    id: 'sp-02',
    name: 'PrecisionCut Fabricators',
    specialty: 'Fabricator',
    location: 'Bengaluru, Karnataka',
    rating: 4.6,
    experience: '10+ years',
    services: ['CNC Cutting', 'Edge Polishing', 'Hole Drilling', 'Custom Shapes', 'Sandblasting'],
    image: '/images/partners/precisioncut.jpg',
  },
  {
    id: 'sp-03',
    name: 'ArchGlass Consultants',
    specialty: 'Consultant',
    location: 'Delhi NCR',
    rating: 4.9,
    experience: '20+ years',
    services: ['Facade Engineering', 'Glass Selection Advisory', 'Energy Modeling', 'Code Compliance'],
    image: '/images/partners/archglass.jpg',
  },
  {
    id: 'sp-04',
    name: 'SafeGlaze Testing Lab',
    specialty: 'Testing & Certification',
    location: 'Chennai, Tamil Nadu',
    rating: 4.7,
    experience: '12+ years',
    services: ['Impact Testing', 'Thermal Stress Analysis', 'IS 2553 Certification', 'Quality Audits'],
    image: '/images/partners/safeglaze.jpg',
  },
];
