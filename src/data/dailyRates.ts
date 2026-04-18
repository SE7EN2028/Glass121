export interface DailyRate {
  id: string;
  glassType: string;
  thickness: number;
  rate: number;
  change: number;
  unit: string;
}

export const dailyRates: DailyRate[] = [
  { id: 'dr-01', glassType: 'Float Clear', thickness: 4, rate: 45, change: 0.5, unit: '₹/sqft' },
  { id: 'dr-02', glassType: 'Float Clear', thickness: 6, rate: 62, change: -0.3, unit: '₹/sqft' },
  { id: 'dr-03', glassType: 'Float Clear', thickness: 8, rate: 78, change: 1.2, unit: '₹/sqft' },
  { id: 'dr-04', glassType: 'Float Clear', thickness: 10, rate: 95, change: 0.0, unit: '₹/sqft' },
  { id: 'dr-05', glassType: 'Float Clear', thickness: 12, rate: 115, change: -0.8, unit: '₹/sqft' },
  { id: 'dr-06', glassType: 'Tempered', thickness: 6, rate: 85, change: 0.7, unit: '₹/sqft' },
  { id: 'dr-07', glassType: 'Tempered', thickness: 8, rate: 105, change: 1.5, unit: '₹/sqft' },
  { id: 'dr-08', glassType: 'Tempered', thickness: 10, rate: 130, change: 0.0, unit: '₹/sqft' },
  { id: 'dr-09', glassType: 'Tempered', thickness: 12, rate: 160, change: -0.5, unit: '₹/sqft' },
  { id: 'dr-10', glassType: 'Laminated', thickness: 6, rate: 110, change: 2.1, unit: '₹/sqft' },
  { id: 'dr-11', glassType: 'Laminated', thickness: 8, rate: 140, change: 0.8, unit: '₹/sqft' },
  { id: 'dr-12', glassType: 'Laminated', thickness: 10, rate: 175, change: -1.0, unit: '₹/sqft' },
  { id: 'dr-13', glassType: 'Tinted (Blue)', thickness: 5, rate: 58, change: 0.3, unit: '₹/sqft' },
  { id: 'dr-14', glassType: 'Tinted (Bronze)', thickness: 6, rate: 65, change: -0.2, unit: '₹/sqft' },
  { id: 'dr-15', glassType: 'Low-E', thickness: 6, rate: 145, change: 1.8, unit: '₹/sqft' },
  { id: 'dr-16', glassType: 'Low-E DGU', thickness: 8, rate: 210, change: 0.5, unit: '₹/sqft' },
  { id: 'dr-17', glassType: 'Frosted', thickness: 4, rate: 55, change: 0.0, unit: '₹/sqft' },
  { id: 'dr-18', glassType: 'Frosted', thickness: 6, rate: 72, change: -0.6, unit: '₹/sqft' },
];
