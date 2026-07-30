import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, RefreshCw } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';
import { askAiCopilot } from '../../ai/aiService/geminiClient';

interface AiCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  mode?: string;
}

const SAMPLE_PROMPTS = [
  "Why is my estimate this high?",
  "How can I save ₹2 lakh without reducing area?",
  "What happens if I add another floor?",
  "Which material should I replace first?",
  "Why is my timeline 11 months?",
];

export const AiCopilotDrawer: React.FC<AiCopilotDrawerProps> = ({ isOpen, onClose }) => {
  const { project, estimatedCost, durationMonths, appliedSavings, confidenceResult } = useProject();

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello! I am your NexBuild AI Construction Advisor. I'm connected directly to your ${project.name} context (${project.plotSize} sq.ft, ${project.floors} floors in ${project.location.city}, ${project.location.state}). How can I help optimize your build?`,
      timestamp: 'Just now',
    },
  ]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || loading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setLoading(true);

    try {
      const copilotRes = await askAiCopilot(query, {
        name: project.name,
        location: `${project.location.city}, ${project.location.district}, ${project.location.state}`,
        plotSize: project.plotSize,
        floors: project.floors,
        bedrooms: project.bedrooms,
        bathrooms: project.bathrooms,
        targetBudget: project.targetBudget,
        estimatedCost,
        durationMonths,
        appliedSavings,
        quality: project.quality,
      });

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: copilotRes.text,
        mode: copilotRes.isDemoMode ? 'DEMO MODE / AI OFFLINE' : 'LIVE GEMINI AI',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'Encountered an issue retrieving AI response.',
          mode: 'DEMO MODE / AI OFFLINE',
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
          />

          {/* Slide-over Drawer Container */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-screen w-full sm:w-[480px] bg-white border-l border-[#10271D]/15 shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-[#10271D]/10 bg-[#FAFBF7] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#10271D] text-white flex items-center justify-center font-bold">
                  <Bot className="w-5 h-5 text-[#8BB69E]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-extrabold text-sm text-[#10271D]">
                      NEXBUILD AI COPILOT
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[#2D6A4F]/10 text-[#2D6A4F] border border-[#2D6A4F]/20">
                      LIVE CONTEXT
                    </span>
                  </div>
                  <div className="text-[10px] text-[#3F5A4C] font-mono mt-0.5">
                    {project.name} • {project.plotSize} sq.ft • ₹{(estimatedCost / 100000).toFixed(1)}L
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-gray-400 hover:text-[#10271D] hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs font-mono">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-[#2D6A4F] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] p-3.5 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-[#10271D] text-white rounded-tr-none'
                        : 'bg-[#FAFBF7] text-[#10271D] border border-[#10271D]/10 rounded-tl-none'
                    }`}
                  >
                    {msg.sender === 'ai' && msg.mode && (
                      <div className="mb-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                            msg.mode.includes('DEMO')
                              ? 'bg-amber-500/20 text-amber-800 border border-amber-400/40'
                              : 'bg-emerald-500/20 text-emerald-800 border border-emerald-400/40'
                          }`}
                        >
                          {msg.mode}
                        </span>
                      </div>
                    )}
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    <div
                      className={`text-[9px] mt-1.5 text-right opacity-60 ${
                        msg.sender === 'user' ? 'text-white' : 'text-[#3F5A4C]'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-[#FAFBF7] border border-[#10271D]/15 text-[#10271D] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                      YOU
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs font-mono text-[#2D6A4F] font-bold py-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#2D6A4F]" />
                  <span>NexBuild AI is analyzing project metrics...</span>
                </div>
              )}
            </div>

            {/* Suggested Prompts & Chat Input */}
            <div className="p-4 border-t border-[#10271D]/10 bg-[#FAFBF7] space-y-3">
              {/* Sample Prompt Pills */}
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar text-[10px] font-mono">
                {SAMPLE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    disabled={loading}
                    className="px-3 py-1.5 rounded-full bg-white border border-[#10271D]/15 text-[#10271D] hover:bg-[#10271D] hover:text-white transition-colors shrink-0 font-semibold disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask NexBuild AI about budget, materials, or timeline..."
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  disabled={loading}
                  className="flex-1 bg-white border border-[#10271D]/15 rounded-xl px-3.5 py-2.5 text-xs text-[#10271D] placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] font-mono"
                />
                <button
                  type="submit"
                  disabled={!inputQuery.trim() || loading}
                  className="w-10 h-10 rounded-xl bg-[#2D6A4F] hover:bg-[#234735] text-white flex items-center justify-center disabled:opacity-40 transition-all shrink-0 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <div className="text-[9px] text-center font-mono text-[#3F5A4C]">
                {confidenceResult.explanation}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default AiCopilotDrawer;
