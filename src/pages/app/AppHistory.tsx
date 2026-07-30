import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../../context/ProjectContext';
import {
  History,
  FolderKanban,
  Edit2,
  Copy,
  Trash2,
  ArrowRight,
  MapPin,
  Plus,
  Check,
} from 'lucide-react';

export const AppHistory: React.FC = () => {
  const {
    projectHistory,
    loadProjectFromHistory,
    renameProjectInHistory,
    duplicateProjectInHistory,
    deleteProjectFromHistory,
  } = useProject();

  const navigate = useNavigate();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpen = (id: string) => {
    loadProjectFromHistory(id);
    navigate('/app');
  };

  const handleStartRename = (id: string, currentName: string) => {
    setEditingId(id);
    setEditingName(currentName);
  };

  const handleSaveRename = (id: string) => {
    if (editingName.trim()) {
      renameProjectInHistory(id, editingName.trim());
    }
    setEditingId(null);
  };

  const filteredHistory = projectHistory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16 font-sans text-[#10271D]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#10271D]/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
            <History className="w-4 h-4" />
            <span>PROJECT SNAPSHOT REPOSITORY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-heading text-[#10271D] tracking-tight">
            PROJECT HISTORY
          </h1>
          <p className="text-xs text-[#3F5A4C] font-mono font-semibold mt-1">
            Reopen, restore, duplicate, or delete previous AI house design & construction estimate snapshots.
          </p>
        </div>

        <button
          onClick={() => navigate('/app/designer')}
          className="px-5 py-3 rounded-full bg-[#10271D] hover:bg-[#1B3C2D] text-white font-mono font-bold text-xs shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 text-[#8BB69E]" />
          <span>New AI Home Design</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-2xl border border-[#10271D]/10 shadow-xs flex items-center justify-between">
        <input
          type="text"
          placeholder="Filter history by project title or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-96 bg-[#FAFBF7] border border-[#10271D]/15 rounded-xl px-4 py-2 text-xs font-mono text-[#10271D] focus:outline-none focus:border-[#2D6A4F]"
        />
        <span className="text-xs font-mono text-[#3F5A4C] font-semibold hidden sm:inline">
          Saved Projects: {filteredHistory.length}
        </span>
      </div>

      {/* History Grid */}
      {filteredHistory.length === 0 ? (
        <div className="bg-white border border-[#10271D]/15 rounded-3xl p-12 text-center space-y-4">
          <FolderKanban className="w-12 h-12 text-[#2D6A4F] mx-auto opacity-50" />
          <h3 className="text-xl font-bold font-heading">No Project Snapshots Found</h3>
          <p className="text-xs text-[#3F5A4C] font-mono max-w-md mx-auto">
            Design a house in the AI Home Designer and save your project snapshot to build your project history repository.
          </p>
          <button
            onClick={() => navigate('/app/designer')}
            className="px-6 py-3 rounded-full bg-[#2D6A4F] text-white font-mono font-bold text-xs shadow-md"
          >
            Launch AI Home Designer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHistory.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-[#10271D]/15 hover:border-[#2D6A4F]/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between transition-all group hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-[#2D6A4F]/10 text-[#2D6A4F] border border-[#2D6A4F]/20 text-[10px] font-mono font-bold uppercase">
                      {item.requirements?.architecturalStyle || 'Modern'}
                    </span>
                    <span className="text-[10px] font-mono text-[#3F5A4C] font-semibold">
                      {item.createdAt}
                    </span>
                  </div>

                  {/* Title / Inline Rename */}
                  {isEditing ? (
                    <div className="flex items-center gap-2 mb-3">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="w-full bg-[#FAFBF7] border border-[#2D6A4F] rounded-lg px-2.5 py-1 text-xs font-mono font-bold text-[#10271D]"
                      />
                      <button
                        onClick={() => handleSaveRename(item.id)}
                        className="p-1.5 rounded-lg bg-[#2D6A4F] text-white"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold font-heading text-[#10271D] group-hover:text-[#2D6A4F] transition-colors">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => handleStartRename(item.id, item.name)}
                        className="text-[#3F5A4C] hover:text-[#10271D] p-1"
                        title="Rename Project"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Location & Parameters */}
                  <div className="space-y-2 pt-3 border-t border-[#10271D]/10 font-mono text-xs text-[#3F5A4C]">
                    <div className="flex items-center gap-1.5 text-[#10271D] font-bold">
                      <MapPin className="w-3.5 h-3.5 text-[#2D6A4F]" />
                      <span>
                        {item.location.city}, {item.location.district}, {item.location.state}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Floors:</span>
                      <span className="font-bold text-[#10271D]">
                        {item.requirements?.floors || 2} Levels
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Specs:</span>
                      <span className="font-bold text-[#10271D]">
                        {item.requirements?.bedrooms || 4} Beds • {item.requirements?.bathrooms || 4} Baths
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Estimated Cost:</span>
                      <span className="font-black text-[#2D6A4F]">
                        ₹{(item.estimatedCost / 100000).toFixed(1)} Lakhs
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-[#10271D]/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => duplicateProjectInHistory(item.id)}
                      className="p-2 rounded-xl bg-[#FAFBF7] hover:bg-gray-100 border border-[#10271D]/10 text-[#3F5A4C] transition-colors"
                      title="Duplicate Snapshot"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteProjectFromHistory(item.id)}
                      className="p-2 rounded-xl bg-[#FAFBF7] hover:bg-red-50 border border-[#10271D]/10 text-red-600 transition-colors"
                      title="Delete Snapshot"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => handleOpen(item.id)}
                    className="px-4 py-2 rounded-full bg-[#10271D] hover:bg-[#1B3C2D] text-white font-mono font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
                  >
                    <span>OPEN PROJECT</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8BB69E]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default AppHistory;
