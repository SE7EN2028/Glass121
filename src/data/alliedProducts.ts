export interface AlliedProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  startingPrice: string;
}

export const alliedProducts: AlliedProduct[] = [
  {
    id: 'ap-01',
    name: 'Structural Silicone Sealant',
    category: 'Sealants',
    description: 'High-performance structural silicone for curtain wall and facade glazing. UV and weather resistant.',
    startingPrice: '$12/tube',
  },
  {
    id: 'ap-02',
    name: 'Spider Fitting Hardware',
    category: 'Hardware',
    description: 'Stainless steel 304 spider fittings for structural glass facades. 4-arm configuration with countersunk bolts.',
    startingPrice: '$38/set',
  },
  {
    id: 'ap-03',
    name: 'Aluminium Glazing Profile',
    category: 'Profiles',
    description: 'Thermally broken aluminium profiles for window and door framing. Powder-coated finish in 200+ colors.',
    startingPrice: '$8/rft',
  },
  {
    id: 'ap-04',
    name: 'Warm Edge Spacer Bar',
    category: 'Spacers',
    description: 'Flexible warm-edge spacer bars for DGU/IGU assembly. Reduces condensation and improves thermal performance.',
    startingPrice: '$2/meter',
  },
  {
    id: 'ap-05',
    name: 'Solar Control Window Film',
    category: 'Films',
    description: 'Retrofit solar control film for existing glass. Blocks 65% solar heat and 99% UV. Nano-ceramic technology.',
    startingPrice: '$4/sqft',
  },
  {
    id: 'ap-06',
    name: 'Glass Clamp & Patch Fitting',
    category: 'Hardware',
    description: 'Stainless steel patch fittings for frameless glass doors. Top and bottom patch with floor spring compatible.',
    startingPrice: '$75/set',
  },
];
