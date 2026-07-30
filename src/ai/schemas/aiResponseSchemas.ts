/**
 * NEXBUILD AI RESPONSE SCHEMAS & DATA SOURCES
 */

import type { DesignSpec } from './designSpecSchema';

export const DataSourceType = {
  MAHARASHTRA_PWD_REFERENCE: 'MAHARASHTRA_PWD_REFERENCE',
  CPWD_REFERENCE_RATE: 'CPWD_REFERENCE_RATE',
  LOCAL_MARKET_RATE: 'LOCAL_MARKET_RATE',
  SUPPLIER_QUOTE: 'SUPPLIER_QUOTE',
  USER_PROVIDED_RATE: 'USER_PROVIDED_RATE',
  DEMO_ASSUMPTION: 'DEMO_ASSUMPTION',
  CALCULATED_DATA: 'CALCULATED_DATA',
  AI_INTERPRETATION: 'AI_INTERPRETATION',
  BIS_STANDARD_REF: 'BIS_STANDARD_REF',
} as const;

export type DataSourceType = (typeof DataSourceType)[keyof typeof DataSourceType];

export const AiSystemMode = {
  LIVE_AI: 'LIVE_AI',
  DEMO_MODE: 'DEMO_MODE',
  KNOWLEDGE_BASE_PENDING: 'KNOWLEDGE_BASE_PENDING',
} as const;

export type AiSystemMode = (typeof AiSystemMode)[keyof typeof AiSystemMode];

/**
 * AI HOME DESIGNER SCHEMAS
 */
export interface UserDesignRequirements {
  projectName: string;
  state: string;
  district: string;
  city: string;
  plotSize: number;
  desiredBuiltUpArea: number;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  selectedSpaces: string[];
  architecturalStyle: string;
  customRequirements: string;
}

export interface HouseDesignConcept {
  id: string;
  designName: string;
  style: string;
  description: string;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  estimatedArea: number;
  keyFeatures: string[];
  designReasoning: string;
  designTradeoffs: string[];
  facade: {
    wallColor: string;
    accentColor: string;
    glassTint: string;
    roofStyle: string;
    glazingAreaPercent: number;
    balconyStyle: string;
  };
  materialsPalette: string[];
  roomBreakdown: Array<{ name: string; floor: string; areaSqFt: number }>;
  designSpec: DesignSpec;
}

export interface AiProjectAnalysisResponse {
  summary: string;
  insights: string[];
  majorCostDrivers: string[];
  potentialRisks: string[];
  optimisationOpportunities: string[];
  confidence: number;
  confidenceExplanation: string;
  assumptionsUsed: string[];
  dataSources: DataSourceType[];
  systemMode: AiSystemMode;
}

export interface AiMaterialItem {
  id: string;
  material: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  estimatedCost: number;
  dataSource: DataSourceType;
  lastUpdated: string;
  confidence: number;
}

export interface AiRecommendationItem {
  id: string;
  title: string;
  category: string;
  currentOption: string;
  alternativeOption: string;
  estimatedSaving: number;
  qualityImpact: string;
  durabilityImpact: string;
  timelineImpact: string;
  tradeOff: string;
  confidence: number;
  applied: boolean;
}

export interface BlueprintVisionResponse {
  analysisType: 'AI-ASSISTED BLUEPRINT ANALYSIS';
  roomsIdentified: string[];
  dimensionsEstimated: string;
  builtUpAreaEstimate: number;
  architecturalObservations: string[];
  confidence: number;
  disclaimer: string;
}

export interface ConstructionVisionResponse {
  analysisType: 'AI-ASSISTED CONSTRUCTION STAGE ESTIMATE';
  observedStage: string;
  expectedStage: string;
  visualIndicators: string[];
  confidence: number;
  qualityNotes: string;
  disclaimer: string;
}
