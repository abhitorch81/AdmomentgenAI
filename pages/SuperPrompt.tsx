
import React, { useState } from 'react';
import { Wand2, Copy, Check, Loader2, Sparkles, BrainCircuit } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const SuperPromptPage: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [superPrompt, setSuperPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!goal) return;
    setIsGenerating(true);
    setSuperPrompt('');
    try {
      const result = await GeminiService.generateSuperPrompt(goal);
      setSuperPrompt(result);
    } catch (err) {
      alert("Failed to refine prompt.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(superPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-full flex flex-col">
      <div className="text-center mb-16">
        <div className="w-20 h-20 bg-pink-600/20 text-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-pink-500/20">
          <BrainCircuit size={40} />
        </div>
        <h2 className="text-5xl font-bold font-heading mb-6 tracking-tight">Super Prompt <span className="text-pink-500">Guide</span></h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Leverage Gemini 3 Pro's deep thinking capabilities to transform basic ideas into engineering masterpieces for any AI model.
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <Wand2 size={120} />
        </div>

        <div className="relative">
          <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Your Concept</label>
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g. A character design for a cyberpunk space pirate with a mechanical parrot..."
            rows={4}
            className="w-full px-6 py-5 bg-black/40 border border-white/10 rounded-2xl outline-none focus:border-pink-500 transition-all text-lg"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !goal}
          className="w-full py-5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all text-lg shadow-xl shadow-pink-900/30"
        >
          {isGenerating ? (
            <>
              <Loader2 className="animate-spin" size={24} />
              Gemini is Thinking...
            </>
          ) : (
            <>
              <Sparkles size={24} />
              Refine into Super Prompt
            </>
          )}
        </button>

        {isGenerating && (
          <div className="flex items-center gap-4 p-4 bg-pink-500/10 border border-pink-500/20 rounded-xl text-pink-400 animate-pulse">
            <BrainCircuit size={20} />
            <span className="text-sm font-medium">Using max thinking budget (32k tokens) for deep reasoning...</span>
          </div>
        )}

        {superPrompt && (
          <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-top-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-bold text-pink-500 uppercase tracking-widest">Master Prompt</label>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1 rounded-lg border border-white/10"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Prompt'}
              </button>
            </div>
            <div className="p-8 bg-black/60 border border-pink-500/30 rounded-3xl text-gray-200 leading-relaxed font-mono text-sm shadow-inner">
              {superPrompt}
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 opacity-60">
        <div className="p-6 border border-white/5 rounded-2xl text-center">
          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Technique</p>
          <p className="text-sm text-white">Chain of Thought</p>
        </div>
        <div className="p-6 border border-white/5 rounded-2xl text-center">
          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Capability</p>
          <p className="text-sm text-white">Gemini 3 Pro Deep</p>
        </div>
        <div className="p-6 border border-white/5 rounded-2xl text-center">
          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Maximized</p>
          <p className="text-sm text-white">Semantic Density</p>
        </div>
      </div>
    </div>
  );
};

export default SuperPromptPage;
