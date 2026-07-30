/**
 * NEXBUILD HIERARCHICAL LOCATION & GEOGRAPHIC PRICE RESOLUTION ENGINE
 * 
 * Geographic Scope: Maharashtra State (Primary)
 * Granularity: State -> Region -> District -> City
 * 
 * Fallback Resolution Logic:
 * 1. City-specific data
 * 2. District-specific data
 * 3. Regional reference data
 * 4. Maharashtra State PWD reference data
 * 5. Explicitly labelled DEMO_ASSUMPTION
 */

import { DataSourceType } from '../schemas/aiResponseSchemas';

export interface LocationModel {
  state: string;   // e.g. "Maharashtra"
  region: string;  // e.g. "Western Maharashtra", "Konkan", "Vidarbha", "Marathwada", "North Maharashtra"
  district: string;// e.g. "Pune", "Amravati", "Nagpur", "Thane", "Nashik"
  city: string;    // e.g. "Pune", "Amravati", "Nagpur", "Thane", "Nashik"
}

export interface PriceRecord {
  id: string;
  material: string;
  category: string;
  state: string;
  region: string;
  district: string;
  city: string;
  unit: string;
  price: number;
  currency: 'INR';
  sourceType: DataSourceType;
  sourceName: string;
  sourceUrl?: string;
  lastUpdated: string;
  minPrice: number | null;
  averagePrice: number | null;
  maxPrice: number | null;
  confidence: number;
}

export interface PriceResolutionResult {
  record: PriceRecord;
  resolutionTier: 'CITY_EXACT' | 'DISTRICT_FALLBACK' | 'REGIONAL_FALLBACK' | 'STATE_PWD_FALLBACK' | 'DEMO_ASSUMPTION';
  fallbackMessage: string | null;
  confidenceDeduction: number;
}

/**
 * MAHARASHTRA GEOGRAPHIC DISTRICT & REGION DIRECTORY
 */
export interface DistrictDirectory {
  region: string;
  cities: string[];
}

export const MAHARASHTRA_DISTRICTS: Record<string, DistrictDirectory> = {
  Pune: {
    region: 'Western Maharashtra',
    cities: ['Pune', 'Pimpri-Chinchwad', 'Baramati', 'Lonavala', 'Shirur'],
  },
  'Mumbai Suburban': {
    region: 'Konkan (MMR)',
    cities: ['Andheri', 'Bandra', 'Borivali', 'Kurla', 'Malad'],
  },
  Thane: {
    region: 'Konkan (MMR)',
    cities: ['Thane', 'Kalyan-Dombivli', 'Navi Mumbai', 'Mira-Bhayandar'],
  },
  Nashik: {
    region: 'North Maharashtra',
    cities: ['Nashik', 'Malegaon', 'Sinnar', 'Igatpuri'],
  },
  Nagpur: {
    region: 'Vidarbha',
    cities: ['Nagpur', 'Kamptee', 'Umred', 'Hingna'],
  },
  Amravati: {
    region: 'Vidarbha',
    cities: ['Amravati', 'Achalpur', 'Anjangaon', 'Warud'],
  },
  'Chhatrapati Sambhajinagar': {
    region: 'Marathwada',
    cities: ['Chhatrapati Sambhajinagar', 'Paithan', 'Gangapur', 'Vaijapur'],
  },
  Kolhapur: {
    region: 'Western Maharashtra',
    cities: ['Kolhapur', 'Ichalkaranji', 'Kagal', 'Jaysingpur'],
  },
  Solapur: {
    region: 'Western Maharashtra',
    cities: ['Solapur', 'Pandharpur', 'Barshi', 'Akalkot'],
  },
  Nanded: {
    region: 'Marathwada',
    cities: ['Nanded', 'Kinwat', 'Degloor', 'Mukhed'],
  },
};

export const DEFAULT_LOCATION: LocationModel = {
  state: 'Maharashtra',
  region: 'Western Maharashtra',
  district: 'Pune',
  city: 'Pune',
};

/**
 * REFERENCE PRICE DATABASE (MAHARASHTRA PWD & DEMO MARKET DATA)
 */
export const SAMPLE_PRICE_RECORDS: PriceRecord[] = [
  // Pune City Exact Rate
  {
    id: 'pr_cement_pune',
    material: 'OPC 53 Grade Cement',
    category: 'Structural',
    state: 'Maharashtra',
    region: 'Western Maharashtra',
    district: 'Pune',
    city: 'Pune',
    unit: 'bags',
    price: 385,
    currency: 'INR',
    sourceType: DataSourceType.LOCAL_MARKET_RATE,
    sourceName: 'Pune Market Feed & Local Suppliers',
    lastUpdated: '2026-07-25',
    minPrice: 370,
    averagePrice: 385,
    maxPrice: 405,
    confidence: 90,
  },
  // Maharashtra State PWD Reference Rate for Steel
  {
    id: 'pr_steel_mh_pwd',
    material: 'Fe550D TMT Rebar Steel',
    category: 'Structural',
    state: 'Maharashtra',
    region: 'Statewide Reference',
    district: 'All',
    city: 'All',
    unit: 'kg',
    price: 68,
    currency: 'INR',
    sourceType: DataSourceType.MAHARASHTRA_PWD_REFERENCE,
    sourceName: 'Maharashtra PWD Schedule of Rates 2024-25',
    lastUpdated: '2025-04-01',
    minPrice: 65,
    averagePrice: 68,
    maxPrice: 72,
    confidence: 85,
  },
  // Maharashtra State PWD Reference Rate for Fly Ash Bricks
  {
    id: 'pr_brick_mh_pwd',
    material: 'Class-A Fly Ash Bricks',
    category: 'Masonry',
    state: 'Maharashtra',
    region: 'Statewide Reference',
    district: 'All',
    city: 'All',
    unit: 'pcs',
    price: 9.5,
    currency: 'INR',
    sourceType: DataSourceType.MAHARASHTRA_PWD_REFERENCE,
    sourceName: 'Maharashtra PWD Schedule of Rates 2024-25',
    lastUpdated: '2025-04-01',
    minPrice: 8.5,
    averagePrice: 9.5,
    maxPrice: 11.0,
    confidence: 85,
  },
];

/**
 * 5-TIER HIERARCHICAL PRICE RESOLUTION ENGINE
 */
export function resolveLocationPrice(
  materialName: string,
  location: LocationModel
): PriceResolutionResult {
  // 1. Try City-specific lookup
  const cityMatch = SAMPLE_PRICE_RECORDS.find(
    (p) =>
      p.material.toLowerCase().includes(materialName.toLowerCase()) &&
      p.state === location.state &&
      p.district === location.district &&
      p.city === location.city
  );
  if (cityMatch) {
    return {
      record: cityMatch,
      resolutionTier: 'CITY_EXACT',
      fallbackMessage: null,
      confidenceDeduction: 0,
    };
  }

  // 2. Try District-specific lookup
  const districtMatch = SAMPLE_PRICE_RECORDS.find(
    (p) =>
      p.material.toLowerCase().includes(materialName.toLowerCase()) &&
      p.state === location.state &&
      p.district === location.district
  );
  if (districtMatch) {
    return {
      record: districtMatch,
      resolutionTier: 'DISTRICT_FALLBACK',
      fallbackMessage: `Local ${location.city} market data unavailable — estimate uses ${location.district} district data.`,
      confidenceDeduction: 5,
    };
  }

  // 3. Try Regional lookup
  const regionMatch = SAMPLE_PRICE_RECORDS.find(
    (p) =>
      p.material.toLowerCase().includes(materialName.toLowerCase()) &&
      p.state === location.state &&
      p.region === location.region
  );
  if (regionMatch) {
    return {
      record: regionMatch,
      resolutionTier: 'REGIONAL_FALLBACK',
      fallbackMessage: `Local ${location.city} market data unavailable — estimate uses ${location.region} regional reference data.`,
      confidenceDeduction: 8,
    };
  }

  // 4. Try Maharashtra State PWD Reference lookup
  const statePwdMatch = SAMPLE_PRICE_RECORDS.find(
    (p) =>
      p.material.toLowerCase().includes(materialName.toLowerCase()) &&
      (p.sourceType === DataSourceType.MAHARASHTRA_PWD_REFERENCE || p.state === location.state)
  );
  if (statePwdMatch) {
    return {
      record: statePwdMatch,
      resolutionTier: 'STATE_PWD_FALLBACK',
      fallbackMessage: `Local ${location.city} (${location.district}) market data unavailable — estimate uses Maharashtra PWD Schedule of Rates reference.`,
      confidenceDeduction: 12,
    };
  }

  // 5. Default DEMO_ASSUMPTION Fallback
  const demoFallbackRecord: PriceRecord = {
    id: `demo_${Date.now()}`,
    material: materialName,
    category: 'General',
    state: location.state,
    region: location.region,
    district: location.district,
    city: location.city,
    unit: 'unit',
    price: 500,
    currency: 'INR',
    sourceType: DataSourceType.DEMO_ASSUMPTION,
    sourceName: 'NexBuild Demo Baseline Assumption',
    lastUpdated: new Date().toISOString().split('T')[0],
    minPrice: 450,
    averagePrice: 500,
    maxPrice: 550,
    confidence: 60,
  };

  return {
    record: demoFallbackRecord,
    resolutionTier: 'DEMO_ASSUMPTION',
    fallbackMessage: `Local ${location.city} market data unavailable — estimate uses baseline DEMO_ASSUMPTION rates.`,
    confidenceDeduction: 18,
  };
}
