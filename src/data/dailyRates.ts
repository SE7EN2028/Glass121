export interface DailyRate {
  id: string;
  glassType: string;
  thickness: number;
  rate: number;
  change: number;
  unit: string;
}

export const dailyRates: DailyRate[] = [
  { id: 'dr-01', glassType: 'Float Clear', thickness: 4, rate: 4.50, change: 0.5, unit: 'USD/sqft' },
  { id: 'dr-02', glassType: 'Float Clear', thickness: 6, rate: 6.20, change: -0.3, unit: 'USD/sqft' },
  { id: 'dr-03', glassType: 'Float Clear', thickness: 8, rate: 7.80, change: 1.2, unit: 'USD/sqft' },
  { id: 'dr-04', glassType: 'Float Clear', thickness: 10, rate: 9.50, change: 0.0, unit: 'USD/sqft' },
  { id: 'dr-05', glassType: 'Float Clear', thickness: 12, rate: 11.50, change: -0.8, unit: 'USD/sqft' },
  { id: 'dr-06', glassType: 'Tempered', thickness: 6, rate: 8.50, change: 0.7, unit: 'USD/sqft' },
  { id: 'dr-07', glassType: 'Tempered', thickness: 8, rate: 10.50, change: 1.5, unit: 'USD/sqft' },
  { id: 'dr-08', glassType: 'Tempered', thickness: 10, rate: 13.00, change: 0.0, unit: 'USD/sqft' },
  { id: 'dr-09', glassType: 'Tempered', thickness: 12, rate: 16.00, change: -0.5, unit: 'USD/sqft' },
  { id: 'dr-10', glassType: 'Laminated', thickness: 6, rate: 11.00, change: 2.1, unit: 'USD/sqft' },
  { id: 'dr-11', glassType: 'Laminated', thickness: 8, rate: 14.00, change: 0.8, unit: 'USD/sqft' },
  { id: 'dr-12', glassType: 'Laminated', thickness: 10, rate: 17.50, change: -1.0, unit: 'USD/sqft' },
  { id: 'dr-13', glassType: 'Tinted (Blue)', thickness: 5, rate: 5.80, change: 0.3, unit: 'USD/sqft' },
  { id: 'dr-14', glassType: 'Tinted (Bronze)', thickness: 6, rate: 6.50, change: -0.2, unit: 'USD/sqft' },
  { id: 'dr-15', glassType: 'Low-E', thickness: 6, rate: 14.50, change: 1.8, unit: 'USD/sqft' },
  { id: 'dr-16', glassType: 'Low-E DGU', thickness: 8, rate: 21.00, change: 0.5, unit: 'USD/sqft' },
  { id: 'dr-17', glassType: 'Frosted', thickness: 4, rate: 5.50, change: 0.0, unit: 'USD/sqft' },
  { id: 'dr-18', glassType: 'Frosted', thickness: 6, rate: 7.20, change: -0.6, unit: 'USD/sqft' },
];
