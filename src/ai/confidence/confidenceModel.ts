/**
 * NEXBUILD AI ESTIMATE CONFIDENCE MODEL
 * 
 * Dynamically computes AI Estimate Confidence strictly based on measurable
 * project completeness, pricing data freshness, material BOQ coverage,
 * blueprint CAD availability, and CPWD/BIS knowledge base connection status.
 * 
 * TERMINOLOGY MANDATE:
 * Never use the term "accuracy" without prediction-vs-actual empirical building data.
 * Always use "AI ESTIMATE CONFIDENCE".
 */

export interface DetailedConfidenceInputs {
  hasName: boolean;
  hasLocation: boolean;
  hasPlotSize: boolean;
  hasFloors: boolean;
  hasBedroomsAndBathrooms: boolean;
  hasTargetBudget: boolean;
  
  pricingSource: 'DEMO_ASSUMPTION' | 'LOCAL_MARKET_LIVE' | 'VERIFIED_CONTRACTOR_QUOTES';
  isBOQCustomized: boolean;
  hasBlueprintUploaded: boolean;
  
  isCPWDConnected: boolean; // CPWD Civil 2023 & E&M 2025
  isBISConnected: boolean;  // BIS Code Compliance
}

export interface ConfidenceBreakdown {
  inputCompleteness: number;    // max 25
  pricingFreshness: number;     // max 20
  referenceCoverage: number;    // max 25 (CPWD/BIS)
  materialCoverage: number;     // max 15
  blueprintInformation: number; // max 15
}

export interface ConfidenceResult {
  score: number; // 0 to 100
  label: 'AI ESTIMATE CONFIDENCE';
  rating: 'HIGH' | 'MODERATE' | 'DEMO_LIMITED' | 'PRELIMINARY';
  breakdown: ConfidenceBreakdown;
  limitingReasons: string[];
  explanation: string;
}

/**
 * Main Dynamic Calculation Function.
 */
export function calculateProjectConfidence(inputs: DetailedConfidenceInputs): ConfidenceResult {
  // 1. Input Completeness (Max 25 pts)
  let inputCompleteness = 0;
  if (inputs.hasName) inputCompleteness += 3;
  if (inputs.hasLocation) inputCompleteness += 4;
  if (inputs.hasPlotSize) inputCompleteness += 5;
  if (inputs.hasFloors) inputCompleteness += 4;
  if (inputs.hasBedroomsAndBathrooms) inputCompleteness += 4;
  if (inputs.hasTargetBudget) inputCompleteness += 5;

  // 2. Pricing Freshness & Availability (Max 20 pts)
  let pricingFreshness = 8; // Default DEMO_ASSUMPTION
  if (inputs.pricingSource === 'LOCAL_MARKET_LIVE') {
    pricingFreshness = 16;
  } else if (inputs.pricingSource === 'VERIFIED_CONTRACTOR_QUOTES') {
    pricingFreshness = 20;
  }

  // 3. Reference Coverage - CPWD & BIS (Max 25 pts)
  let referenceCoverage = 0;
  if (inputs.isCPWDConnected) referenceCoverage += 13;
  if (inputs.isBISConnected) referenceCoverage += 12;

  // 4. Material Coverage (Max 15 pts)
  const materialCoverage = inputs.isBOQCustomized ? 15 : 5;

  // 5. Blueprint Information (Max 15 pts)
  const blueprintInformation = inputs.hasBlueprintUploaded ? 15 : 0;

  // Total Derived Score
  const rawScore = inputCompleteness + pricingFreshness + referenceCoverage + materialCoverage + blueprintInformation;
  const score = Math.min(98, Math.max(10, rawScore));

  // Determine Limiting Reasons
  const limitingReasons: string[] = [];
  if (!inputs.isCPWDConnected) {
    limitingReasons.push('CPWD Civil Vol 2 (2023) & E&M (2025) Rate Books not connected (-13%)');
  }
  if (!inputs.isBISConnected) {
    limitingReasons.push('BIS Standard Code compliance database pending integration (-12%)');
  }
  if (inputs.pricingSource === 'DEMO_ASSUMPTION') {
    limitingReasons.push('Unit rates rely on isolated demo assumptions rather than live local supplier feeds (-12%)');
  }
  if (!inputs.hasBlueprintUploaded) {
    limitingReasons.push('No 2D CAD floor plan or 3D BIM file uploaded for spatial verification (-15%)');
  }
  if (!inputs.hasTargetBudget) {
    limitingReasons.push('Target budget parameter not specified (-5%)');
  }

  // Rating Categorization
  let rating: 'HIGH' | 'MODERATE' | 'DEMO_LIMITED' | 'PRELIMINARY' = 'DEMO_LIMITED';
  if (score >= 85) {
    rating = 'HIGH';
  } else if (score >= 65) {
    rating = 'MODERATE';
  } else if (score >= 40) {
    rating = 'DEMO_LIMITED';
  } else {
    rating = 'PRELIMINARY';
  }

  const explanation = `Overall AI Estimate Confidence is derived dynamically at ${score}%. ${
    limitingReasons.length > 0 ? `Score is currently limited because: ${limitingReasons.slice(0, 2).join('; ')}.` : 'Full data verification active.'
  }`;

  return {
    score,
    label: 'AI ESTIMATE CONFIDENCE',
    rating,
    breakdown: {
      inputCompleteness,
      pricingFreshness,
      referenceCoverage,
      materialCoverage,
      blueprintInformation,
    },
    limitingReasons,
    explanation,
  };
}

/**
 * Scenario Test Runner for verification and diagnostic logging.
 */
export function runConfidenceModelScenarioTests(): Array<{ scenario: string; result: ConfidenceResult }> {
  const scenarios = [
    {
      scenario: '1. Basic Project Info Only',
      inputs: {
        hasName: true,
        hasLocation: false,
        hasPlotSize: true,
        hasFloors: false,
        hasBedroomsAndBathrooms: false,
        hasTargetBudget: false,
        pricingSource: 'DEMO_ASSUMPTION' as const,
        isBOQCustomized: false,
        hasBlueprintUploaded: false,
        isCPWDConnected: false,
        isBISConnected: false,
      },
    },
    {
      scenario: '2. Complete Project + Demo Assumptions',
      inputs: {
        hasName: true,
        hasLocation: true,
        hasPlotSize: true,
        hasFloors: true,
        hasBedroomsAndBathrooms: true,
        hasTargetBudget: true,
        pricingSource: 'DEMO_ASSUMPTION' as const,
        isBOQCustomized: true,
        hasBlueprintUploaded: false,
        isCPWDConnected: false,
        isBISConnected: false,
      },
    },
    {
      scenario: '3. Complete Project + Local Pricing + Blueprint Uploaded',
      inputs: {
        hasName: true,
        hasLocation: true,
        hasPlotSize: true,
        hasFloors: true,
        hasBedroomsAndBathrooms: true,
        hasTargetBudget: true,
        pricingSource: 'LOCAL_MARKET_LIVE' as const,
        isBOQCustomized: true,
        hasBlueprintUploaded: true,
        isCPWDConnected: false,
        isBISConnected: false,
      },
    },
    {
      scenario: '4. Complete Project + Local Pricing + Blueprint + CPWD/BIS Knowledge Base Connected',
      inputs: {
        hasName: true,
        hasLocation: true,
        hasPlotSize: true,
        hasFloors: true,
        hasBedroomsAndBathrooms: true,
        hasTargetBudget: true,
        pricingSource: 'VERIFIED_CONTRACTOR_QUOTES' as const,
        isBOQCustomized: true,
        hasBlueprintUploaded: true,
        isCPWDConnected: true,
        isBISConnected: true,
      },
    },
  ];

  return scenarios.map((s) => ({
    scenario: s.scenario,
    result: calculateProjectConfidence(s.inputs),
  }));
}
