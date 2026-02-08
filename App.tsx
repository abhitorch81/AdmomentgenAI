
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Clapperboard, 
  Layout, 
  Image as ImageIcon, 
  Wand2, 
  Sparkles, 
  Settings,
  Menu,
  X,
  PlaySquare,
  Zap,
  BookOpen,
  Search,
  Zap as HeroIcon
} from 'lucide-react';
import AdGenerator from './pages/AdGenerator';
import StoryboardEditor from './pages/StoryboardEditor';
import SuperPromptPage from './pages/SuperPrompt';
import MomentFinder from './pages/MomentFinder';
import HeroCreator from './pages/HeroCreator';
import MediaEditor from './pages/MediaEditor';
import Home from './pages/Home';
import { AppRoute } from './types';

const SidebarLink: React.FC<{ to: string; icon: React.ReactNode; label: string; active: boolean }> = ({ 
  to, icon, label, active 
}) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
        : 'hover:bg-white/5 text-gray-400 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    if (window.aistudio) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(selected);
    }
  };

  const handleOpenKeyDialog = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-[#0a0a0a] text-gray-100">
        {!hasApiKey && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md">
            <div className="bg-[#1a1a1a] p-8 rounded-3xl border border-white/10 max-w-md w-full text-center shadow-2xl">
              <div className="w-16 h-16 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Settings size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-4 font-heading">License Activation</h2>
              <p className="text-gray-400 mb-8">
                To access Gemini 3 Pro and Veo models, you must select a valid API Key from a paid GCP project.
              </p>
              <button
                onClick={handleOpenKeyDialog}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all transform hover:scale-[1.02]"
              >
                Select API Key
              </button>
              <p className="mt-4 text-xs text-gray-500">
                View billing documentation at <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-blue-400 underline">ai.google.dev/gemini-api/docs/billing</a>
              </p>
            </div>
          </div>
        )}

        <aside 
          className={`${
            isSidebarOpen ? 'w-72' : 'w-20'
          } border-r border-white/5 bg-[#0d0d0d] flex flex-col transition-all duration-300 z-50`}
        >
          <div className="p-6 flex items-center justify-between">
            {isSidebarOpen ? (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles size={18} className="text-white" />
                </div>
                <span className="font-bold text-lg font-heading tracking-tight">AD<span className="text-blue-500">MOMENT</span></span>
              </div>
            ) : (
              <Sparkles className="text-blue-500 mx-auto" />
            )}
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-white/5 rounded-md text-gray-500">
              {isSidebarOpen ? <Menu size={20} /> : <X size={20} />}
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            <SidebarLink to={AppRoute.HOME} icon={<Layout size={20}/>} label="Dashboard" active={location.hash === '#/' || location.hash === ''} />
            <SidebarLink to={AppRoute.HERO_CREATOR} icon={<HeroIcon size={20}/>} label="Hero Shorts" active={location.hash.includes('hero-creator')} />
            <SidebarLink to={AppRoute.AD_GENERATOR} icon={<PlaySquare size={20}/>} label="Ad Creator" active={location.hash.includes('ad-generator')} />
            <SidebarLink to={AppRoute.MOMENT_FINDER} icon={<Search size={20}/>} label="Moment Finder" active={location.hash.includes('moment-finder')} />
            <SidebarLink to={AppRoute.MEDIA_EDITOR} icon={<Zap size={20}/>} label="Media Lab" active={location.hash.includes('media-editor')} />
            <SidebarLink to={AppRoute.STORYBOARD} icon={<Clapperboard size={20}/>} label="Storyboards" active={location.hash.includes('storyboard')} />
            <SidebarLink to={AppRoute.SUPER_PROMPT} icon={<Wand2 size={20}/>} label="Super Prompt" active={location.hash.includes('super-prompt')} />
          </nav>

          <div className="p-4 mt-auto border-t border-white/5">
            <div className="flex items-center gap-3 px-2 py-3">
              <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">
                AI
              </div>
              {isSidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Pro Account</p>
                  <p className="text-xs text-gray-500 truncate">Gemini 3 Activated</p>
                </div>
              )}
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black">
          <Routes>
            <Route path={AppRoute.HOME} element={<Home />} />
            <Route path={AppRoute.AD_GENERATOR} element={<AdGenerator />} />
            <Route path={AppRoute.MOMENT_FINDER} element={<MomentFinder />} />
            <Route path={AppRoute.STORYBOARD} element={<StoryboardEditor />} />
            <Route path={AppRoute.HERO_CREATOR} element={<HeroCreator />} />
            <Route path={AppRoute.MEDIA_EDITOR} element={<MediaEditor />} />
            <Route path={AppRoute.SUPER_PROMPT} element={<SuperPromptPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;