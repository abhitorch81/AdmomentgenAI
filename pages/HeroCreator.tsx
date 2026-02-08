
import React, { useState } from 'react';
import { Zap, Loader2, Sparkles, Video, Plane, RefreshCw, Smartphone, Play, Download } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const HERO_PRESETS = [
  { id: 'neon', name: 'Neon Guardian', desc: 'A cybernetic knight with glowing blue armor in a rainy Tokyo-style future.' },
  { id: 'solar', name: 'Solar Flare', desc: 'A heroine made of pure solar energy, hovering above a burning desert.' },
  { id: 'shadow', name: 'Void Weaver', desc: 'A mysterious entity cloaked in shifting smoke and dark magic.' },
  { id: 'gaea', name: 'Emerald Gaia', desc: 'A powerful nature elemental commanding vines and stone in a lost jungle.' },
];

const SHOT_STYLES = [
  { id: 'drone', name: 'Drone Sweep', icon: <Plane size={18} />, prompt: 'High-altitude drone shot, sweeping cinematic camera movement from above.' },
  { id: '360', name: '360° Rotation', icon: <RefreshCw size={18} />, prompt: 'Circular tracking shot, camera rotates 360 degrees around the subject.' },
  { id: 'action', name: 'Action Follow', icon: <Zap size={18} />, prompt: 'Dynamic tracking shot, camera follows the subject closely at high speed.' },
  { id: 'cinematic', name: 'Classic Cinematic', icon: <Video size={18} />, prompt: 'Dramatic cinematic close-up with shallow depth of field.' },
];

const HeroCreator: React.FC = () => {
  const [selectedHero, setSelectedHero] = useState(HERO_PRESETS[0]);
  const [customHero, setCustomHero] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(SHOT_STYLES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const generateHeroShort = async () => {
    setIsGenerating(true);
    setVideoUrl(null);
    setStatus('Architecting your hero...');
    
    const finalDesc = customHero || selectedHero.desc;
    
    try {
      setStatus('Generating epic 8-second vertical short...');
      const video = await GeminiService.generateHeroShot(finalDesc, selectedStyle.prompt);
      setVideoUrl(video);
    } catch (err) {
      alert("Hero generation failed. Try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-full text-xs font-bold mb-4 uppercase tracking-widest">
          <Smartphone size={14} /> Optimized for YouTube Shorts
        </div>
        <h2 className="text-4xl font-bold font-heading mb-4">Hero <span className="text-purple-500">Shorts</span></h2>
        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
          Create vertical, 8-second imaginative superhero shots with advanced camera movements using Gemini 3 and Veo.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Configuration */}
        <div className="lg:col-span-5 space-y-8">
          <section className="space-y-4">
            <h3 className="text-lg font-bold font-heading text-white/80">Select Your Hero</h3>
            <div className="grid grid-cols-2 gap-4">
              {HERO_PRESETS.map((hero) => (
                <button
                  key={hero.id}
                  onClick={() => { setSelectedHero(hero); setCustomHero(''); }}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedHero.id === hero.id && !customHero
                      ? 'bg-purple-600 border-purple-500 shadow-lg shadow-purple-900/20'
                      : 'bg-white/5 border-white/10 hover:border-purple-500/50'
                  }`}
                >
                  <p className="font-bold text-sm mb-1">{hero.name}</p>
                  <p className="text-[10px] text-white/40 leading-tight line-clamp-2">{hero.desc}</p>
                </button>
              ))}
            </div>
            
            <div className="relative">
              <textarea
                value={customHero}
                onChange={(e) => setCustomHero(e.target.value)}
                placeholder="Or describe your own imaginative superhero..."
                rows={3}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-2xl outline-none focus:border-purple-500 transition-all text-sm resize-none"
              />
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-lg font-bold font-heading text-white/80">Camera Style</h3>
            <div className="grid grid-cols-2 gap-4">
              {SHOT_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                    selectedStyle.id === style.id
                      ? 'bg-blue-600 border-blue-500'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <span className={selectedStyle.id === style.id ? 'text-white' : 'text-gray-500'}>
                    {style.icon}
                  </span>
                  <span className="font-bold text-xs">{style.name}</span>
                </button>
              ))}
            </div>
          </section>

          <button
            onClick={generateHeroShort}
            disabled={isGenerating}
            className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 text-white rounded-3xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-2xl shadow-purple-900/30"
          >
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin" />
                {status}
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Generate Hero Shot
              </>
            )}
          </button>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full max-w-[320px] aspect-[9/16] bg-black border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_-20px_rgba(139,92,246,0.3)] flex items-center justify-center">
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-cover" 
              />
            ) : isGenerating ? (
              <div className="text-center space-y-4 p-8">
                <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-purple-400 font-bold animate-pulse text-sm">Visualizing Hero...</p>
              </div>
            ) : (
              <div className="text-center p-12 space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play size={24} className="text-gray-700" />
                </div>
                <h4 className="text-gray-500 font-bold font-heading">Shorts Preview</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Your 8-second superhero short will appear here in vertical format.
                </p>
              </div>
            )}

            <div className="absolute top-6 left-6 flex flex-col gap-2">
              <div className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold text-white/70 uppercase">9:16 Ratio</div>
              <div className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold text-white/70 uppercase">Veo Fast</div>
            </div>
          </div>

          {videoUrl && (
            <div className="mt-8 flex gap-4 w-full max-w-[320px]">
              <a 
                href={videoUrl} 
                download="hero-short.mp4"
                className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all text-sm"
              >
                <Download size={18} />
                Save Short
              </a>
              <button 
                onClick={generateHeroShort}
                className="px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold transition-all"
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

export default HeroCreator;