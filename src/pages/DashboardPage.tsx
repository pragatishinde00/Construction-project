import React from 'react';
import { useProject } from '../context/ProjectContext';
import { motion } from 'framer-motion';
import {
  Home,
  Clock,
  DollarSign,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Building2,
  FolderCheck,
} from 'lucide-react';
import { BuildingScene } from '../components/3d/BuildingScene';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { Link } from 'react-router-dom';
import MagicBento from '../components/common/MagicBento';
import DecayCard from '../components/common/DecayCard';

// Register Chart.js Modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const DashboardPage: React.FC = () => {
  const { project, estimatedCost, formatAmount, projectHistory, team } = useProject();

  // Stats Derived or Mock Fallbacks
  const stats = {
    total: projectHistory.length > 0 ? projectHistory.length : 4,
    active: 1,
    budget: formatAmount(estimatedCost, true),
    teamMembers: team ? team.length : 24,
  };

  const statCardsData = [
    {
      title: 'TOTAL PROJECTS',
      value: stats.total,
      trend: '+12%',
      isUp: true,
      icon: Home,
      color: '#2D6A4F',
    },
    {
      title: 'ACTIVE PROJECTS',
      value: stats.active,
      trend: '+5%',
      isUp: true,
      icon: Clock,
      color: '#3F5A4C',
    },
    {
      title: 'BUDGET OVERVIEW',
      value: stats.budget,
      trend: '-3.2%',
      isUp: false,
      icon: DollarSign,
      color: '#52796F',
    },
    {
      title: 'TEAM MEMBERS',
      value: stats.teamMembers,
      trend: '+8%',
      isUp: true,
      icon: Users,
      color: '#84A98C',
    },
  ];

  // 12-Month Line Chart Data Configuration
  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Overall Progress (%)',
        data: [5, 12, 24, 38, 45, 58, 67, 76, 84, 91, 95, 100],
        borderColor: '#2D6A4F',
        backgroundColor: 'rgba(45, 106, 79, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#10271D',
        pointBorderColor: '#8BB69E',
        pointRadius: 4,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#10271D',
        titleFont: { family: 'monospace' },
        bodyFont: { family: 'monospace' },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#3F5A4C',
          font: { family: 'monospace', size: 10 },
        },
      },
      y: {
        min: 0,
        max: 100,
        grid: {
          color: 'rgba(16, 39, 29, 0.08)',
        },
        ticks: {
          color: '#3F5A4C',
          font: { family: 'monospace', size: 10 },
          callback: (value: any) => `${value}%`,
        },
      },
    },
  };

  // Doughnut Chart Data Configuration
  const doughnutChartData = {
    labels: ['Planning', 'Active', 'On Hold', 'Completed'],
    datasets: [
      {
        data: [1, 2, 0, 1],
        backgroundColor: ['#52796F', '#2D6A4F', '#D97706', '#8BB69E'],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          font: { family: 'monospace', size: 11 },
          color: '#10271D',
          usePointStyle: true,
        },
      },
    },
  };

  // Recent Projects List (Context or Fallback Mock Data)
  const recentProjects = projectHistory.length > 0
    ? projectHistory.slice(0, 3).map((item) => ({
        id: item.id,
        name: item.name,
        location: `${item.location.city}, ${item.location.state}`,
        progress: 68,
        status: 'Active',
      }))
    : [
        {
          id: 'p-1',
          name: project.name || 'Dream Villa Residence',
          location: `${project.location.city}, ${project.location.state}`,
          progress: 34,
          status: 'Active',
        },
        {
          id: 'p-2',
          name: 'Greenfield Commercial Plaza',
          location: 'Bengaluru, Karnataka',
          progress: 82,
          status: 'Active',
        },
        {
          id: 'p-3',
          name: 'Highland Luxury Suites',
          location: 'Mumbai, Maharashtra',
          progress: 100,
          status: 'Completed',
        },
      ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D] dark:text-white"
    >
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>NEXBUILD INTELLIGENCE EXECUTIVE DASHBOARD</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] dark:text-white tracking-tight">
            CONSTRUCTION DASHBOARD & ANALYTICS
          </h1>
          <p className="text-xs text-[#3F5A4C] dark:text-white/80 font-mono font-semibold mt-1">
            Real-time project telemetry, 3D building viewer & status distribution for {project.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/app/designer"
            className="px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white text-xs font-mono font-bold transition-all flex items-center gap-2 shadow-md hover:scale-105"
          >
            <FolderCheck className="w-4 h-4 text-[#8BB69E]" />
            <span>LAUNCH AI DESIGNER</span>
          </Link>
        </div>
      </div>

      {/* 1. STATS CARDS GRID WITH HOVER PHYSICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCardsData.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ delay: idx * 0.08, duration: 0.3 }}
              className="p-6 rounded-3xl bg-white/80 dark:bg-[#10271D]/80 border border-[#10271D]/15 dark:border-white/15 backdrop-blur-md shadow-lg flex flex-col justify-between hover:border-[#2D6A4F] transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#3F5A4C] dark:text-white/70 uppercase">
                  {card.title}
                </span>
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: card.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4">
                <div className="text-3xl font-black font-mono text-[#10271D] dark:text-white tracking-tight">
                  {card.value}
                </div>

                <div className="flex items-center gap-1.5 mt-2 font-mono text-xs font-bold">
                  {card.isUp ? (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {card.trend}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
                      <TrendingDown className="w-3.5 h-3.5" />
                      {card.trend}
                    </span>
                  )}
                  <span className="text-gray-400 font-normal">vs last month</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 2. REACT BITS MAGIC BENTO MODULES GRID */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between font-mono">
          <div>
            <span className="text-[10px] font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">
              EXECUTIVE BENTO GRID
            </span>
            <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">
              INTELLIGENCE MODULE SHORTCUTS & TELEMETRY
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-xs font-bold">
            GSAP SPOTLIGHT ACTIVE
          </span>
        </div>

        <MagicBento
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={280}
          particleCount={12}
          glowColor="45, 106, 79"
        />
      </motion.div>

      {/* 3. 3D VISUALIZATION CANVAS CARD (400px height) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#10271D]/80 border border-[#10271D]/15 dark:border-white/15 backdrop-blur-md shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10 dark:border-white/10 font-mono">
          <div>
            <span className="text-[10px] font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">
              INTERACTIVE 3D DIGITAL TWIN
            </span>
            <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">
              BUILDING CONSTRUCTION MODEL
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-xs font-bold">
            THREE.JS R3F ACTIVE
          </span>
        </div>

        {/* 400px 3D Building Scene Component */}
        <BuildingScene mode="realistic" />
      </div>

      {/* 4. CHARTS SECTION (LINE CHART + DOUGHNUT CHART) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Line Chart Card (12 Months Progress) */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#10271D]/80 border border-[#10271D]/15 dark:border-white/15 backdrop-blur-md shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10 dark:border-white/10 font-mono">
            <div>
              <span className="text-[10px] font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">
                12-MONTH TRAJECTORY
              </span>
              <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">
                PROJECT PROGRESS OVER TIME
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              +14% Ahead of Schedule
            </span>
          </div>

          <div className="h-64 w-full">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>

        {/* Doughnut Chart Card (Status Distribution) */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#10271D]/80 border border-[#10271D]/15 dark:border-white/15 backdrop-blur-md shadow-xl flex flex-col justify-between space-y-4">
          <div className="pb-3 border-b border-[#10271D]/10 dark:border-white/10 font-mono">
            <span className="text-[10px] font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">
              PORTFOLIO BREAKDOWN
            </span>
            <h3 className="text-lg font-bold font-heading text-[#10271D] dark:text-white">
              PROJECT STATUS DISTRIBUTION
            </h3>
          </div>

          <div className="h-60 w-full flex items-center justify-center">
            <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
          </div>
        </div>
      </div>

      {/* 5. RECENT PROJECTS LIST CARD WITH REACT BITS DECAY CARD DISPLACEMENT */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#10271D]/80 border border-[#10271D]/15 dark:border-white/15 backdrop-blur-md shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10 dark:border-white/10">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] uppercase">
              PORTFOLIO OVERVIEW & DECAY ANIMATIONS
            </span>
            <h3 className="text-xl font-bold font-heading text-[#10271D] dark:text-white">
              RECENT ACTIVE PROJECTS
            </h3>
          </div>

          <Link
            to="/app/history"
            className="text-xs font-mono font-bold text-[#2D6A4F] dark:text-[#8BB69E] hover:underline flex items-center gap-1"
          >
            <span>View All History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentProjects.map((p, i) => (
            <div key={p.id} className="space-y-3">
              <DecayCard
                width="100%"
                height={260}
                image={
                  i === 0
                    ? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
                    : i === 1
                    ? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
                    : 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
                }
                maxDisplacement={360}
              >
                <div className="space-y-1 text-left">
                  <span className="text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/70 border border-emerald-400/30">
                    {p.status}
                  </span>
                  <h4 className="text-xl font-black font-heading text-white">{p.name}</h4>
                  <p className="text-xs font-mono text-white/80">{p.location}</p>
                </div>
              </DecayCard>

              {/* Progress Bar */}
              <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-black/40 border border-[#10271D]/10 dark:border-white/10 space-y-1.5 font-mono text-xs">
                <div className="flex justify-between font-bold text-[#10271D] dark:text-white">
                  <span>PROGRESS</span>
                  <span>{p.progress}%</span>
                </div>
                <div className="h-2.5 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2D6A4F] rounded-full transition-all"
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
