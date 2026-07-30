import React, { useState } from 'react';
import { useProject } from '../../context/ProjectContext';
import type { Task } from '../../types/dashboard';
import { motion } from 'framer-motion';
import {
  CheckSquare,
  Plus,
  Search,
  Filter,
  UserCheck,
  Trash2,
  Calendar,
} from 'lucide-react';

const COLUMNS: { id: Task['status']; title: string; color: string; badgeBg: string }[] = [
  { id: 'todo', title: 'TO DO', color: '#3F5A4C', badgeBg: 'bg-gray-100 text-gray-800' },
  { id: 'in-progress', title: 'IN PROGRESS', color: '#2D6A4F', badgeBg: 'bg-emerald-100 text-emerald-800' },
  { id: 'review', title: 'IN REVIEW', color: '#D97706', badgeBg: 'bg-amber-100 text-amber-800' },
  { id: 'done', title: 'COMPLETED', color: '#059669', badgeBg: 'bg-green-100 text-green-800' },
];

export const AppTasks: React.FC = () => {
  const { tasks, team, addTask, updateTaskStatus, deleteTask, project } = useProject();

  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Task form state
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newAssignee, setNewAssignee] = useState(team[0]?.name || 'Unassigned');
  const [newPriority, setNewPriority] = useState<Task['priority']>('medium');
  const [newDueDate, setNewDueDate] = useState('2026-08-30');

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const handleCreateTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addTask({
      title: newTitle,
      description: newDescription,
      status: 'todo',
      priority: newPriority,
      assignee: newAssignee,
      dueDate: newDueDate,
      estimatedHours: 20,
      actualHours: 0,
      projectId: project.id,
      dependencies: [],
      tags: ['Civil', 'Site'],
    });

    setNewTitle('');
    setNewDescription('');
    setIsCreateModalOpen(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans text-[#10271D] dark:text-white">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#10271D]/10 dark:border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] dark:text-[#8BB69E] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>INTERACTIVE KANBAN TASK MANAGEMENT ENGINE</span>
          </div>
          <h1 className="text-3xl font-black font-heading text-[#10271D] dark:text-white tracking-tight">
            PROJECT TASK BOARD & ASSIGNMENTS
          </h1>
          <p className="text-xs text-[#3F5A4C] dark:text-white/80 font-mono font-semibold mt-1">
            Drag-and-drop task swimlanes, critical path priority tags & site team assignments for {project.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white text-xs font-mono font-bold transition-all flex items-center gap-2 shadow-md hover:scale-105 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>CREATE NEW TASK</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tasks, descriptions, or tags..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 text-[#10271D] dark:text-white focus:outline-none focus:border-[#2D6A4F]"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[#3F5A4C] dark:text-white/70">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-bold">PRIORITY:</span>
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 text-[#10271D] dark:text-white font-bold focus:outline-none"
          >
            <option value="all">ALL PRIORITIES</option>
            <option value="critical">CRITICAL</option>
            <option value="high">HIGH</option>
            <option value="medium">MEDIUM</option>
            <option value="low">LOW</option>
          </select>
        </div>
      </div>

      {/* Kanban Board Grid (4 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {COLUMNS.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);
          return (
            <div
              key={col.id}
              className="p-4 rounded-3xl bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 shadow-lg space-y-4 min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#10271D]/10 dark:border-white/10">
                <div className="flex items-center gap-2 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                  <h3 className="font-bold text-xs text-[#10271D] dark:text-white tracking-wider">{col.title}</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FAFBF7] dark:bg-white/10 text-xs font-mono font-bold border border-[#10271D]/10 text-[#2D6A4F] dark:text-[#8BB69E]">
                  {colTasks.length}
                </span>
              </div>

              {/* Task Cards Stack */}
              <div className="space-y-3">
                {colTasks.map((t) => (
                  <motion.div
                    key={t.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-black/40 border border-[#10271D]/10 dark:border-white/10 hover:border-[#2D6A4F] transition-all space-y-3 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                          t.priority === 'critical'
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : t.priority === 'high'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        }`}
                      >
                        {t.priority}
                      </span>

                      <button
                        onClick={() => deleteTask(t.id)}
                        className="text-gray-400 hover:text-rose-500 transition-colors p-1"
                        title="Delete task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <h4 className="font-bold font-heading text-sm text-[#10271D] dark:text-white leading-snug">
                        {t.title}
                      </h4>
                      <p className="text-xs text-[#3F5A4C] dark:text-white/70 font-mono mt-1 line-clamp-2 leading-relaxed">
                        {t.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-white dark:bg-white/10 border border-[#10271D]/10 dark:border-white/10 text-[9px] font-mono font-semibold text-[#3F5A4C] dark:text-white/80"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer Assignee & Due Date */}
                    <div className="pt-2 border-t border-[#10271D]/08 dark:border-white/10 flex items-center justify-between font-mono text-[10px] text-[#3F5A4C] dark:text-white/70">
                      <span className="flex items-center gap-1.5 font-bold text-[#10271D] dark:text-white">
                        <UserCheck className="w-3.5 h-3.5 text-[#2D6A4F]" />
                        <span>{t.assignee}</span>
                      </span>

                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{t.dueDate}</span>
                      </span>
                    </div>

                    {/* Stage Shift Quick Selector */}
                    <div className="pt-1 flex items-center justify-end gap-1 font-mono text-[9px]">
                      {COLUMNS.filter((c) => c.id !== t.status).map((c) => (
                        <button
                          key={c.id}
                          onClick={() => updateTaskStatus(t.id, c.id)}
                          className="px-2 py-0.5 rounded bg-white dark:bg-white/10 hover:bg-[#2D6A4F] hover:text-white border border-[#10271D]/10 transition-colors font-bold cursor-pointer"
                        >
                          → {c.title}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {colTasks.length === 0 && (
                  <div className="p-8 text-center border-2 border-dashed border-[#10271D]/10 dark:border-white/10 rounded-2xl font-mono text-xs text-gray-400">
                    No tasks in {col.title}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Task Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden font-sans text-[#10271D] dark:text-white">
            <div className="flex items-center justify-between pb-4 border-b border-[#10271D]/10 dark:border-white/10">
              <h3 className="text-xl font-bold font-heading">CREATE NEW CONSTRUCTION TASK</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTaskSubmit} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block font-bold mb-1">TASK TITLE</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. M25 Foundation Footing Inspection"
                  className="w-full p-3 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">DESCRIPTION</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Task details and CPWD compliance specs..."
                  className="w-full p-3 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 focus:outline-none focus:border-[#2D6A4F] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold mb-1">ASSIGNEE</label>
                  <select
                    value={newAssignee}
                    onChange={(e) => setNewAssignee(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 font-bold"
                  >
                    {team.map((member) => (
                      <option key={member.id} value={member.name}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">PRIORITY</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full p-3 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 font-bold"
                  >
                    <option value="low">LOW</option>
                    <option value="medium">MEDIUM</option>
                    <option value="high">HIGH</option>
                    <option value="critical">CRITICAL</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">DUE DATE</label>
                <input
                  type="date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#10271D]/15 dark:border-white/15 bg-[#FAFBF7] dark:bg-black/30 font-bold"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#10271D]/10">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#10271D]/15 dark:border-white/15 text-[#3F5A4C] dark:text-white/70"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#2D6A4F] hover:bg-[#234735] text-white font-bold shadow-md cursor-pointer"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppTasks;
