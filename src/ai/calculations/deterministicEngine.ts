/**
 * NEXBUILD DETERMINISTIC CALCULATION ENGINE
 * 
 * CRITICAL RULE: Construction cost math and quantity take-offs are calculated
 * strictly via deterministic algorithms in TypeScript, NEVER generated directly by LLM.
 * 
 * DEMO ASSUMPTIONS:
 * All unit rates and consumption coefficients below use explicitly labelled DEMO assumptions.
 * These isolated constants will be replaced by verified CPWD/BIS rate books when RAG is enabled.
 */

import { DataSourceType } from '../schemas/aiResponseSchemas';

export interface ProjectInputs {
  projectName: string;
  location: string;
  plotSize: number; // sq.ft
  floors: number;   // 1 (G), 2 (G+1), 3 (G+2)
  bedrooms: number;
  bathrooms: number;
  targetBudget: number; // ₹
  qualityGrade: 'Standard' | 'Premium' | 'Luxury';
}

export interface MaterialDetail {
  id: string;
  name: string;
  category: string;
  qty: number;
  unit: string;
  unitPrice: number; // ₹
  propType: string;
  dataSource: DataSourceType;
}

// ============================================================================
// ISOLATED DEMO ASSUMPTIONS (WILL BE REPLACED BY VERIFIED CPWD/BIS RAG DATA)
// ============================================================================
export const DEMO_ASSUMPTIONS = {
  SOURCE_NAME: 'DEMO ASSUMPTION (CPWD/BIS Pending Integration)',
  
  // Base cost per sq.ft by quality grade (₹)
  BASE_RATE_PER_SQFT: {
    Standard: 1950,
    Premium: 2450,
    Luxury: 3300,
  },
  
  // Multipliers for structural floors
  FLOOR_MULTIPLIER: {
    1: 1.0,
    2: 1.85, // Efficiency savings on shared foundation
    3: 2.70,
  },

  // Structural consumption factors per sq.ft of built-up area
  CEMENT_BAGS_PER_SQFT: 0.42,
  STEEL_KG_PER_SQFT: 3.8,
  BRICKS_UNITS_PER_SQFT: 8.5,
  SAND_CFT_PER_SQFT: 1.2,
  AGGREGATE_CFT_PER_SQFT: 1.1,
  TILES_SQFT_PER_SQFT: 0.85,
  PAINT_LITRES_PER_SQFT: 0.14,

  // Reference rates (₹)
  RATES: {
    CEMENT_BAG: 385,
    STEEL_KG: 68,
    BRICK_UNIT: 9.5,
    SAND_CFT: 58,
    AGGREGATE_CFT: 46,
    TILE_SQFT: 95,
    PAINT_LITRE: 320,
    ELECTRICAL_PER_SQFT: 140,
    PLUMBING_PER_SQFT: 110,
  },
};

/**
 * Calculates raw base project cost deterministically.
 */
export function calculateProjectCost(inputs: ProjectInputs): number {
  const baseRate = DEMO_ASSUMPTIONS.BASE_RATE_PER_SQFT[inputs.qualityGrade] || 2250;
  
  // Realistic Ground Coverage Ratio (0.55 per floor) for residential building massing
  const totalBuiltUpArea = Math.round(inputs.plotSize * 0.55 * inputs.floors);
  return Math.round(totalBuiltUpArea * baseRate);
}

/**
 * Calculates project cost deterministically directly from a structured DesignSpec.
 */
export function calculateCostFromDesignSpec(spec: {
  builtUpAreaSqFt: number;
  calculatedMetrics?: {
    totalBuiltUpAreaSqFt: number;
    totalWallAreaSqM: number;
    totalWindowAreaSqM: number;
  };
}, qualityGrade: 'Standard' | 'Premium' | 'Luxury' = 'Premium'): number {
  const baseRate = DEMO_ASSUMPTIONS.BASE_RATE_PER_SQFT[qualityGrade] || 2450;
  const area = spec.calculatedMetrics?.totalBuiltUpAreaSqFt || spec.builtUpAreaSqFt || 2400;
  return Math.round(area * baseRate);
}

/**
 * Calculates detailed material quantities (BOQ) deterministically.
 */
export function calculateMaterialQuantities(inputs: ProjectInputs): MaterialDetail[] {
  const area = inputs.plotSize;
  const gradeMult = inputs.qualityGrade === 'Luxury' ? 1.25 : inputs.qualityGrade === 'Premium' ? 1.0 : 0.85;

  return [
    {
      id: 'mat_cement',
      name: 'OPC 53 Grade Cement',
      category: 'Structural',
      qty: Math.round(area * DEMO_ASSUMPTIONS.CEMENT_BAGS_PER_SQFT * gradeMult),
      unit: 'bags',
      unitPrice: DEMO_ASSUMPTIONS.RATES.CEMENT_BAG,
      propType: 'cement',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
    {
      id: 'mat_steel',
      name: 'Fe550D TMT Rebar Steel',
      category: 'Structural',
      qty: Math.round(area * DEMO_ASSUMPTIONS.STEEL_KG_PER_SQFT * gradeMult),
      unit: 'kg',
      unitPrice: DEMO_ASSUMPTIONS.RATES.STEEL_KG,
      propType: 'rebar',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
    {
      id: 'mat_bricks',
      name: 'Class-A Fly Ash Bricks',
      category: 'Masonry',
      qty: Math.round(area * DEMO_ASSUMPTIONS.BRICKS_UNITS_PER_SQFT),
      unit: 'pcs',
      unitPrice: DEMO_ASSUMPTIONS.RATES.BRICK_UNIT,
      propType: 'brick',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
    {
      id: 'mat_sand',
      name: 'M-Sand (Zone II)',
      category: 'Masonry',
      qty: Math.round(area * DEMO_ASSUMPTIONS.SAND_CFT_PER_SQFT),
      unit: 'cft',
      unitPrice: DEMO_ASSUMPTIONS.RATES.SAND_CFT,
      propType: 'sand',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
    {
      id: 'mat_aggregate',
      name: '20mm Coarse Aggregate',
      category: 'Structural',
      qty: Math.round(area * DEMO_ASSUMPTIONS.AGGREGATE_CFT_PER_SQFT),
      unit: 'cft',
      unitPrice: DEMO_ASSUMPTIONS.RATES.AGGREGATE_CFT,
      propType: 'aggregate',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
    {
      id: 'mat_tiles',
      name: '800x1600 Double Charged Vitrified Tiles',
      category: 'Finishes',
      qty: Math.round(area * DEMO_ASSUMPTIONS.TILES_SQFT_PER_SQFT),
      unit: 'sq.ft',
      unitPrice: DEMO_ASSUMPTIONS.RATES.TILE_SQFT,
      propType: 'tile',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
    {
      id: 'mat_paint',
      name: 'Premium Exterior Acrylic Emulsion',
      category: 'Finishes',
      qty: Math.round(area * DEMO_ASSUMPTIONS.PAINT_LITRES_PER_SQFT),
      unit: 'litres',
      unitPrice: DEMO_ASSUMPTIONS.RATES.PAINT_LITRE,
      propType: 'paint',
      dataSource: DataSourceType.DEMO_ASSUMPTION,
    },
  ];
}

/**
 * Calculates labour estimate deterministically.
 */
export function calculateLabourEstimate(estimatedCost: number): {
  labourCost: number;
  crewDays: number;
  masons: number;
  helpers: number;
} {
  const labourCost = Math.round(estimatedCost * 0.23);
  return {
    labourCost,
    crewDays: Math.round(labourCost / 4500),
    masons: 6,
    helpers: 12,
  };
}

/**
 * Calculates construction timeline duration deterministically.
 */
export function calculateTimeline(plotSize: number, floors: number): number {
  const baseMonths = 7;
  const areaFactor = Math.ceil(plotSize / 1000);
  const floorFactor = (floors - 1) * 2;
  return Math.min(18, baseMonths + areaFactor + floorFactor);
}

/**
 * Calculates detailed cost breakdown categories deterministically.
 */
export function calculateBudgetBreakdown(estimatedCost: number) {
  return [
    { category: 'Structural Materials', percentage: 52, amount: Math.round(estimatedCost * 0.52) },
    { category: 'Labour & Crew', percentage: 23, amount: Math.round(estimatedCost * 0.23) },
    { category: 'Finishes & Joinery', percentage: 12, amount: Math.round(estimatedCost * 0.12) },
    { category: 'Electrical & MEP', percentage: 8, amount: Math.round(estimatedCost * 0.08) },
    { category: 'Permits & Misc', percentage: 5, amount: Math.round(estimatedCost * 0.05) },
  ];
}

/**
 * Deterministically calculates alternative scenario metrics.
 */
export function calculateScenario(params: {
  area: number;
  floors: number;
  quality: 'Standard' | 'Premium' | 'Luxury';
  flooringType: string;
  roofType: string;
}) {
  const baseRate = DEMO_ASSUMPTIONS.BASE_RATE_PER_SQFT[params.quality] || 2450;
  const flooringAddon = params.flooringType === 'Italian Marble' ? 250 : params.flooringType === 'Vitrified' ? 50 : 0;
  const roofAddon = params.roofType === 'Green Roof' ? 180 : 0;
  
  const netRate = baseRate + flooringAddon + roofAddon;
  const scenarioCost = Math.round(params.area * (params.floors > 1 ? 0.75 : 0.85) * params.floors * (netRate / 1000) * 820);
  const scenarioDuration = calculateTimeline(params.area, params.floors);

  return {
    scenarioCost,
    scenarioDuration,
  };
}
