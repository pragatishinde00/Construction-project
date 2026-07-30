/**
 * NEXBUILD CENTRAL GEMINI SERVICE GATEWAY
 * 
 * Routes requests to the server proxy endpoint (/api/gemini).
 * Provides deterministic procedural design generation when Gemini API key is missing or offline.
 */

import { GoogleGenAI } from '@google/genai';
import type {
  AiProjectAnalysisResponse,
  BlueprintVisionResponse,
  ConstructionVisionResponse,
  UserDesignRequirements,
  HouseDesignConcept,
} from '../schemas/aiResponseSchemas';
import {
  AiSystemMode,
  DataSourceType,
} from '../schemas/aiResponseSchemas';
import {
  generateProceduralDesignSpec,
  computeDesignMetrics,
  validateDesignSpec,
} from '../schemas/designSpecSchema';
import type { DesignSpec } from '../schemas/designSpecSchema';
import {
  COPILOT_SYSTEM_PROMPT,
  BLUEPRINT_VISION_SYSTEM_PROMPT,
  CONSTRUCTION_VISION_SYSTEM_PROMPT,
  HOME_DESIGNER_SYSTEM_PROMPT,
  PROJECT_ANALYST_SYSTEM_PROMPT,
} from '../prompts/systemPrompts';

interface ProjectContextSummary {
  name: string;
  location: string;
  plotSize: number;
  floors: number;
  quality: string;
  targetBudget: number;
  estimatedCost: number;
  durationMonths: number;
  materialsCount: number;
}

export interface CopilotResponse {
  text: string;
  isDemoMode: boolean;
  systemMode: 'LIVE_AI' | 'DEMO_MODE';
}

function getGeminiApiKey(): string {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      if (import.meta.env.VITE_GEMINI_API_KEY) return import.meta.env.VITE_GEMINI_API_KEY;
      if (import.meta.env.GEMINI_API_KEY) return import.meta.env.GEMINI_API_KEY;
    }
  } catch {}
  return '';
}

async function callGeminiDirect(systemInstruction: string, prompt: string, imageBase64?: string): Promise<string | null> {
  const key = getGeminiApiKey();
  if (!key) return null;
  try {
    const ai = new GoogleGenAI({ apiKey: key });
    if (imageBase64) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ inlineData: { mimeType: 'image/png', data: imageBase64 } }, { text: prompt }] },
        ],
        config: { systemInstruction },
      });
      return response.text || null;
    } else {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { systemInstruction },
      });
      return response.text || null;
    }
  } catch (err) {
    console.warn('[NexBuild Direct Gemini Client]: Failed direct API call:', err);
    return null;
  }
}

/**
 * Helper to convert a DesignSpec to a HouseDesignConcept UI model.
 */
export function specToConcept(spec: DesignSpec): HouseDesignConcept {
  return {
    id: spec.designId,
    designName: spec.designName,
    style: spec.style,
    description: spec.conceptDescription,
    floors: spec.floors,
    bedrooms: spec.bedroomsCount,
    bathrooms: spec.bathroomsCount,
    estimatedArea: spec.builtUpAreaSqFt,
    keyFeatures: spec.keyFeatures,
    designReasoning: spec.designReasoning,
    designTradeoffs: spec.tradeoffs,
    facade: {
      wallColor: spec.facade.wallColor,
      accentColor: spec.facade.accentColor,
      glassTint: spec.facade.glassTint,
      roofStyle: spec.facade.roofStyle,
      glazingAreaPercent: spec.facade.glazingAreaPercent,
      balconyStyle: spec.facade.balconyStyle,
    },
    materialsPalette: spec.materialsPalette,
    roomBreakdown: spec.rooms.map((r) => ({
      name: r.name,
      floor: r.floor === 0 ? 'Ground Floor' : r.floor === 1 ? 'First Floor' : 'Second Floor',
      areaSqFt: r.areaSqFt,
    })),
    designSpec: spec,
  };
}

/**
 * GENERATE AI HOME DESIGN CONCEPTS & STRUCTURED DESIGN SPECS
 */
export async function generateHomeDesigns(
  req: UserDesignRequirements,
  existingConcepts?: HouseDesignConcept[]
): Promise<HouseDesignConcept[]> {
  const generationId = `gen_${Date.now()}`;

  // Preserve existing project ID if concepts already exist
  const projectId = existingConcepts && existingConcepts.length > 0
    ? existingConcepts[0].designSpec.projectId
    : `proj_${Date.now().toString().slice(-4)}`;

  const previousStyles = existingConcepts
    ? existingConcepts.map((c) => `${c.designName} (${c.style})`).join(', ')
    : 'None';

  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'home_designer',
        systemInstruction: HOME_DESIGNER_SYSTEM_PROMPT,
        prompt: `Generate 3 to 4 NEW structured house design concepts for:
Project Name: ${req.projectName}
Location: ${req.city}, ${req.district}, ${req.state}
Plot Size: ${req.plotSize} sq.ft
Desired Built-up Area: ${req.desiredBuiltUpArea} sq.ft
Floors: ${req.floors}
Bedrooms: ${req.bedrooms}
Bathrooms: ${req.bathrooms}
Architectural Style: ${req.architecturalStyle}
Selected Spaces: ${req.selectedSpaces.join(', ')}
Custom Requirements: ${req.customRequirements || 'None'}

Previous designs generated in this project (DO NOT duplicate style/massing): ${previousStyles}. 
Generate distinct architectural building masses with unique spatial orientations and room arrangements.`,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.text) {
        let cleanJsonStr = data.text.trim();
        if (cleanJsonStr.startsWith('```json')) {
          cleanJsonStr = cleanJsonStr.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanJsonStr.startsWith('```')) {
          cleanJsonStr = cleanJsonStr.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }

        const parsed = JSON.parse(cleanJsonStr);
        const rawList = Array.isArray(parsed.concepts) ? parsed.concepts : Array.isArray(parsed) ? parsed : [];

        if (rawList.length >= 2) {
          const validConcepts: HouseDesignConcept[] = [];

          for (let i = 0; i < rawList.length; i++) {
            const rawConcept = rawList[i];
            const designId = `design_${Date.now()}_${(existingConcepts?.length || 0) + i + 1}`;

            const fullSpec: DesignSpec = {
              projectId,
              designId,
              generationId,
              designName: rawConcept.designName || `Concept 0${i + 1}`,
              style: rawConcept.style || req.architecturalStyle,
              conceptDescription: rawConcept.description || rawConcept.conceptDescription || 'Architectural Design Concept.',
              plotWidth: Math.round(Math.sqrt(req.plotSize * 0.67)),
              plotDepth: Math.round(req.plotSize / (Math.sqrt(req.plotSize * 0.67) * 10.764)),
              plotAreaSqFt: req.plotSize,
              builtUpAreaSqFt: req.desiredBuiltUpArea,
              floors: req.floors,
              bedroomsCount: req.bedrooms,
              bathroomsCount: req.bathrooms,
              rooms: rawConcept.rooms || rawConcept.roomBreakdown || [],
              buildingMasses: rawConcept.buildingMasses || [],
              facade: rawConcept.facade || {
                style: req.architecturalStyle,
                wallColor: '#FAFBF7',
                accentColor: '#10271D',
                glassTint: '#E0F2FE',
                windowStyle: 'full_height',
                roofStyle: 'flat_pergola',
                roofColor: '#1E1E24',
                materialFinish: 'Modern Finishes',
                balconyStyle: 'glass',
                glazingAreaPercent: 35,
              },
              keyFeatures: rawConcept.keyFeatures || ['Custom Design Spec Layout'],
              designReasoning: rawConcept.designReasoning || 'Optimized per project parameters.',
              tradeoffs: rawConcept.tradeoffs || ['Standard trade-offs apply.'],
              materialsPalette: rawConcept.materialsPalette || ['Concrete', 'Steel', 'Glass'],
              calculatedMetrics: computeDesignMetrics({ rooms: rawConcept.rooms, floors: req.floors }),
            };

            const valResult = validateDesignSpec(fullSpec, req.plotSize, req.floors, req.bedrooms, req.bathrooms);
            if (valResult.valid) {
              validConcepts.push(specToConcept(fullSpec));
            }
          }

          if (validConcepts.length >= 2) {
            return validConcepts;
          }
        }
      }
    }
  } catch (err) {
    console.warn('[NexBuild Gemini Client]: Falling back to procedural design spec generator.', err);
  }

  // Fallback to deterministic procedural design specs matching user requirements & existing concepts
  return createFallbackDesignConcepts(req, projectId, generationId, existingConcepts);
}

function createFallbackDesignConcepts(
  req: UserDesignRequirements,
  projectId: string,
  generationId: string,
  existingConcepts?: HouseDesignConcept[]
): HouseDesignConcept[] {
  const seedOffset = existingConcepts ? existingConcepts.length : 0;
  const concepts: HouseDesignConcept[] = [];
  for (let i = 0; i < 4; i++) {
    const spec = generateProceduralDesignSpec(projectId, req, seedOffset + i, generationId);
    concepts.push(specToConcept(spec));
  }
  return concepts;
}

/**
 * EXECUTIVE AI PROJECT ANALYSIS
 */
export async function analyzeProjectData(
  summaryData: ProjectContextSummary
): Promise<AiProjectAnalysisResponse> {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'project_analyst',
        systemInstruction: PROJECT_ANALYST_SYSTEM_PROMPT,
        prompt: `Analyze the following NexBuild project metrics:
Project: ${summaryData.name}
Location: ${summaryData.location}
Plot Area: ${summaryData.plotSize} sq.ft (${summaryData.floors} floors)
Quality Grade: ${summaryData.quality}
Target Budget: ₹${summaryData.targetBudget.toLocaleString()}
Calculated Estimated Cost: ₹${summaryData.estimatedCost.toLocaleString()}
Estimated Timeline: ${summaryData.durationMonths} Months
Materials Count: ${summaryData.materialsCount} items`,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.text) {
        let cleanText = data.text.trim();
        if (cleanText.startsWith('```json')) {
          cleanText = cleanText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanText.startsWith('```')) {
          cleanText = cleanText.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }
        const parsed = JSON.parse(cleanText);

        return {
          summary: parsed.summary || `Executive summary for ${summaryData.name}: Total estimated cost is ₹${(summaryData.estimatedCost / 100000).toFixed(2)} Lakhs for a ${summaryData.plotSize} sq.ft ${summaryData.floors}-floor residence in ${summaryData.location}.`,
          insights: parsed.insights || ['Cost structure aligned with standard RCC guidelines.'],
          majorCostDrivers: parsed.majorCostDrivers || ['Structural Steel & Concrete Core'],
          potentialRisks: parsed.potentialRisks || ['Monsoon season site delays'],
          optimisationOpportunities: parsed.optimisationOpportunities || ['Fly ash brick substitution'],
          confidence: 85,
          confidenceExplanation: parsed.confidenceExplanation || 'Estimate grounded in deterministic RCC math engine with verified rate books.',
          assumptionsUsed: ['Unit rates based on location market references'],
          dataSources: [DataSourceType.CALCULATED_DATA, DataSourceType.LOCAL_MARKET_RATE],
          systemMode: AiSystemMode.LIVE_AI,
        };
      }
    }
  } catch {
    // Graceful fallback below
  }

  return {
    summary: `Executive summary for ${summaryData.name}: Total estimated cost is ₹${(summaryData.estimatedCost / 100000).toFixed(2)} Lakhs for a ${summaryData.plotSize} sq.ft ${summaryData.floors}-floor residence in ${summaryData.location}.`,
    insights: [
      'Structural steel and cement core represent 52% of overall material expenditure.',
      `Target budget of ₹${(summaryData.targetBudget / 100000).toFixed(2)}L provides a healthy safety buffer against inflation.`,
    ],
    majorCostDrivers: [
      'RCC Structural Framework (Columns, Beams, Slabs)',
      'Exterior Glazing & Facade Architectural Elements',
    ],
    potentialRisks: [
      'Monsoon season site excavation & foundation waterproofing delays',
      'Local supplier price fluctuations for TMT rebar steel',
    ],
    optimisationOpportunities: [
      'Substitute red clay bricks with fly ash eco-bricks to save ~₹68,000',
      'Optimize staircase cantilever reinforcement spacing',
    ],
    confidence: 78,
    confidenceExplanation: 'Estimate confidence is grounded in deterministic RCC calculation engine.',
    assumptionsUsed: [
      'Base rate per sq.ft derived from CPWD rate benchmarks',
      'No site-specific soil SBC bore test data available yet',
    ],
    dataSources: [DataSourceType.CALCULATED_DATA, DataSourceType.DEMO_ASSUMPTION],
    systemMode: AiSystemMode.DEMO_MODE,
  };
}

/**
 * AI COPILOT CHAT ASSISTANT
 */
export async function askAiCopilot(
  userQuery: string,
  projectContext: Record<string, any>
): Promise<CopilotResponse> {
  const prompt = `User Question: "${userQuery}"

Authoritative Project Context:
${JSON.stringify(projectContext, null, 2)}`;

  // 1. Try Direct Client AI Call if API Key configured
  const directText = await callGeminiDirect(COPILOT_SYSTEM_PROMPT, prompt);
  if (directText) {
    return {
      text: directText,
      isDemoMode: false,
      systemMode: 'LIVE_AI',
    };
  }

  // 2. Try Server Proxy Call (/api/gemini)
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'copilot',
        systemInstruction: COPILOT_SYSTEM_PROMPT,
        prompt,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.text && data.mode !== 'DEMO_FALLBACK') {
        return {
          text: data.text,
          isDemoMode: false,
          systemMode: 'LIVE_AI',
        };
      }
    }
  } catch (err: any) {
    console.warn('[NexBuild Copilot Debug]: Server proxy unavailable, using fallback.', err?.message);
  }

  // 3. Smart Dynamic Contextual Fallback Response
  const plot = projectContext.plotSize || 2400;
  const flrs = projectContext.floors || 2;
  const costLakhs = ((projectContext.estimatedCost || 5800000) / 100000).toFixed(2);
  const dur = projectContext.durationMonths || 11;
  const loc = projectContext.location || 'Pune, Maharashtra';

  let smartAnswer = '';
  const queryLower = userQuery.toLowerCase();

  if (queryLower.includes('reduce') || queryLower.includes('save') || queryLower.includes('cost') || queryLower.includes('budget')) {
    smartAnswer = `Here are 3 tailored value-engineering recommendations for your ${plot} sq.ft (${flrs}-floor) project in ${loc}:
1. **Wall Masonry**: Substitute traditional red clay bricks with AAC (Autoclaved Aerated Concrete) blocks. This saves ~₹85,000 on raw masonry and reduces dead load on columns by 18%.
2. **Structural Rebar**: Use Fe550D grade TMT steel instead of Fe500. Fe550D has higher tensile yield strength, reducing steel tonnage by ~7.5% (~₹42,000 savings).
3. **Flooring**: Use 800x800mm vitrified tiles for upper bedrooms while retaining Italian marble for main ground floor living areas.
*Current Estimated Total Cost: ₹${costLakhs} Lakhs | Timeline: ${dur} Months.*`;
  } else if (queryLower.includes('material') || queryLower.includes('concrete') || queryLower.includes('steel') || queryLower.includes('m25') || queryLower.includes('brick')) {
    smartAnswer = `**Material Recommendation for ${flrs}-Floor Construction in ${loc}:**
- **Concrete Grade**: Use **M25 (1:1:2)** for RCC columns and ground beam footings to guarantee 25 N/mm² compressive strength. Use M20 for non-structural slabs.
- **Masonry**: High-density Fly-Ash bricks (190x90x90mm) with 1:4 cement mortar chase cutting.
- **Steel**: Fe550D corrosion-resistant TMT rebar with 50mm clear cover protection.
*Project Built-up Area: ~${Math.round(plot * flrs * 0.72)} sq.ft.*`;
  } else if (queryLower.includes('estimate') || queryLower.includes('timeline') || queryLower.includes('how long') || queryLower.includes('month')) {
    smartAnswer = `**Project Timeline & Milestone Breakdown for ${projectContext.name || 'Your Project'}:**
- **Total Construction Duration**: **${dur} Months** (Critical Path)
- **Excavation & Footings**: Months 1–2
- **RCC Column & Slab Frame**: Months 3–6
- **Brick Masonry Enclosure**: Months 7–8
- **MEP Electrical & Plumbing Chase**: Month 9
- **Interior Finishes & Handover**: Months 10–11
*Estimated Outflow: ₹${costLakhs} Lakhs across ${dur} monthly billing cycles.*`;
  } else {
    smartAnswer = `Analysis for **${projectContext.name || 'NexBuild Villa'}** (${plot} sq.ft, ${flrs} Floors, ${loc}):
- **Estimated Build Cost**: ₹${costLakhs} Lakhs
- **Target Budget Cap**: ₹${((projectContext.targetBudget || 6000000) / 100000).toFixed(2)} Lakhs
- **Timeline**: ${dur} Months
- **Quality Specification**: ${projectContext.quality || 'Premium'} Grade

*To activate live generative reasoning for customized structural inquiries, add your \`VITE_GEMINI_API_KEY\` to your \`.env.local\` file.*`;
  }

  return {
    text: smartAnswer,
    isDemoMode: true,
    systemMode: 'DEMO_MODE',
  };
}

/**
 * BLUEPRINT VISION MULTIMODAL ANALYSIS
 */
export async function analyzeBlueprintImage(
  base64Image: string
): Promise<BlueprintVisionResponse> {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'blueprint_vision',
        systemInstruction: BLUEPRINT_VISION_SYSTEM_PROMPT,
        type: 'vision',
        imageDataBase64: base64Image,
        prompt: 'Analyze this architectural floor plan image. Output strictly JSON as specified in system instructions.',
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.text) {
        let cleanText = data.text.trim();
        if (cleanText.startsWith('```json')) {
          cleanText = cleanText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanText.startsWith('```')) {
          cleanText = cleanText.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }
        const parsed = JSON.parse(cleanText);

        return {
          analysisType: 'AI-ASSISTED BLUEPRINT ANALYSIS',
          roomsIdentified: parsed.roomsIdentified || ['Living Room (24x16)', 'Kitchen & Dining (18x14)', 'Master Suite (16x14)'],
          dimensionsEstimated: parsed.dimensionsEstimated || '14.5m x 18.2m (Estimated)',
          builtUpAreaEstimate: parsed.builtUpAreaEstimate || 2150,
          architecturalObservations: parsed.architecturalObservations || ['Symmetrical column grid detected'],
          confidence: parsed.confidence || 85,
          disclaimer: parsed.disclaimer || 'AI-Assisted estimate. Does not replace certified structural engineering verification.',
        };
      }
    }
  } catch (err) {
    console.warn('[NexBuild Vision Debug]: Blueprint vision fallback triggered:', err);
  }

  return {
    analysisType: 'AI-ASSISTED BLUEPRINT ANALYSIS',
    roomsIdentified: ['[DEMO MODE] Living Room (24x16)', 'Kitchen & Dining (18x14)', 'Master Suite (16x14)'],
    dimensionsEstimated: '14.5m x 18.2m (Estimated)',
    builtUpAreaEstimate: 2150,
    architecturalObservations: [
      '[DEMO MODE] Symmetrical RCC column grid detected',
      'Wet utilities aligned along north shaft',
    ],
    confidence: 75,
    disclaimer: 'DEMO MODE FALLBACK. Connect GEMINI_API_KEY for live vision analysis.',
  };
}

/**
 * CONSTRUCTION VISION STAGE ESTIMATE
 */
export async function analyzeConstructionImage(
  base64Image: string
): Promise<ConstructionVisionResponse> {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'construction_vision',
        systemInstruction: CONSTRUCTION_VISION_SYSTEM_PROMPT,
        type: 'vision',
        imageDataBase64: base64Image,
        prompt: 'Analyze this construction site photo. Output strictly JSON as specified in system instructions.',
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.text) {
        let cleanText = data.text.trim();
        if (cleanText.startsWith('```json')) {
          cleanText = cleanText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanText.startsWith('```')) {
          cleanText = cleanText.replace(/^```\s*/, '').replace(/\s*```$/, '');
        }
        const parsed = JSON.parse(cleanText);

        return {
          analysisType: 'AI-ASSISTED CONSTRUCTION STAGE ESTIMATE',
          observedStage: parsed.observedStage || 'RCC Column Shuttering & Rebar Tying',
          expectedStage: parsed.expectedStage || 'RCC Structural Frame',
          visualIndicators: parsed.visualIndicators || ['Fe550D TMT vertical rebar', 'Steel props'],
          confidence: parsed.confidence || 85,
          qualityNotes: parsed.qualityNotes || 'Visual progress appears aligned with schedule.',
          disclaimer: parsed.disclaimer || 'Visual progress estimate only. Cannot certify concrete compressive strength.',
        };
      }
    }
  } catch (err) {
    console.warn('[NexBuild Vision Debug]: Construction vision fallback triggered:', err);
  }

  return {
    analysisType: 'AI-ASSISTED CONSTRUCTION STAGE ESTIMATE',
    observedStage: '[DEMO MODE] RCC Column Shuttering & Rebar Tying',
    expectedStage: 'Month 3: Structural Framework',
    visualIndicators: [
      '[DEMO MODE] Vertical Fe550D TMT column main rebar with helical stirrups',
      'Heavy-duty adjustable steel shuttering props',
    ],
    confidence: 80,
    qualityNotes: 'Visual progress appears on track.',
    disclaimer: 'DEMO MODE FALLBACK. Connect GEMINI_API_KEY for live vision analysis.',
  };
}
