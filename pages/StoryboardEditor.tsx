
import React, { useState } from 'react';
import { Plus, Trash2, Wand2, Image as ImageIcon, Loader2, Sparkles, BookOpen, Download } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { StoryboardPanel } from '../types';

const StoryboardEditor: React.FC = () => {
  const [panels, setPanels] = useState<StoryboardPanel[]>([
    { id: '1', description: '', isGenerating: false }
  ]);
  const [mode, setMode] = useState<'sketch' | 'comic'>('sketch');

  const addPanel = () => {
    setPanels([...panels, { id: Date.now().toString(), description: '', isGenerating: false }]);
  };

  const removePanel = (id: string) => {
    setPanels(panels.filter(p => p.id !== id));
  };

  const updatePanelDescription = (id: string, desc: string) => {
    setPanels(panels.map(p => p.id === id ? { ...p, description: desc } : p));
  };

  const generatePanelImage = async (id: string) => {
    const panel = panels.find(p => p.id === id);
    if (!panel || !panel.description) return;

    setPanels(panels.map(p => p.id === id ? { ...p, isGenerating: true } : p));
    
    try {
      let imageUrl = '';
      if (mode === 'sketch') {
        imageUrl = await GeminiService.generateSketch(panel.description);
      } else {
        // High quality comic style for comics mode
        imageUrl = await GeminiService.generateHighResImage(
          `${panel.description}, comic book style, highly detailed, vibrant colors, clean lineart`, 
          "1K"
        );
      }
      setPanels(panels.map(p => p.id === id ? { ...p, imageUrl, isGenerating: false } : p));
    } catch (err) {
      console.error(err);
      setPanels(panels.map(p => p.id === id ? { ...p, isGenerating: false } : p));
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-4xl font-bold font-heading mb-2">Creative Flow</h2>
          <p className="text-gray-400">Sketch storyboards or build vibrant comics with Gemini 3.</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
          <button 
            onClick={() => setMode('sketch')}
            className={`px-6 py-2 rounded-xl transition-all flex items-center gap-2 ${mode === 'sketch' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Sparkles size={16} /> Sketches
          </button>
          <button 
            onClick={() => setMode('comic')}
            className={`px-6 py-2 rounded-xl transition-all flex items-center gap-2 ${mode === 'comic' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <BookOpen size={16} /> Comics
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {panels.map((panel, idx) => (
          <div key={panel.id} className="group flex flex-col bg-white/5 rounded-3xl border border-white/10 overflow-hidden hover:border-white/20 transition-all">
            <div className="relative aspect-square bg-black/40 flex items-center justify-center overflow-hidden">
              {panel.imageUrl ? (
                <img src={panel.imageUrl} alt="Panel" className="w-full h-full object-cover" />
              ) : panel.isGenerating ? (
                <div className="text-center">
                  <Loader2 size={32} className="animate-spin text-blue-500 mb-2 mx-auto" />
                  <p className="text-xs text-gray-500">Creating art...</p>
                </div>
              ) : (
                <ImageIcon size={48} className="text-gray-800" />
              )}
              
              <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-xs font-bold border border-white/10">
                {idx + 1}
              </div>

              {panel.imageUrl && (
                <button 
                  onClick={() => generatePanelImage(panel.id)}
                  className="absolute bottom-4 right-4 p-2 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-lg border border-white/10 transition-all text-white"
                >
                  <RefreshCw size={16} />
                </button>
              )}
            </div>

            <div className="p-6 space-y-4">
              <textarea
                value={panel.description}
                onChange={(e) => updatePanelDescription(panel.id, e.target.value)}
                placeholder="Describe this scene..."
                rows={3}
                className="w-full bg-transparent border-none text-sm text-gray-300 placeholder:text-gray-600 outline-none resize-none"
              />
              <div className="flex items-center gap-2">
                <button
                  onClick={() => generatePanelImage(panel.id)}
                  disabled={panel.isGenerating || !panel.description}
                  className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Wand2 size={14} />
                  {panel.imageUrl ? 'Regenerate' : 'Generate Art'}
                </button>
                <button
                  onClick={() => removePanel(panel.id)}
                  className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addPanel}
          className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-3xl aspect-square hover:bg-white/5 hover:border-white/20 transition-all group"
        >
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus size={32} className="text-gray-600" />
          </div>
          <p className="font-bold text-gray-500">Add Panel</p>
        </button>
      </div>
    </div>
  );
};

const RefreshCw: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
);

export default StoryboardEditor;
