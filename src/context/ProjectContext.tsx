import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  calculateProjectCost,
  calculateTimeline,
  calculateScenario,
  calculateMaterialQuantities,
} from '../ai/calculations/deterministicEngine';
import { calculateProjectConfidence } from '../ai/confidence/confidenceModel';
import type { ConfidenceResult } from '../ai/confidence/confidenceModel';
import { DataSourceType } from '../ai/schemas/aiResponseSchemas';
import type { HouseDesignConcept, UserDesignRequirements } from '../ai/schemas/aiResponseSchemas';
import type {
  LocationModel,
  PriceResolutionResult,
} from '../ai/location/locationModel';
import {
  DEFAULT_LOCATION,
  resolveLocationPrice,
} from '../ai/location/locationModel';

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  qty: number;
  unit: string;
  unitPrice: number;
  propType: 'brick' | 'beam' | 'helmet' | 'blueprint' | 'ruler' | 'cube' | 'hook';
  dataSource: DataSourceType;
  resolutionInfo?: PriceResolutionResult;
}

export interface Recommendation {
  id: string;
  title: string;
  category: string;
  impact: string;
  savingsAmount: number;
  description: string;
  badge: string;
  applied: boolean;
}

export interface ProjectData {
  id: string;
  name: string;
  location: LocationModel;
  plotSize: number; // sq.ft
  floors: number;
  bedrooms: number;
  bathrooms: number;
  targetBudget: number; // in INR
  quality: 'Standard' | 'Premium' | 'Luxury';
}

export interface ProjectHistoryItem {
  id: string;
  name: string;
  location: LocationModel;
  requirements: UserDesignRequirements;
  generatedDesigns: HouseDesignConcept[];
  selectedDesign: HouseDesignConcept | null;
  createdAt: string;
  updatedAt: string;
  estimatedCost: number;
  durationMonths: number;
  status: 'ACTIVE' | 'ARCHIVED' | 'SAVED';
}

export interface ScenarioParams {
  area: number;
  floors: number;
  quality: 'Standard' | 'Premium' | 'Luxury';
  flooringType: 'Ceramic' | 'Vitrified' | 'Italian Marble';
  roofType: 'Flat RCC' | 'Sloped Tile' | 'Green Roof';
}

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';
export type UnitSystem = 'sqft' | 'sqm';

import type { Task, TeamMember } from '../types/dashboard';

interface ProjectContextType {
  project: ProjectData;
  materials: MaterialItem[];
  recommendations: Recommendation[];
  scenarioParams: ScenarioParams;
  
  // Dashboard Tasks & Team Management
  tasks: Task[];
  team: TeamMember[];
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  addTask: (newTask: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTaskStatus: (taskId: string, newStatus: Task['status']) => void;
  deleteTask: (taskId: string) => void;
  
  // Regional & System State
  currency: CurrencyCode;
  unitSystem: UnitSystem;
  isOffline: boolean;
  setCurrency: (c: CurrencyCode) => void;
  setUnitSystem: (u: UnitSystem) => void;
  setIsOffline: (offline: boolean) => void;
  formatAmount: (amountInINR: number, compact?: boolean) => string;
  formatArea: (areaInSqFt: number) => string;

  // AI Home Designer & History state
  userRequirements: UserDesignRequirements | null;
  generatedDesigns: HouseDesignConcept[];
  selectedDesign: HouseDesignConcept | null;
  projectHistory: ProjectHistoryItem[];
  
  // Computed Metrics (Deterministic Engine)
  baseCost: number;
  appliedSavings: number;
  estimatedCost: number;
  durationMonths: number;
  confidenceResult: ConfidenceResult;
  aiAccuracy: number; // For backward compatibility
  priceFallbackMessage: string | null;
  
  // Scenario Computed Metrics
  scenarioCost: number;
  scenarioDuration: number;
  scenarioCostDelta: number;

  // Actions
  createProject: (newProject: Omit<ProjectData, 'id'>) => void;
  updateMaterialQty: (id: string, newQty: number) => void;
  toggleRecommendation: (id: string) => void;
  updateScenarioParams: (newParams: Partial<ScenarioParams>) => void;
  
  // Design & History Actions
  setUserRequirements: (req: UserDesignRequirements) => void;
  setGeneratedDesigns: (designs: HouseDesignConcept[]) => void;
  setSelectedDesign: (design: HouseDesignConcept) => void;
  saveCurrentProjectToHistory: () => void;
  loadProjectFromHistory: (id: string) => void;
  renameProjectInHistory: (id: string, newName: string) => void;
  duplicateProjectInHistory: (id: string) => void;
  deleteProjectFromHistory: (id: string) => void;
}

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  INR: { symbol: '₹', rate: 1, label: 'Indian Rupee (₹)' },
  USD: { symbol: '$', rate: 0.012, label: 'US Dollar ($)' },
  EUR: { symbol: '€', rate: 0.011, label: 'Euro (€)' },
  GBP: { symbol: '£', rate: 0.0094, label: 'British Pound (£)' },
};

const INITIAL_PROJECT: ProjectData = {
  id: 'proj-01',
  name: 'Dream Villa',
  location: DEFAULT_LOCATION,
  plotSize: 2400,
  floors: 2,
  bedrooms: 4,
  bathrooms: 4,
  targetBudget: 6000000,
  quality: 'Premium',
};

const INITIAL_MATERIALS: MaterialItem[] = [
  {
    id: 'm1',
    name: 'OPC 53 Grade Cement',
    category: 'Structural Core',
    qty: 840,
    unit: 'Bags',
    unitPrice: 385,
    propType: 'cube',
    dataSource: DataSourceType.LOCAL_MARKET_RATE,
    resolutionInfo: resolveLocationPrice('Cement', DEFAULT_LOCATION),
  },
  {
    id: 'm2',
    name: 'Fe550D TMT Steel Rebar',
    category: 'RCC Reinforcement',
    qty: 7200,
    unit: 'kg',
    unitPrice: 68,
    propType: 'beam',
    dataSource: DataSourceType.MAHARASHTRA_PWD_REFERENCE,
    resolutionInfo: resolveLocationPrice('Steel', DEFAULT_LOCATION),
  },
  {
    id: 'm3',
    name: 'Class-A Fly Ash Bricks',
    category: 'Masonry',
    qty: 20400,
    unit: 'Bricks',
    unitPrice: 9.5,
    propType: 'brick',
    dataSource: DataSourceType.MAHARASHTRA_PWD_REFERENCE,
    resolutionInfo: resolveLocationPrice('Bricks', DEFAULT_LOCATION),
  },
  {
    id: 'm4',
    name: 'Zone-II M-Sand & Aggregate',
    category: 'Sub-structure',
    qty: 2880,
    unit: 'cft',
    unitPrice: 58,
    propType: 'ruler',
    dataSource: DataSourceType.DEMO_ASSUMPTION,
  },
  {
    id: 'm5',
    name: 'Double-Glazed Low-E UPVC Glass',
    category: 'Facade Envelope',
    qty: 2040,
    unit: 'sq.ft',
    unitPrice: 140,
    propType: 'blueprint',
    dataSource: DataSourceType.DEMO_ASSUMPTION,
  },
  {
    id: 'm6',
    name: 'Low-VOC Exterior Acrylic Emulsion',
    category: 'Finishes',
    qty: 336,
    unit: 'Litres',
    unitPrice: 320,
    propType: 'helmet',
    dataSource: DataSourceType.DEMO_ASSUMPTION,
  },
];

const INITIAL_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec1',
    title: 'Switch to Fly Ash Eco Bricks',
    category: 'Material Substitution',
    impact: 'Save ₹68,000',
    savingsAmount: 68000,
    description: 'Fly ash bricks provide higher compressive strength and lower mortar consumption compared to traditional red clay bricks.',
    badge: 'High Impact',
    applied: true,
  },
  {
    id: 'rec2',
    title: 'Optimized Floating Cantilever Stairs',
    category: 'Structural Efficiency',
    impact: 'Save ₹1,29,600',
    savingsAmount: 129600,
    description: 'Replacing heavy monolithic cast stairs with cantilevered floating treads cuts RCC rebar reinforcement.',
    badge: 'Structural AI',
    applied: true,
  },
  {
    id: 'rec3',
    title: 'Trim Non-Functional Circulation Width (0.3m)',
    category: 'Spatial Optimization',
    impact: 'Save ₹1,15,000',
    savingsAmount: 115000,
    description: 'Trimming non-functional hallway circulation area reclaims 14 sq.ft of living space while reducing slab steel.',
    badge: 'Recommended',
    applied: false,
  },
  {
    id: 'rec4',
    title: 'Low-E Double Glazing Orientation',
    category: 'Energy Envelope',
    impact: 'Save ₹42,000',
    savingsAmount: 42000,
    description: 'Optimizing window orientation relative to afternoon sun trajectory cuts thermal heat transfer by 34%.',
    badge: 'Green Building',
    applied: false,
  },
];

const INITIAL_TASKS: Task[] = [
  {
    id: 't-101',
    title: 'Architectural Working Drawing & Structural Lock',
    description: 'Finalize CAD layouts, IS 456 column schedule, and municipal plan approval drawings.',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Ar. Ananya Rao',
    dueDate: '2026-08-15',
    estimatedHours: 40,
    actualHours: 24,
    projectId: 'proj-01',
    dependencies: [],
    tags: ['Design', 'Permits'],
    createdAt: '2026-07-20',
  },
  {
    id: 't-102',
    title: 'Site Soil Testing & M25 Footing Pour',
    description: 'Conduct SBC soil bearing test and execute foundation excavation footing concrete pour.',
    status: 'done',
    priority: 'critical',
    assignee: 'Er. Rajesh Sharma',
    dueDate: '2026-07-28',
    estimatedHours: 60,
    actualHours: 58,
    projectId: 'proj-01',
    dependencies: [],
    tags: ['Foundation', 'Civil'],
    createdAt: '2026-07-10',
    completedAt: '2026-07-28',
  },
  {
    id: 't-103',
    title: 'Fe550D TMT Steel Rebar Procurement Order',
    description: 'Procure primary structural steel tonnage with factory test certificate verification.',
    status: 'in-progress',
    priority: 'critical',
    assignee: 'Priya Patel',
    dueDate: '2026-08-10',
    estimatedHours: 20,
    actualHours: 12,
    projectId: 'proj-01',
    dependencies: ['t-101'],
    tags: ['Procurement', 'Materials'],
    createdAt: '2026-07-25',
  },
  {
    id: 't-104',
    title: 'AAC Eco Block Masonry Wall Mockup',
    description: 'Construct 1:1 scale sample wall for thermal insulation and joint strength verification.',
    status: 'todo',
    priority: 'medium',
    assignee: 'Vikram Malhotra',
    dueDate: '2026-08-20',
    estimatedHours: 16,
    actualHours: 0,
    projectId: 'proj-01',
    dependencies: ['t-102'],
    tags: ['Masonry', 'Quality'],
    createdAt: '2026-07-29',
  },
  {
    id: 't-105',
    title: 'Concealed Electrical & Plumbing Conduit Review',
    description: 'Verify CPVC pressure testing and junction box placement prior to wall plastering.',
    status: 'todo',
    priority: 'high',
    assignee: 'Er. Rajesh Sharma',
    dueDate: '2026-08-28',
    estimatedHours: 30,
    actualHours: 0,
    projectId: 'proj-01',
    dependencies: ['t-104'],
    tags: ['MEP', 'Inspection'],
    createdAt: '2026-07-29',
  },
  {
    id: 't-106',
    title: 'Low-E Double Glazing Windows Measurement',
    description: 'Verify UPVC frame window sizes and acoustic glass thermal insulation specifications.',
    status: 'review',
    priority: 'medium',
    assignee: 'Ar. Ananya Rao',
    dueDate: '2026-09-05',
    estimatedHours: 25,
    actualHours: 20,
    projectId: 'proj-01',
    dependencies: [],
    tags: ['Facade', 'Glazing'],
    createdAt: '2026-07-22',
  },
];

const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Ar. Ananya Rao',
    role: 'Principal Architect',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    email: 'ananya@nexbuild.ai',
    tasksCount: 2,
  },
  {
    id: 'tm-2',
    name: 'Er. Rajesh Sharma',
    role: 'Lead Civil Engineer',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    email: 'rajesh@nexbuild.ai',
    tasksCount: 2,
  },
  {
    id: 'tm-3',
    name: 'Priya Patel',
    role: 'Procurement Manager',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    email: 'priya@nexbuild.ai',
    tasksCount: 1,
  },
  {
    id: 'tm-4',
    name: 'Vikram Malhotra',
    role: 'Site Supervisor',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    email: 'vikram@nexbuild.ai',
    tasksCount: 1,
  },
];

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [project, setProject] = useState<ProjectData>(INITIAL_PROJECT);
  const [materials, setMaterials] = useState<MaterialItem[]>(INITIAL_MATERIALS);
  const [recommendations, setRecommendations] = useState<Recommendation[]>(INITIAL_RECOMMENDATIONS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [team] = useState<TeamMember[]>(INITIAL_TEAM);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addTask = (newTaskData: Omit<Task, 'id' | 'createdAt'>) => {
    const createdTask: Task = {
      ...newTaskData,
      id: `t-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks((prev) => [createdTask, ...prev]);
  };

  const updateTaskStatus = (taskId: string, newStatus: Task['status']) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: newStatus,
              completedAt: newStatus === 'done' ? new Date().toISOString().split('T')[0] : t.completedAt,
            }
          : t
      )
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };
  
  // Regional & Units State
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('sqft');
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const formatAmount = (amountInINR: number, compact = false): string => {
    const info = CURRENCY_RATES[currency] || CURRENCY_RATES.INR;
    const converted = amountInINR * info.rate;
    if (currency === 'INR') {
      if (compact) {
        if (converted >= 10000000) return `₹${(converted / 10000000).toFixed(2)} Cr`;
        if (converted >= 100000) return `₹${(converted / 100000).toFixed(2)} Lakhs`;
        if (converted >= 1000) return `₹${(converted / 1000).toFixed(1)}K`;
      }
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(converted);
    } else {
      if (compact && converted >= 1000000) return `${info.symbol}${(converted / 1000000).toFixed(2)}M`;
      if (compact && converted >= 1000) return `${info.symbol}${(converted / 1000).toFixed(1)}K`;
      return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(converted);
    }
  };

  const formatArea = (areaInSqFt: number): string => {
    if (unitSystem === 'sqm') {
      return `${Math.round(areaInSqFt * 0.092903)} sq.m`;
    }
    return `${areaInSqFt.toLocaleString()} sq.ft`;
  };
  
  // AI Home Designer & History State
  const [userRequirements, setUserRequirementsState] = useState<UserDesignRequirements | null>(null);
  const [generatedDesigns, setGeneratedDesigns] = useState<HouseDesignConcept[]>([]);
  const [selectedDesign, setSelectedDesignState] = useState<HouseDesignConcept | null>(null);
  
  const [projectHistory, setProjectHistory] = useState<ProjectHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('nexbuild_project_history');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'hist-01',
        name: 'Dream Villa',
        location: DEFAULT_LOCATION,
        requirements: {
          projectName: 'Dream Villa',
          state: 'Maharashtra',
          district: 'Pune',
          city: 'Pune',
          plotSize: 2400,
          desiredBuiltUpArea: 2800,
          floors: 2,
          bedrooms: 4,
          bathrooms: 4,
          selectedSpaces: ['Living Room', 'Kitchen', 'Balcony', 'Parking', 'Garden'],
          architecturalStyle: 'Modern',
          customRequirements: 'Modern villa with large glass windows and rooftop terrace.',
        },
        generatedDesigns: [],
        selectedDesign: null,
        createdAt: '2026-07-28',
        updatedAt: '2026-07-29',
        estimatedCost: 5840000,
        durationMonths: 11,
        status: 'SAVED',
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('nexbuild_project_history', JSON.stringify(projectHistory));
    } catch {}
  }, [projectHistory]);

  const [scenarioParams, setScenarioParams] = useState<ScenarioParams>({
    area: INITIAL_PROJECT.plotSize,
    floors: INITIAL_PROJECT.floors,
    quality: INITIAL_PROJECT.quality,
    flooringType: 'Vitrified',
    roofType: 'Flat RCC',
  });

  // Calculate Price Fallback Message for active location
  const priceFallbackMessage = useMemo(() => {
    const primaryResolution = resolveLocationPrice('Cement', project.location);
    return primaryResolution.fallbackMessage;
  }, [project.location]);

  // Deterministic Base Cost Calculation
  const baseCost = useMemo(() => {
    return calculateProjectCost({
      projectName: project.name,
      location: `${project.location.city}, ${project.location.district}, ${project.location.state}`,
      plotSize: project.plotSize,
      floors: project.floors,
      bedrooms: project.bedrooms,
      bathrooms: project.bathrooms,
      targetBudget: project.targetBudget,
      qualityGrade: project.quality,
    });
  }, [project]);

  // Calculate Active Applied AI Savings
  const appliedSavings = useMemo(() => {
    return recommendations
      .filter((r) => r.applied)
      .reduce((acc, r) => acc + r.savingsAmount, 0);
  }, [recommendations]);

  // Net Estimated Cost
  const estimatedCost = useMemo(() => {
    return Math.max(0, baseCost - appliedSavings);
  }, [baseCost, appliedSavings]);

  // Construction Duration (Deterministic)
  const durationMonths = useMemo(() => {
    return calculateTimeline(project.plotSize, project.floors);
  }, [project.plotSize, project.floors]);

  // Dynamic AI Estimate Confidence Result
  const confidenceResult = useMemo(() => {
    const isExactCityMatch = project.location.city === 'Pune';
    return calculateProjectConfidence({
      hasName: Boolean(project.name),
      hasLocation: Boolean(project.location.city && project.location.state),
      hasPlotSize: Boolean(project.plotSize > 0),
      hasFloors: Boolean(project.floors > 0),
      hasBedroomsAndBathrooms: Boolean(project.bedrooms > 0 && project.bathrooms > 0),
      hasTargetBudget: Boolean(project.targetBudget > 0),
      pricingSource: isExactCityMatch ? 'LOCAL_MARKET_LIVE' : 'DEMO_ASSUMPTION',
      isBOQCustomized: materials.length > 0,
      hasBlueprintUploaded: false,
      isCPWDConnected: false,
      isBISConnected: false,
    });
  }, [project, materials]);

  const aiAccuracy = confidenceResult.score;

  // Scenario Calculation (Deterministic Engine)
  const { scenarioCost, scenarioDuration } = useMemo(() => {
    return calculateScenario(scenarioParams);
  }, [scenarioParams]);

  const scenarioCostDelta = scenarioCost - estimatedCost;

  // Actions
  const createProject = (newProjectData: Omit<ProjectData, 'id'>) => {
    const id = `proj-${Date.now().toString().slice(-4)}`;
    const newProj: ProjectData = { id, ...newProjectData };
    setProject(newProj);

    const engineMaterials = calculateMaterialQuantities({
      projectName: newProj.name,
      location: `${newProj.location.city}, ${newProj.location.district}`,
      plotSize: newProj.plotSize,
      floors: newProj.floors,
      bedrooms: newProj.bedrooms,
      bathrooms: newProj.bathrooms,
      targetBudget: newProj.targetBudget,
      qualityGrade: newProj.quality,
    });

    setMaterials(
      engineMaterials.map((m, idx) => {
        const resolution = resolveLocationPrice(m.name, newProj.location);
        return {
          id: `m_${idx + 1}`,
          name: m.name,
          category: m.category,
          qty: m.qty,
          unit: m.unit,
          unitPrice: resolution.record.price,
          propType: m.propType as any,
          dataSource: resolution.record.sourceType,
          resolutionInfo: resolution,
        };
      })
    );

    setScenarioParams((prev) => ({
      ...prev,
      area: newProj.plotSize,
      floors: newProj.floors,
      quality: newProj.quality,
    }));
  };

  const updateMaterialQty = (id: string, newQty: number) => {
    setMaterials((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(0, newQty) } : item))
    );
  };

  const toggleRecommendation = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, applied: !rec.applied } : rec))
    );
  };

  const updateScenarioParams = (newParams: Partial<ScenarioParams>) => {
    setScenarioParams((prev) => ({ ...prev, ...newParams }));
  };

  // Design Actions
  const setUserRequirements = (req: UserDesignRequirements) => {
    setUserRequirementsState(req);
    // Update core project metadata to match requirements
    createProject({
      name: req.projectName,
      location: {
        state: req.state,
        region: 'Western Maharashtra',
        district: req.district,
        city: req.city,
      },
      plotSize: req.plotSize,
      floors: req.floors,
      bedrooms: req.bedrooms,
      bathrooms: req.bathrooms,
      targetBudget: project.targetBudget,
      quality: project.quality,
    });
  };

  const setSelectedDesign = (design: HouseDesignConcept) => {
    setSelectedDesignState(design);
    // Automatically recalculate project using design specifications
    if (design.floors !== project.floors) {
      setProject((prev) => ({ ...prev, floors: design.floors }));
    }
  };

  // History Actions
  const saveCurrentProjectToHistory = () => {
    const newItem: ProjectHistoryItem = {
      id: `hist-${Date.now().toString().slice(-6)}`,
      name: project.name,
      location: project.location,
      requirements: userRequirements || {
        projectName: project.name,
        state: project.location.state,
        district: project.location.district,
        city: project.location.city,
        plotSize: project.plotSize,
        desiredBuiltUpArea: Math.round(project.plotSize * 1.2),
        floors: project.floors,
        bedrooms: project.bedrooms,
        bathrooms: project.bathrooms,
        selectedSpaces: ['Living Room', 'Kitchen', 'Balcony'],
        architecturalStyle: selectedDesign?.style || 'Modern',
        customRequirements: '',
      },
      generatedDesigns,
      selectedDesign,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      estimatedCost,
      durationMonths,
      status: 'SAVED',
    };

    setProjectHistory((prev) => [newItem, ...prev.filter((h) => h.id !== newItem.id)]);
  };

  const loadProjectFromHistory = (id: string) => {
    const item = projectHistory.find((h) => h.id === id);
    if (!item) return;

    setProject({
      id: item.id,
      name: item.name,
      location: item.location,
      plotSize: item.requirements?.plotSize || 2400,
      floors: item.requirements?.floors || 2,
      bedrooms: item.requirements?.bedrooms || 4,
      bathrooms: item.requirements?.bathrooms || 4,
      targetBudget: 6000000,
      quality: 'Premium',
    });

    setUserRequirementsState(item.requirements);
    setGeneratedDesigns(item.generatedDesigns || []);
    setSelectedDesignState(item.selectedDesign || null);
  };

  const renameProjectInHistory = (id: string, newName: string) => {
    setProjectHistory((prev) =>
      prev.map((h) => (h.id === id ? { ...h, name: newName, updatedAt: new Date().toISOString().split('T')[0] } : h))
    );
    if (project.id === id) {
      setProject((prev) => ({ ...prev, name: newName }));
    }
  };

  const duplicateProjectInHistory = (id: string) => {
    const item = projectHistory.find((h) => h.id === id);
    if (!item) return;

    const dup: ProjectHistoryItem = {
      ...item,
      id: `hist-${Date.now().toString().slice(-6)}`,
      name: `${item.name} (Copy)`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setProjectHistory((prev) => [dup, ...prev]);
  };

  const deleteProjectFromHistory = (id: string) => {
    setProjectHistory((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <ProjectContext.Provider
      value={{
        project,
        materials,
        recommendations,
        scenarioParams,
        tasks,
        team,
        theme,
        toggleTheme,
        addTask,
        updateTaskStatus,
        deleteTask,
        currency,
        unitSystem,
        isOffline,
        setCurrency,
        setUnitSystem,
        setIsOffline,
        formatAmount,
        formatArea,
        userRequirements,
        generatedDesigns,
        selectedDesign,
        projectHistory,
        baseCost,
        appliedSavings,
        estimatedCost,
        durationMonths,
        confidenceResult,
        aiAccuracy,
        priceFallbackMessage,
        scenarioCost,
        scenarioDuration,
        scenarioCostDelta,
        createProject,
        updateMaterialQty,
        toggleRecommendation,
        updateScenarioParams,
        setUserRequirements,
        setGeneratedDesigns,
        setSelectedDesign,
        saveCurrentProjectToHistory,
        loadProjectFromHistory,
        renameProjectInHistory,
        duplicateProjectInHistory,
        deleteProjectFromHistory,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
