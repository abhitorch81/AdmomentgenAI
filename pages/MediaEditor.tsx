
import React, { useState, useRef } from 'react';
import { Upload, ImageIcon, Film, Loader2, Sparkles, Wand2, Search, Play, Maximize2 } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const MediaEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [editInstruction, setEditInstruction] = useState('');
  const [analysisQuery, setAnalysisQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [resultVideo, setResultVideo] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setSelectedImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideo(URL.createObjectURL(file));
      // For processing we also need the base64
      const reader = new FileReader();
      reader.onload = (ev) => (window as any).currentVideoBase64 = ev.target?.result as string;
      reader.readAsDataURL(file);
    }
  };

  const applyEdit = async () => {
    if (!selectedImage || !editInstruction) return;
    setIsProcessing(true);
    try {
      const edited = await GeminiService.editImage(selectedImage, editInstruction);
      setResultImage(edited);
    } catch (err) {
      alert("Editing failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const animateImage = async () => {
    if (!selectedImage) return;
    setIsProcessing(true);
    setResultVideo(null);
    try {
      const video = await GeminiService.animateImage(selectedImage, editInstruction || "Animate realistically");
      setResultVideo(video);
    } catch (err) {
      alert("Animation failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const analyzeVideo = async () => {
    const base64 = (window as any).currentVideoBase64;
    if (!base64 || !analysisQuery) return;
    setIsProcessing(true);
    try {
      const result = await GeminiService.analyzeVideo(base64, analysisQuery);
      setAnalysisResult(result);
    } catch (err) {
      alert("Analysis failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold font-heading mb-12">Media Lab</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Editing & Animation */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <ImageIcon className="text-blue-500" />
            <h3 className="text-2xl font-bold font-heading">Image Wizard</h3>
          </div>
          
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="relative aspect-video bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 hover:border-blue-500/50 transition-all overflow-hidden"
          >
            {selectedImage ? (
              <img src={selectedImage} alt="Preview" className="w-full h-full object-contain" />
            ) : (
              <>
                <Upload size={32} className="text-gray-600 mb-4" />
                <p className="text-gray-500 font-medium">Upload Image</p>
              </>
            )}
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={editInstruction}
              onChange={(e) => setEditInstruction(e.target.value)}
              placeholder="e.g. Add a retro filter / Remove background / Make it dynamic"
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-blue-500 transition-all"
            />
            <div className="flex gap-4">
              <button
                onClick={applyEdit}
                disabled={isProcessing || !selectedImage}
                className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
                Apply Edit
              </button>
              <button
                onClick={animateImage}
                disabled={isProcessing || !selectedImage}
                className="flex-1 py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : <Play size={20} />}
                Animate (Veo)
              </button>
            </div>
          </div>

          {resultImage && (
            <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 animate-in fade-in slide-in-from-bottom-4">
              <p className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-widest">Processed Result</p>
              <img src={resultImage} alt="Result" className="w-full rounded-2xl" />
            </div>
          )}
          
          {resultVideo && (
            <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 animate-in fade-in slide-in-from-bottom-4">
              <p className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-widest">Veo Animation</p>
              <video src={resultVideo} controls autoPlay loop className="w-full rounded-2xl" />
            </div>
          )}
        </section>

        {/* Video Intelligence */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <Film className="text-orange-500" />
            <h3 className="text-2xl font-bold font-heading">Video Insight</h3>
          </div>

          <div 
            onClick={() => videoInputRef.current?.click()}
            className="relative aspect-video bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 hover:border-orange-500/50 transition-all overflow-hidden"
          >
            {selectedVideo ? (
              <video src={selectedVideo} className="w-full h-full object-contain" />
            ) : (
              <>
                <Upload size={32} className="text-gray-600 mb-4" />
                <p className="text-gray-500 font-medium">Upload Video</p>
              </>
            )}
            <input type="file" ref={videoInputRef} onChange={handleVideoUpload} className="hidden" accept="video/mp4" />
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-5 top-5 text-gray-500" size={20} />
              <input
                type="text"
                value={analysisQuery}
                onChange={(e) => setAnalysisQuery(e.target.value)}
                placeholder="Ask Gemini Pro about this video..."
                className="w-full pl-14 pr-5 py-5 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-orange-500 transition-all"
              />
            </div>
            <button
              onClick={analyzeVideo}
              disabled={isProcessing || !selectedVideo}
              className="w-full py-5 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-orange-900/20"
            >
              {isProcessing ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
              Analyze with Gemini Pro
            </button>
          </div>

          {analysisResult && (
            <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 animate-in fade-in slide-in-from-bottom-4">
              <h4 className="font-bold mb-4 text-orange-400 font-heading">Analysis Result</h4>
              <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                {analysisResult}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MediaEditor;
