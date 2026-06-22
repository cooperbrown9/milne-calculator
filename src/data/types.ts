// Shared data types for the Milne Brix calculator.

export interface BrixMetrics {
  brix: number;
  lbsPerGal: number;
  solidLbsPerGal: number;
  kgPerGal: number;
  solidLbsPerMetricTon: number;
  totalGallonspermetricTon: number;
  gravity: number;
}

export interface Juice {
  name: string;
  brix: number;
  image_path: string;
}

export interface CostBreakdown {
  price: number;
  perGal: number;
  perLB: number;
  perKG: number;
  perMetricTon: number;
  perLBSolid: number;
}

export interface DilutionResult {
  waterPerc: number;
  productPerc: number;
}

// The unit a price is entered in, before being converted to every other unit.
export type CostUnit = 'perGal' | 'perLB' | 'perMetricTon' | 'perKG' | 'perLBSolid';
