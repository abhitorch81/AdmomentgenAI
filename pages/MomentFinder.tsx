
import React, { useState, useRef } from 'react';
import { Upload, Search, Loader2, Sparkles, Play, ArrowRight, Video, Youtube, Globe, Info, Target } from 'lucide-react';
import { GeminiService, AdMomentSuggestion } from '../services/geminiService';

const MomentFinder: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState('');
  const [videoFile, setVideoFile] = useState<string | null>(null);
  const [isFinding, setIsFinding] = useState(false);
  const [suggestions, setSuggestions] = useState<AdMomentSuggestion[]>([]);
  const [isGeneratingAd, setIsGeneratingAd] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setVideoFile(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const findMoments = async () => {
    if (!videoUrl && !videoFile) return;
    setIsFinding(true);
    setSuggestions([]);
    try {
      const result = await GeminiService.identifyAdMoments({
        videoUrl: videoUrl || undefined,
        videoBase64: videoFile || undefined
      });
      setSuggestions(result);
    } catch (err) {
      alert("Failed to identify moments.");
    } finally {
      setIsFinding(false);
    }
  };

  const createAdFromSuggestion = async (suggestion: AdMomentSuggestion) => {
    setIsGeneratingAd(suggestion.momentDescription);
    setGeneratedVideoUrl(null);
    try {
      const video = await GeminiService.generateAdVideo(suggestion.adPrompt, "16:9");
      setGeneratedVideoUrl(video);
    } catch (err) {
      alert("Ad generation failed.");
    } finally {
      setIsGeneratingAd(null);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12">
        <h2 className="text-4xl font-bold font-heading mb-4">Ad Moment <span className="text-blue-500">Finder</span></h2>
        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
          Unlock the hidden commercial potential in any video. Gemini 3 identifies key moments and suggests world-class brand collaborations.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest">YouTube or Video URL</label>
              <div className="relative">
                <Youtube className="absolute left-4 top-4 text-gray-500" size={20} />
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="Paste URL here..."
                  className="w-full pl-12 pr-4 py-4 bg-black/40 border border-white/10 rounded-2xl outline-none focus:border-blue-500 transition-all text-sm"
                />
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-2 bg-[#121212] text-gray-500 font-bold">Or Upload Clip</span>
              </div>
            </div>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-video bg-black/40 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-all overflow-hidden"
            >
              {videoFile ? (
                <div className="text-center p-4">
                  <Video className="text-blue-500 mx-auto mb-2" size={32} />
                  <p className="text-xs text-blue-400 font-medium truncate max-w-[150px]">Video Ready</p>
                </div>
              ) : (
                <>
                  <Upload size={24} className="text-gray-600 mb-2" />
                  <p className="text-xs text-gray-500 font-bold">Upload MP4</p>
                </>
              )}
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="video/mp4" />
            </div>

            <button
              onClick={findMoments}
              disabled={isFinding || (!videoUrl && !videoFile)}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
            >
              {isFinding ? <Loader2 className="animate-spin" /> : <Search size={20} />}
              Find Ad Moments
            </button>
          </div>

          {generatedVideoUrl && (
            <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-3xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-green-400 font-heading">Success!</h4>
                <div className="px-2 py-1 bg-green-500/20 rounded-md text-[10px] text-green-400 font-bold uppercase">Veo Generation</div>
              </div>
              <video src={generatedVideoUrl} controls autoPlay loop className="w-full rounded-2xl shadow-2xl" />
              <a 
                href={generatedVideoUrl} 
                download="moment-ad.mp4"
                className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
              >
                <Upload size={14} className="rotate-180" />
                Download MP4
              </a>
            </div>
          )}
        </div>

        {/* Suggestions List */}
        <div className="lg:col-span-2 space-y-8">
          {isFinding ? (
            <div className="flex flex-col items-center justify-center py-32 text-center space-y-4 bg-white/5 rounded-[3rem] border border-white/10">
              <Loader2 size={48} className="animate-spin text-blue-500 opacity-20" />
              <div className="space-y-2">
                <h3 className="text-xl font-bold font-heading">Gemini 3 is Analyzing...</h3>
                <p className="text-gray-500 max-w-xs mx-auto text-sm">Identifying high-impact emotional beats and matching with global brands.</p>
              </div>
            </div>
          ) : suggestions.length > 0 ? (
            <div className="space-y-8">
              {suggestions.map((s, idx) => (
                <div key={idx} className="group relative bg-white/5 hover:bg-white/10 border border-white/10 p-0 rounded-[2.5rem] transition-all overflow-hidden shadow-2xl">
                  {/* Moment Identification Header */}
                  <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">Identified Moment {idx + 1}</div>
                    </div>
                    <h4 className="text-2xl font-bold font-heading text-white">{s.momentDescription}</h4>
                  </div>

                  {/* Ad Suggestion Body */}
                  <div className="p-8 flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-1 space-y-6">
                      <div className="space-y-3">
                         <div className="flex items-center gap-2 text-blue-400">
                           <Target size={18} />
                           <span className="text-sm font-bold uppercase tracking-widest">Ad Strategy & Reasoning</span>
                         </div>
                         <p className="text-gray-400 leading-relaxed text-sm">
                           {s.strategyReasoning}
                         </p>
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
                        <Sparkles size={18} className="text-blue-400" />
                        <div>
                          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Suggested Brand Partner</p>
                          <p className="text-lg font-bold text-white">{s.suggestedBrand}</p>
                        </div>
                      </div>

                      <div className="p-5 bg-black/40 border border-white/5 rounded-2xl relative">
                         <div className="absolute -top-3 left-4 px-2 py-1 bg-black text-[10px] font-bold text-gray-500 uppercase border border-white/10 rounded">Veo Ad Prompt</div>
                         <p className="text-sm text-gray-300 italic leading-relaxed">"{s.adPrompt}"</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => createAdFromSuggestion(s)}
                      disabled={isGeneratingAd !== null}
                      className="w-full md:w-auto px-10 py-8 bg-gradient-to-tr from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-3xl font-bold flex flex-col items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-2xl shadow-blue-900/40"
                    >
                      {isGeneratingAd === s.momentDescription ? (
                        <>
                          <Loader2 className="animate-spin" size={32} />
                          <span className="text-xs uppercase tracking-widest">Dreaming...</span>
                        </>
                      ) : (
                        <>
                          <Play size={32} />
                          <span className="text-xs uppercase tracking-widest text-center">Generate 8s<br/>Cinematic Ad</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 bg-white/5 rounded-[3rem] border border-white/10 border-dashed">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
                <Globe size={40} className="text-gray-700" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-heading text-gray-500">Awaiting Analysis</h3>
                <p className="text-gray-600 max-w-sm mx-auto leading-relaxed">
                  Provide a YouTube URL or a video clip. Gemini 3 Pro will identify key emotional moments and architect a tailored ad strategy.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MomentFinder;
