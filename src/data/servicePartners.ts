export interface ServicePartner {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  experience: string;
  services: string[];
}

export const servicePartners: ServicePartner[] = [
  {
    id: 'sp-01',
    name: 'GlazeTech Installations',
    specialty: 'Installer',
    location: 'London, United Kingdom',
    rating: 4.8,
    experience: '15+ years',
    services: ['Curtain Wall Installation', 'Structural Glazing', 'Shopfront Glazing', 'Skylight Installation'],
  },
  {
    id: 'sp-02',
    name: 'PrecisionCut Fabricators',
    specialty: 'Fabricator',
    location: 'Berlin, Germany',
    rating: 4.6,
    experience: '10+ years',
    services: ['CNC Cutting', 'Edge Polishing', 'Hole Drilling', 'Custom Shapes', 'Sandblasting'],
  },
  {
    id: 'sp-03',
    name: 'ArchGlass Consultants',
    specialty: 'Consultant',
    location: 'New York, USA',
    rating: 4.9,
    experience: '20+ years',
    services: ['Facade Engineering', 'Glass Selection Advisory', 'Energy Modeling', 'Code Compliance'],
  },
  {
    id: 'sp-04',
    name: 'SafeGlaze Testing Lab',
    specialty: 'Testing & Certification',
    location: 'Dubai, UAE',
    rating: 4.7,
    experience: '12+ years',
    services: ['Impact Testing', 'Thermal Stress Analysis', 'EN 12150 Certification', 'Quality Audits'],
  },
];
