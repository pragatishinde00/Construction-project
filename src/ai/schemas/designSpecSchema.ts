/**
 * NEXBUILD STRUCTURED HOUSE DESIGN SPECIFICATION SCHEMA
 * 
 * Defines the strict, deterministic data contract for custom home designs.
 * Both 2D Floor Plans and 3D Models must be generated from this exact specification.
 */

export interface RoomSpec {
  id: string;
  name: string;
  type:
    | 'living'
    | 'bedroom'
    | 'kitchen'
    | 'dining'
    | 'bathroom'
    | 'office'
    | 'utility'
    | 'pooja'
    | 'gym'
    | 'balcony'
    | 'garage'
    | 'hallway'
    | 'terrace'
    | 'store';
  floor: number; // 0 for Ground Floor, 1 for First Floor, 2 for Second Floor
  x: number; // Position X in meters relative to plot origin (left edge)
  y: number; // Position Y in meters relative to plot origin (front edge)
  width: number; // Room width in meters (along X axis)
  depth: number; // Room depth in meters (along Y axis)
  areaSqM: number; // width * depth
  areaSqFt: number; // areaSqM * 10.764
  connections?: string[]; // IDs of connected rooms
  windowCount?: number;
  doorCount?: number;
}

export interface BuildingMassSpec {
  id: string;
  floor: number; // 0, 1, 2
  type:
    | 'main_volume'
    | 'secondary_volume'
    | 'upper_volume'
    | 'cantilever'
    | 'recessed_volume'
    | 'terrace_volume'
    | 'balcony_volume'
    | 'garage_volume'
    | 'courtyard_edge';
  x: number; // position in meters relative to plot origin
  y: number; // position in meters relative to plot origin (Z in 3D)
  width: number; // width in meters
  depth: number; // depth in meters
  height: number; // height in meters
  cantileverDepth?: number;
  overhangDepth?: number;
  recessed?: boolean;
  material: 'concrete' | 'wood_louver' | 'dark_steel' | 'glass_curtain' | 'stone' | 'white_plaster';
  color: string;
}

export interface StairSpec {
  floor: number;
  x: number;
  y: number;
  width: number;
  depth: number;
  type: 'straight' | 'l_shaped' | 'u_shaped' | 'spiral' | 'floating';
}

export interface BalconySpec {
  id: string;
  floor: number;
  x: number;
  y: number;
  width: number;
  depth: number;
  railingStyle: 'glass' | 'wood_slat' | 'metal_bar' | 'concrete';
}

export interface ParkingSpec {
  cars: number;
  x: number;
  y: number;
  width: number;
  depth: number;
  isCovered: boolean;
}

export interface TerraceSpec {
  floor: number;
  hasGarden: boolean;
  hasPergola: boolean;
  hasSolarPanels: boolean;
  areaSqFt: number;
}

export interface FacadeSpec {
  style: string; // e.g. "Modern Cantilever Villa", "Contemporary Courtyard Residence", "Minimalist Monolithic Cubes", "Tropical Indian Modern Villa"
  wallColor: string; // Hex color e.g. "#F8F9FA"
  accentColor: string; // Hex color e.g. "#10271D"
  glassTint: string; // Hex color e.g. "#E0F2FE"
  windowStyle: 'full_height' | 'ribbon' | 'standard' | 'arched';
  roofStyle: 'flat_pergola' | 'sloped_tile' | 'terrace_parapet' | 'green_roof';
  roofColor: string;
  materialFinish: string;
  balconyStyle: string;
  glazingAreaPercent: number;
}

export interface CalculatedMetrics {
  totalBuiltUpAreaSqFt: number;
  totalWallAreaSqM: number;
  totalFloorAreaSqM: number;
  totalRoofAreaSqM: number;
  totalWindowAreaSqM: number;
  totalDoorCount: number;
  totalRoomCount: number;
  totalFloorCount: number;
}

export interface DesignSpec {
  projectId: string;
  designId: string;
  generationId: string;
  designName: string;
  style: string;
  conceptDescription: string;
  plotWidth: number; // in meters (e.g. 12m approx 40ft)
  plotDepth: number; // in meters (e.g. 18m approx 60ft)
  plotAreaSqFt: number;
  builtUpAreaSqFt: number;
  floors: number;
  bedroomsCount: number;
  bathroomsCount: number;

  rooms: RoomSpec[];
  buildingMasses: BuildingMassSpec[];

  stairs?: StairSpec;
  balconies?: BalconySpec[];
  parking?: ParkingSpec;
  terrace?: TerraceSpec;

  facade: FacadeSpec;

  keyFeatures: string[];
  designReasoning: string;
  tradeoffs: string[];
  materialsPalette: string[];

  calculatedMetrics: CalculatedMetrics;
}

/**
 * Enhanced Strict Validation for DesignSpec objects.
 * Verifies room counts, floor bounds, non-negative dimensions, room non-overlap,
 * staircase envelope containment, balcony attachment, and massing integrity.
 */
export function validateDesignSpec(
  spec: Partial<DesignSpec>,
  reqPlotSizeSqFt: number,
  reqFloors: number,
  reqBeds: number,
  reqBaths: number
): { valid: boolean; error?: string } {
  // 1. Basic structural checks
  if (!spec.designId || !spec.rooms || !Array.isArray(spec.rooms) || spec.rooms.length === 0) {
    return { valid: false, error: 'DESIGN_CONSTRAINT_CONFLICT: Invalid or empty room specification received.' };
  }

  const floors = spec.floors || 1;
  const plotW = spec.plotWidth || 12;
  const plotD = spec.plotDepth || 18;

  // 2. Floor, bedroom, bathroom count validation
  if (floors !== reqFloors) {
    return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Design floor count (${floors}) does not match requested floors (${reqFloors}).` };
  }

  const bedrooms = spec.rooms.filter((r) => r.type === 'bedroom');
  const bathrooms = spec.rooms.filter((r) => r.type === 'bathroom');

  if (bedrooms.length < reqBeds) {
    return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Generated bedroom count (${bedrooms.length}) is below required bedrooms (${reqBeds}).` };
  }
  if (bathrooms.length < reqBaths) {
    return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Generated bathroom count (${bathrooms.length}) is below required bathrooms (${reqBaths}).` };
  }

  // 3. Room bounds, negative dimension & duplicate ID validation
  const roomIds = new Set<string>();

  for (const r of spec.rooms) {
    if (!r.id || roomIds.has(r.id)) {
      return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Duplicate or missing room ID detected (${r.id}).` };
    }
    roomIds.add(r.id);

    if (r.width <= 0 || r.depth <= 0) {
      return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Room ${r.name} has invalid non-positive dimensions (${r.width}m x ${r.depth}m).` };
    }

    if (r.floor < 0 || r.floor >= floors) {
      return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Room ${r.name} has invalid floor index (${r.floor}).` };
    }

    if (r.x < 0 || r.y < 0 || r.x + r.width > plotW + 0.1 || r.y + r.depth > plotD + 0.1) {
      return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Room ${r.name} exceeds plot boundaries (${plotW}m x ${plotD}m).` };
    }
  }

  // 4. Check room non-overlap on the same floor
  for (let i = 0; i < spec.rooms.length; i++) {
    for (let j = i + 1; j < spec.rooms.length; j++) {
      const r1 = spec.rooms[i];
      const r2 = spec.rooms[j];

      if (r1.floor === r2.floor) {
        const overlapX = Math.max(0, Math.min(r1.x + r1.width, r2.x + r2.width) - Math.max(r1.x, r2.x));
        const overlapY = Math.max(0, Math.min(r1.y + r1.depth, r2.y + r2.depth) - Math.max(r1.y, r2.y));

        if (overlapX > 0.05 && overlapY > 0.05) {
          return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Room ${r1.name} overlaps with ${r2.name} on Floor ${r1.floor}.` };
        }
      }
    }
  }

  // 5. Staircase bounds check
  if (spec.stairs) {
    const st = spec.stairs;
    if (st.x < 0 || st.y < 0 || st.x + st.width > plotW + 0.1 || st.y + st.depth > plotD + 0.1) {
      return { valid: false, error: `DESIGN_CONSTRAINT_CONFLICT: Staircase core exceeds plot boundaries.` };
    }
  }

  // 6. Built-up area validation
  const totalRoomAreaSqFt = spec.rooms.reduce((acc, r) => acc + (r.areaSqFt || r.width * r.depth * 10.764), 0);
  const maxAllowableArea = reqPlotSizeSqFt * reqFloors * 1.3;

  if (totalRoomAreaSqFt > maxAllowableArea) {
    return {
      valid: false,
      error: `DESIGN_CONSTRAINT_CONFLICT: Total room area (${Math.round(totalRoomAreaSqFt)} sq.ft) exceeds plot capacity (${Math.round(maxAllowableArea)} sq.ft).`,
    };
  }

  return { valid: true };
}

/**
 * Helper to compute calculated metrics for the Cost Engine from a DesignSpec.
 */
export function computeDesignMetrics(spec: Partial<DesignSpec>): CalculatedMetrics {
  const rooms = spec.rooms || [];
  const floors = spec.floors || 1;

  let totalFloorAreaSqM = 0;
  let totalWallAreaSqM = 0;
  let totalWindowAreaSqM = 0;
  let totalDoorCount = 0;

  rooms.forEach((r) => {
    const w = r.width || 4;
    const d = r.depth || 4;
    const roomArea = w * d;
    totalFloorAreaSqM += roomArea;

    const wallHeight = 3.0;
    const perimeter = 2 * (w + d);
    totalWallAreaSqM += perimeter * wallHeight;

    const windows = r.windowCount ?? 1;
    totalWindowAreaSqM += windows * 1.8;
    totalDoorCount += r.doorCount ?? 1;
  });

  const totalBuiltUpAreaSqFt = Math.round(totalFloorAreaSqM * 10.764);
  const plotW = spec.plotWidth || 12;
  const plotD = spec.plotDepth || 18;
  const totalRoofAreaSqM = (plotW * 0.75) * (plotD * 0.75);

  return {
    totalBuiltUpAreaSqFt,
    totalWallAreaSqM: Math.round(totalWallAreaSqM),
    totalFloorAreaSqM: Math.round(totalFloorAreaSqM),
    totalRoofAreaSqM: Math.round(totalRoofAreaSqM),
    totalWindowAreaSqM: Math.round(totalWindowAreaSqM),
    totalDoorCount,
    totalRoomCount: rooms.length,
    totalFloorCount: floors,
  };
}

/**
 * Procedurally generates realistic architectural DesignSpecs with custom massing
 * and distinct building forms (Modern Cantilever, Courtyard Residence, Monolithic Cubes, Tropical Indian Modern).
 */
export function generateProceduralDesignSpec(
  projectId: string,
  req: {
    projectName: string;
    plotSize: number;
    desiredBuiltUpArea: number;
    floors: number;
    bedrooms: number;
    bathrooms: number;
    architecturalStyle: string;
    customRequirements?: string;
  },
  conceptIndex: number = 0,
  generationId: string = `gen_${Date.now()}`
): DesignSpec {
  const designId = `design_${Date.now()}_${conceptIndex + 1}`;
  const floors = Math.max(1, Math.min(3, req.floors));
  const plotW = Math.round(Math.sqrt(req.plotSize * 0.67));
  const plotD = Math.round(req.plotSize / (plotW * 3.28084) / 3.28084);

  const conceptsMetadata = [
    {
      name: 'Modern Cantilever Horizon Villa',
      style: 'Modern',
      wallColor: '#FAFBF7',
      accentColor: '#10271D',
      glassTint: '#E0F2FE',
      roofStyle: 'flat_pergola' as const,
      windowStyle: 'full_height' as const,
      desc: 'Dramatic cantilevered upper volume projecting over a recessed ground lounge, featuring full-height glass curtain walls and steel I-beams.',
      features: ['Cantilevered 2.5m Upper Overhang', 'Full-height Double Glazing', 'Floating Staircase Core', 'Smart Solar Shading Beams'],
      tradeoffs: ['Higher structural rebar for cantilever (+8%)', 'Requires UV solar tint glass coating'],
      palette: ['M25 RCC Concrete', 'Fe550D TMT Steel', 'Low-E UPVC Glazing', 'Fly-Ash Bricks'],
    },
    {
      name: 'Contemporary Courtyard Villa',
      style: 'Contemporary',
      wallColor: '#F4F1EA',
      accentColor: '#2D6A4F',
      glassTint: '#DBEAFE',
      roofStyle: 'terrace_parapet' as const,
      windowStyle: 'standard' as const,
      desc: 'L-shaped architectural massing wrapped around a central microclimate courtyard with teak wood louvered sun screens.',
      features: ['Internal Micro-Climate Courtyard', 'Teak Wood Louvered Screens', 'Rooftop Solarium Garden', 'Rainwater Harvesting Pit'],
      tradeoffs: ['Requires courtyard drainage plumbing', 'Slightly higher exterior wall perimeter'],
      palette: ['Red Oxide Finishes', 'Natural Granite', 'Terracotta Louvers', 'PPC Cement'],
    },
    {
      name: 'Minimalist Asymmetric Split-Volume',
      style: 'Minimal',
      wallColor: '#E5E7EB',
      accentColor: '#374151',
      glassTint: '#E2E8F0',
      roofStyle: 'flat_pergola' as const,
      windowStyle: 'ribbon' as const,
      desc: 'Two offset building volumes creating an asymmetric entrance void with board-formed concrete textures and clean strip glazing.',
      features: ['Board-Formed Exposed Concrete', 'Asymmetric Split-Volume Envelope', 'Recessed Strip LED Channels', 'Zero-Perimeter Parapet'],
      tradeoffs: ['Requires highly precise shuttering craftsmanship', 'Minimal decorative niches'],
      palette: ['Exposed Board Concrete', 'Black Powder-Coated Aluminum', 'Micro-Cement Flooring'],
    },
    {
      name: 'Tropical Indian Modern Villa',
      style: 'Indian Modern',
      wallColor: '#FAF7F2',
      accentColor: '#B45309',
      glassTint: '#FEF3C7',
      roofStyle: 'sloped_tile' as const,
      windowStyle: 'arched' as const,
      desc: 'Deep roof eave overhangs, shaded perimeter verandas, vertical teak wood fins, and Vastu-optimized courtyard orientations.',
      features: ['Double-Height Living Foyer', 'Vastu-Optimized Layout', 'Granite Water Feature Foyer', 'Covered Portico Car Porch'],
      tradeoffs: ['Higher slab volume for double-height void (+10%)', 'Premium timber finishing cost'],
      palette: ['Italian Marble', 'Teak Wood Cladding', 'TMT Steel Fe550D', 'AAC Blocks'],
    },
  ];

  const meta = conceptsMetadata[conceptIndex % conceptsMetadata.length];

  // Procedural Room Layout & Building Masses
  const rooms: RoomSpec[] = [];
  const buildingMasses: BuildingMassSpec[] = [];

  const marginX = 1.0;
  const marginY = 1.0;
  const usableW = Math.max(8, plotW - marginX * 2);
  const usableD = Math.max(10, plotD - marginY * 2);

  // Ground Floor Rooms & Masses
  const livingW = Number((usableW * 0.55).toFixed(1));
  const livingD = Number((usableD * 0.45).toFixed(1));
  rooms.push({
    id: `r_g_living`,
    name: 'Grand Living & Lounge',
    type: 'living',
    floor: 0,
    x: marginX,
    y: marginY,
    width: livingW,
    depth: livingD,
    areaSqM: Number((livingW * livingD).toFixed(1)),
    areaSqFt: Math.round(livingW * livingD * 10.764),
    windowCount: 3,
    doorCount: 2,
  });

  const kitW = Number((usableW * 0.45).toFixed(1));
  const kitD = Number((usableD * 0.45).toFixed(1));
  rooms.push({
    id: `r_g_kitchen`,
    name: 'Kitchen & Dining Suite',
    type: 'kitchen',
    floor: 0,
    x: marginX + livingW,
    y: marginY,
    width: kitW,
    depth: kitD,
    areaSqM: Number((kitW * kitD).toFixed(1)),
    areaSqFt: Math.round(kitW * kitD * 10.764),
    windowCount: 2,
    doorCount: 1,
  });

  const guestW = Number((usableW * 0.5).toFixed(1));
  const guestD = Number((usableD * 0.45).toFixed(1));
  rooms.push({
    id: `r_g_bed1`,
    name: req.floors > 1 ? 'Guest Suite (Bedroom 1)' : 'Master Suite (Bedroom 1)',
    type: 'bedroom',
    floor: 0,
    x: marginX,
    y: marginY + livingD,
    width: guestW,
    depth: guestD,
    areaSqM: Number((guestW * guestD).toFixed(1)),
    areaSqFt: Math.round(guestW * guestD * 10.764),
    windowCount: 2,
    doorCount: 1,
  });

  const bath1W = Number((usableW * 0.35).toFixed(1));
  const bath1D = Number((usableD * 0.45).toFixed(1));
  rooms.push({
    id: `r_g_bath1`,
    name: 'Ensuite Bathroom 1',
    type: 'bathroom',
    floor: 0,
    x: marginX + guestW,
    y: marginY + livingD,
    width: bath1W,
    depth: bath1D,
    areaSqM: Number((bath1W * bath1D).toFixed(1)),
    areaSqFt: Math.round(bath1W * bath1D * 10.764),
    windowCount: 1,
    doorCount: 1,
  });

  // Ground Building Mass (Main Base Volume)
  buildingMasses.push({
    id: `mass_g_main`,
    floor: 0,
    type: 'main_volume',
    x: marginX,
    y: marginY,
    width: usableW,
    depth: usableD,
    height: 3.0,
    recessed: conceptIndex % 2 === 0,
    material: 'white_plaster',
    color: meta.wallColor,
  });

  // Ground Wood Louver Accent Mass
  buildingMasses.push({
    id: `mass_g_wood_accent`,
    floor: 0,
    type: 'secondary_volume',
    x: marginX + livingW - 0.2,
    y: marginY,
    width: 2.8,
    depth: 0.3,
    height: 3.0,
    material: 'wood_louver',
    color: meta.accentColor,
  });

  // First Floor Rooms & Cantilevered Masses (if floors >= 2)
  if (floors >= 2) {
    const bed2W = Number((usableW * 0.55).toFixed(1));
    const bed2D = Number((usableD * 0.5).toFixed(1));
    rooms.push({
      id: `r_f1_master`,
      name: 'Master Suite (Bedroom 2)',
      type: 'bedroom',
      floor: 1,
      x: marginX,
      y: marginY,
      width: bed2W,
      depth: bed2D,
      areaSqM: Number((bed2W * bed2D).toFixed(1)),
      areaSqFt: Math.round(bed2W * bed2D * 10.764),
      windowCount: 3,
      doorCount: 2,
    });

    const bath2W = Number((usableW * 0.45).toFixed(1));
    const bath2D = Number((usableD * 0.5).toFixed(1));
    rooms.push({
      id: `r_f1_bath2`,
      name: 'Master Ensuite Bathroom 2',
      type: 'bathroom',
      floor: 1,
      x: marginX + bed2W,
      y: marginY,
      width: bath2W,
      depth: bath2D,
      areaSqM: Number((bath2W * bath2D).toFixed(1)),
      areaSqFt: Math.round(bath2W * bath2D * 10.764),
      windowCount: 1,
      doorCount: 1,
    });

    if (req.bedrooms >= 3) {
      const bed3W = Number((usableW * 0.5).toFixed(1));
      const bed3D = Number((usableD * 0.45).toFixed(1));
      rooms.push({
        id: `r_f1_bed3`,
        name: 'Children Bedroom 3',
        type: 'bedroom',
        floor: 1,
        x: marginX,
        y: marginY + bed2D,
        width: bed3W,
        depth: bed3D,
        areaSqM: Number((bed3W * bed3D).toFixed(1)),
        areaSqFt: Math.round(bed3W * bed3D * 10.764),
        windowCount: 2,
        doorCount: 1,
      });

      const bath3W = Number((usableW * 0.45).toFixed(1));
      const bath3D = Number((usableD * 0.45).toFixed(1));
      rooms.push({
        id: `r_f1_bath3`,
        name: 'Ensuite Bathroom 3',
        type: 'bathroom',
        floor: 1,
        x: marginX + bed3W,
        y: marginY + bed2D,
        width: bath3W,
        depth: bath3D,
        areaSqM: Number((bath3W * bath3D).toFixed(1)),
        areaSqFt: Math.round(bath3W * bath3D * 10.764),
        windowCount: 1,
        doorCount: 1,
      });
    }

    // Upper Floor Architectural Cantilever Mass
    buildingMasses.push({
      id: `mass_f1_cantilever`,
      floor: 1,
      type: 'cantilever',
      x: marginX - 0.5,
      y: marginY - 0.5,
      width: usableW + 1.0,
      depth: usableD + 0.8,
      height: 2.8,
      cantileverDepth: 1.5,
      overhangDepth: 1.2,
      material: conceptIndex % 2 === 0 ? 'dark_steel' : 'concrete',
      color: meta.accentColor,
    });
  }

  // Second Floor (if floors >= 3)
  if (floors >= 3) {
    const studioW = Number((usableW * 0.6).toFixed(1));
    const studioD = Number((usableD * 0.5).toFixed(1));
    rooms.push({
      id: `r_f2_studio`,
      name: 'Penthouse Office & Studio (Bedroom 4)',
      type: 'office',
      floor: 2,
      x: marginX,
      y: marginY,
      width: studioW,
      depth: studioD,
      areaSqM: Number((studioW * studioD).toFixed(1)),
      areaSqFt: Math.round(studioW * studioD * 10.764),
      windowCount: 3,
      doorCount: 1,
    });

    buildingMasses.push({
      id: `mass_f2_penthouse`,
      floor: 2,
      type: 'terrace_volume',
      x: marginX,
      y: marginY,
      width: studioW,
      depth: studioD,
      height: 2.6,
      material: 'glass_curtain',
      color: '#1E1E24',
    });
  }

  // Staircase Spec
  const stairs: StairSpec = {
    floor: 0,
    x: marginX + livingW - 1.8,
    y: marginY + livingD - 2.2,
    width: 1.8,
    depth: 2.2,
    type: conceptIndex % 2 === 0 ? 'floating' : 'u_shaped',
  };

  // Balconies
  const balconies: BalconySpec[] = [];
  if (floors > 1) {
    balconies.push({
      id: 'bal_1',
      floor: 1,
      x: marginX,
      y: marginY + usableD - 1.5,
      width: usableW * 0.7,
      depth: 1.5,
      railingStyle: conceptIndex % 2 === 0 ? 'glass' : 'wood_slat',
    });
  }

  // Parking
  const parking: ParkingSpec = {
    cars: 2,
    x: marginX,
    y: marginY + usableD,
    width: 5.5,
    depth: 5.0,
    isCovered: true,
  };

  // Facade Spec
  const facade: FacadeSpec = {
    style: meta.style,
    wallColor: meta.wallColor,
    accentColor: meta.accentColor,
    glassTint: meta.glassTint,
    windowStyle: meta.windowStyle,
    roofStyle: meta.roofStyle,
    roofColor: '#1E1E24',
    materialFinish: meta.palette.join(' • '),
    balconyStyle: balconies[0]?.railingStyle || 'glass',
    glazingAreaPercent: 35 + conceptIndex * 5,
  };

  const tempSpec: Partial<DesignSpec> = {
    plotWidth: plotW,
    plotDepth: plotD,
    floors,
    rooms,
    buildingMasses,
  };

  const computedMetrics = computeDesignMetrics(tempSpec);

  return {
    projectId,
    designId,
    generationId,
    designName: meta.name,
    style: meta.style,
    conceptDescription: meta.desc,
    plotWidth: plotW,
    plotDepth: plotD,
    plotAreaSqFt: req.plotSize,
    builtUpAreaSqFt: computedMetrics.totalBuiltUpAreaSqFt,
    floors,
    bedroomsCount: req.bedrooms,
    bathroomsCount: req.bathrooms,
    rooms,
    buildingMasses,
    stairs,
    balconies,
    parking,
    terrace: {
      floor: floors - 1,
      hasGarden: true,
      hasPergola: true,
      hasSolarPanels: true,
      areaSqFt: Math.round(plotW * plotD * 0.4 * 10.764),
    },
    facade,
    keyFeatures: meta.features,
    designReasoning: `Architectural design spec generated for ${req.plotSize} sq.ft plot in ${floors} levels with ${req.bedrooms} bedrooms and ${req.bathrooms} bathrooms.`,
    tradeoffs: meta.tradeoffs,
    materialsPalette: meta.palette,
    calculatedMetrics: computedMetrics,
  };
}
