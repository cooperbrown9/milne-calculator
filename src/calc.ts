// Pure calculator logic, ported 1:1 from the React Native app's
// redux/reducers/conversion-reducer.js. All formulas are preserved exactly;
// only the data lookup is made robust against floating-point brix keys.

import brixDataRaw from './data/brix-data.json';
import type { BrixMetrics, CostBreakdown, CostUnit, DilutionResult } from './data/types';

const brixData = brixDataRaw as BrixMetrics[];

// Constants from the original reducer.
const TO_KILOGRAMS_RATE = 0.453592; // brix-tab.js
const WATER_POUNDS_PER_GAL = 8.35; // conversion-reducer.js
const STARTING_CONCENTRATE = 100;

// ---------------------------------------------------------------------------
// Brix table lookup
// ---------------------------------------------------------------------------

// Brix values in the table run 1.0 -> 77.0 in 0.1 increments. Build a map keyed
// by the value rounded to one decimal so floating point never breaks a match.
const brixKey = (brix: number): string => (Math.round(brix * 10) / 10).toFixed(1);

const brixMap: Map<string, BrixMetrics> = new Map(
  brixData.map((row) => [brixKey(row.brix), row]),
);

/** Smallest selectable brix in the table (1.0). */
export const MIN_BRIX = brixData[0].brix;
/** Largest selectable brix in the table (77.0). */
export const MAX_BRIX = brixData[brixData.length - 1].brix;

/** Look up the metrics row for a given brix value, or undefined if out of range. */
export function metricsForBrix(brix: number): BrixMetrics | undefined {
  return brixMap.get(brixKey(brix));
}

// Empty metrics used before a brix is chosen.
export const EMPTY_METRICS: BrixMetrics = {
  brix: 0,
  lbsPerGal: 0,
  solidLbsPerGal: 0,
  kgPerGal: 0,
  solidLbsPerMetricTon: 0,
  totalGallonspermetricTon: 0,
  gravity: 0,
};

/** Combine whole and decimal selections (e.g. 11 and 5 -> 11.5). */
export function composeBrix(whole: number, decimalTenths: number): number {
  return parseFloat(`${whole}.${decimalTenths}`);
}

/** Convert an imperial (lb) figure to kilograms, matching brix-tab.js. */
export function toKilograms(lbsValue: number): number {
  return lbsValue * TO_KILOGRAMS_RATE;
}

// ---------------------------------------------------------------------------
// Cost conversions (conversion-reducer.js COST_BY_* cases)
// `metrics` is the metrics row for the STARTING brix.
// ---------------------------------------------------------------------------

export function computeCost(
  price: number,
  unit: CostUnit,
  metrics: BrixMetrics,
): CostBreakdown {
  const { lbsPerGal, solidLbsPerGal, kgPerGal, totalGallonspermetricTon } = metrics;

  switch (unit) {
    case 'perGal':
      return {
        price,
        perGal: price,
        perLB: price / lbsPerGal,
        perKG: price / kgPerGal,
        perMetricTon: price * totalGallonspermetricTon,
        perLBSolid: price / solidLbsPerGal,
      };

    case 'perLB':
      return {
        price,
        perLB: price,
        perKG: (price * lbsPerGal) / kgPerGal,
        perGal: price * lbsPerGal,
        perMetricTon: price * lbsPerGal * totalGallonspermetricTon,
        perLBSolid: (price * lbsPerGal) / solidLbsPerGal,
      };

    case 'perLBSolid':
      return {
        price,
        perLBSolid: price,
        perLB: (price * solidLbsPerGal) / lbsPerGal,
        perGal: price * solidLbsPerGal,
        perKG: (price * solidLbsPerGal) / kgPerGal,
        perMetricTon: price * solidLbsPerGal * totalGallonspermetricTon,
      };

    case 'perKG':
      return {
        price,
        perKG: price,
        perGal: price * kgPerGal,
        perLB: (price * kgPerGal) / lbsPerGal,
        perMetricTon: price * kgPerGal * totalGallonspermetricTon,
        perLBSolid: (price * kgPerGal) / solidLbsPerGal,
      };

    case 'perMetricTon':
      return {
        price,
        perMetricTon: price,
        perLB: price / totalGallonspermetricTon / lbsPerGal,
        perGal: price / totalGallonspermetricTon,
        perKG: price / totalGallonspermetricTon / kgPerGal,
        perLBSolid: price / totalGallonspermetricTon / solidLbsPerGal,
      };
  }
}

export const EMPTY_COST: CostBreakdown = {
  price: 0,
  perGal: 0,
  perLB: 0,
  perKG: 0,
  perMetricTon: 0,
  perLBSolid: 0,
};

// ---------------------------------------------------------------------------
// Dilution conversions (conversion-reducer.js DILUTE_* cases)
// ---------------------------------------------------------------------------

/**
 * DILUTE_WEIGHT_TO_VOLUME — result shown "By Volume".
 * fromBrix = starting brix, toBrix = target (lower) brix.
 * startingMetrics is the metrics row for the starting brix.
 */
export function diluteWeightToVolume(
  fromBrix: number,
  toBrix: number,
  startingMetrics: BrixMetrics,
): DilutionResult {
  const totalPoundsProduct = fromBrix / (toBrix / STARTING_CONCENTRATE);
  const totalPoundsWater = totalPoundsProduct - STARTING_CONCENTRATE;
  const galsOfWater = totalPoundsWater / WATER_POUNDS_PER_GAL;
  const galsOfProduct = STARTING_CONCENTRATE / startingMetrics.lbsPerGal;

  const totalGals = galsOfWater + galsOfProduct;
  const galsOfWaterPerc = galsOfWater / totalGals;
  const galsOfProdPerc = galsOfProduct / totalGals;

  return {
    waterPerc: galsOfWaterPerc * 100 || 0,
    productPerc: galsOfProdPerc * 100 || 0,
  };
}

/**
 * DILUTE_VOLUME_TO_WEIGHT — result shown "By Weight".
 * Uses the starting and diluted brix values directly.
 */
export function diluteVolumeToWeight(
  startingBrix: number,
  dilutedBrix: number,
): DilutionResult {
  const e25 = ((STARTING_CONCENTRATE * startingBrix) / 100) / (dilutedBrix / 100);
  const e23 = e25 - STARTING_CONCENTRATE;
  const concentrate = STARTING_CONCENTRATE / e25;
  const water = e23 / e25;

  return {
    productPerc: (concentrate * 100) || 0,
    waterPerc: (water * 100) || 0,
  };
}
