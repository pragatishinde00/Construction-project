import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, X, Sparkles, MessageSquare } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose }) => {
  const { project, estimatedCost } = useProject();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiSpeechResponse, setAiSpeechResponse] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTranscript('Listening for your construction question...');
      setAiSpeechResponse(null);
    }
  }, [isOpen]);

  const handleStartListening = () => {
    setIsListening(true);
    setTranscript('Listening... "How can I reduce my steel cost?"');

    setTimeout(() => {
      setTranscript('How can I optimize my construction budget for Dream Villa?');
      setIsListening(false);
      handleGenerateVoiceAnswer();
    }, 3000);
  };

  const handleGenerateVoiceAnswer = () => {
    const answer = `Based on your ${project.plotSize} sq.ft villa parameters in ${project.location.city}, switching to Fly-Ash Eco Bricks and trimming 0.3 meters of unutilized corridor width will lower your ₹${(estimatedCost / 100000).toFixed(1)} Lakh estimate by approximately ₹3.45 Lakhs while saving 2.1 tons of carbon emissions.`;
    setAiSpeechResponse(answer);
    speakText(answer);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#10271D] text-white border border-[#2D6A4F]/40 shadow-2xl space-y-6"
        >
          {/* Close button */}
          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#2D6A4F] text-[#8BB69E]">
              <Sparkles className="w-6 h-6 animate-spin" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8BB69E]">
                REAL-TIME VOICE CO-PILOT
              </span>
              <h3 className="text-xl font-bold font-heading">AI Construction Voice Agent</h3>
            </div>
          </div>

          {/* Animated Waveform Visualization */}
          <div className="py-8 flex flex-col items-center justify-center bg-black/30 rounded-2xl border border-white/10">
            <div className="flex items-center justify-center gap-1.5 h-16 mb-4">
              {[12, 28, 45, 18, 35, 52, 22, 40, 15, 30].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isListening || isSpeaking ? [h, h * 1.6, h * 0.4, h] : 10,
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.8,
                    delay: i * 0.08,
                  }}
                  className={`w-1.5 rounded-full ${
                    isListening ? 'bg-amber-400' : isSpeaking ? 'bg-[#8BB69E]' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            <p className="text-xs font-mono text-center text-white/80 max-w-xs px-4">
              {transcript}
            </p>
          </div>

          {/* AI Response Display */}
          {aiSpeechResponse && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-white/05 border border-[#2D6A4F]/30 text-xs font-sans text-white/90 leading-relaxed space-y-2"
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#8BB69E]">
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  NEXBUILD AI VOICE RESPONSE
                </span>
                {isSpeaking && (
                  <span className="flex items-center gap-1 text-emerald-400 animate-pulse">
                    <Volume2 className="w-3.5 h-3.5" />
                    SPEAKING...
                  </span>
                )}
              </div>
              <p>{aiSpeechResponse}</p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 pt-2">
            {!isListening ? (
              <button
                onClick={handleStartListening}
                className="px-6 py-3 rounded-full bg-[#2D6A4F] hover:bg-[#234735] text-white font-mono font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer hover:scale-105"
              >
                <Mic className="w-4 h-4 text-[#8BB69E]" />
                <span>Tap to Speak Question</span>
              </button>
            ) : (
              <button
                onClick={() => setIsListening(false)}
                className="px-6 py-3 rounded-full bg-red-600/80 hover:bg-red-700 text-white font-mono font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer animate-pulse"
              >
                <MicOff className="w-4 h-4" />
                <span>Stop Recording</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VoiceAssistantModal;
