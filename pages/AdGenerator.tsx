
import React, { useState } from 'react';
import { Play, Loader2, Sparkles, Send, Download, RefreshCw, Layers, PlaySquare } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const AdGenerator: React.FC = () => {
  const [brand, setBrand] = useState('');
  const [moment, setMoment] = useState('');
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [statusText, setStatusText] = useState('');

  const generateAd = async () => {
    if (!brand || !moment) return;
    setIsGenerating(true);
    setVideoUrl(null);
    setStatusText('Analyzing brand values...');
    
    try {
      // 1. Refine the prompt using Gemini Flash for speed
      const refinedPrompt = await GeminiService.getQuickHint(
        `Create a cinematic 8-second video prompt for a ${brand} advertisement focused on the moment: ${moment}. Ensure it feels high-end and focuses on the emotional core.`
      );
      
      setStatusText('Generating cinematic 8-second video with Veo...');
      const video = await GeminiService.generateAdVideo(refinedPrompt, aspectRatio);
      setVideoUrl(video);
    } catch (err) {
      console.error(err);
      alert('Generation failed. Please check your API key and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Controls */}
        <div className="w-full md:w-1/3 space-y-8">
          <div>
            <h2 className="text-3xl font-bold font-heading mb-2">Ad Moment</h2>
            <p className="text-gray-400">Create emotional 8-second brand commercials instantly.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Brand Name</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Luminar Watches"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Specific Moment</label>
              <textarea
                value={moment}
                onChange={(e) => setMoment(e.target.value)}
                placeholder="e.g. A solitary sunrise over a fog-filled valley, emphasizing timelessness."
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Aspect Ratio</label>
              <div className="flex gap-4">
                <button
                  onClick={() => setAspectRatio("16:9")}
                  className={`flex-1 py-3 rounded-xl border transition-all ${
                    aspectRatio === "16:9" 
                      ? 'bg-blue-600 border-blue-500 text-white' 
                      : 'bg-white/5 border-white/10 text-gray-400'
                  }`}
                >
                  Landscape (16:9)
                </button>
                <button
                  onClick={() => setAspectRatio("9:16")}
                  className={`flex-1 py-3 rounded-xl border transition-all ${
                    aspectRatio === "9:16" 
                      ? 'bg-blue-600 border-blue-500 text-white' 
                      : 'bg-white/5 border-white/10 text-gray-400'
                  }`}
                >
                  Portrait (9:16)
                </button>
              </div>
            </div>

            <button
              onClick={generateAd}
              disabled={isGenerating || !brand || !moment}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-900/20"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Generating Video...
                </>
              ) : (
                <>
                  <Play size={20} />
                  Generate 8s Ad
                </>
              )}
            </button>
          </div>

          {isGenerating && (
            <div className="p-4 bg-blue-600/10 border border-blue-500/20 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <RefreshCw className="animate-spin text-blue-400" size={16} />
                <span className="text-sm font-medium text-blue-400">{statusText}</span>
              </div>
              <p className="text-xs text-gray-500">Video generation typically takes 1-2 minutes. Stay with us!</p>
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="flex-1 flex flex-col">
          <div className="relative aspect-video bg-black rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl flex items-center justify-center">
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className={`w-full h-full ${aspectRatio === "9:16" ? 'object-contain' : 'object-cover'}`} 
              />
            ) : isGenerating ? (
              <div className="text-center space-y-4">
                <Loader2 size={48} className="animate-spin mx-auto text-blue-500 opacity-20" />
                <p className="text-gray-600 animate-pulse">Dreaming up your commercial...</p>
              </div>
            ) : (
              <div className="text-center space-y-4 p-12">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <PlaySquare size={40} className="text-gray-700" />
                </div>
                <h3 className="text-xl font-medium text-gray-500 font-heading">Preview Canvas</h3>
                <p className="text-gray-600 max-w-sm">
                  Your generated 8-second advertisement will appear here. Choose a brand and moment to begin.
                </p>
              </div>
            )}

            {/* Overlay indicators */}
            <div className="absolute top-6 left-6 flex gap-2">
              <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest text-white/70 border border-white/10 font-bold">
                8s Length
              </div>
              <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest text-white/70 border border-white/10 font-bold">
                Veo Fast
              </div>
            </div>
          </div>

          {videoUrl && (
            <div className="mt-8 flex gap-4">
              <a 
                href={videoUrl} 
                download="ad-moment.mp4"
                className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Download size={20} />
                Download MP4
              </a>
              <button 
                onClick={generateAd}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all"
              >
                Re-roll
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdGenerator;
