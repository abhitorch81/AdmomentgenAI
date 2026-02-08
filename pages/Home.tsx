
import React from 'react';
import { Link } from 'react-router-dom';
import { PlaySquare, Clapperboard, Wand2, Zap, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { AppRoute } from '../types';

const FeatureCard: React.FC<{
  to: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}> = ({ to, title, description, icon, color }) => (
  <Link to={to} className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 p-8 rounded-3xl transition-all overflow-hidden">
    <div className={`absolute -right-4 -bottom-4 w-24 h-24 opacity-10 group-hover:scale-150 transition-transform ${color}`}>
      {icon}
    </div>
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-white ${color}`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 font-heading">{title}</h3>
    <p className="text-gray-400 leading-relaxed mb-6">{description}</p>
    <div className="flex items-center text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
      Explore tool <ArrowRight size={16} className="ml-2" />
    </div>
  </Link>
);

const Home: React.FC = () => {
  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto">
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm font-medium mb-6">
          <Zap size={14} /> Powered by Gemini 3 & Veo
        </div>
        <h1 className="text-5xl lg:text-7xl font-bold font-heading mb-6 bg-gradient-to-r from-white via-white/80 to-white/40 bg-clip-text text-transparent">
          The Future of <br /> Advertisement is <span className="text-blue-500">Instant</span>.
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
          Create high-impact 8-second advertisements, stunning storyboards, and AI-powered comics with the world's most advanced generative models.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <FeatureCard 
          to={AppRoute.AD_GENERATOR}
          title="8s Moment Ad"
          description="Generate cinematic advertisements based on brand choice and specific moments."
          icon={<PlaySquare size={24} />}
          color="bg-blue-600"
        />
        <FeatureCard 
          to={AppRoute.STORYBOARD}
          title="Storyboards & Comics"
          description="Sketch your ideas instantly or transform them into multi-panel comic stories."
          icon={<Clapperboard size={24} />}
          color="bg-purple-600"
        />
        <FeatureCard 
          to={AppRoute.MEDIA_EDITOR}
          title="Media Lab"
          description="Edit images, add retro filters, analyze videos, and animate photos with Veo."
          icon={<Zap size={24} />}
          color="bg-orange-600"
        />
        <FeatureCard 
          to={AppRoute.SUPER_PROMPT}
          title="Super Prompt Guide"
          description="Use Gemini 3 Thinking Mode to craft the ultimate prompt for any creative task."
          icon={<Wand2 size={24} />}
          color="bg-pink-600"
        />
      </div>

      <section className="mt-20 p-12 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-20">
          <Sparkles size={120} />
        </div>
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl font-bold font-heading mb-6">Built for Professionals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-400">
            <div className="flex gap-4">
              <div className="text-blue-400 mt-1"><Zap size={20} /></div>
              <p><strong className="text-white block">Gemini 3 Pro</strong> Complex reasoning and ultra-high quality image generation up to 4K resolution.</p>
            </div>
            <div className="flex gap-4">
              <div className="text-blue-400 mt-1"><Zap size={20} /></div>
              <p><strong className="text-white block">Veo Video</strong> State-of-the-art cinematic 1080p video generations from text or image.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
