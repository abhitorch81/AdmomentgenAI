

export interface AdProject {
  id: string;
  brandName: string;
  moment: string;
  targetAudience: string;
  style: string;
  storyboard: StoryboardPanel[];
  generatedVideoUrl?: string;
  status: 'draft' | 'generating' | 'completed' | 'failed';
}

export interface StoryboardPanel {
  id: string;
  description: string;
  imageUrl?: string;
  isGenerating: boolean;
}

export interface ComicPage {
  id: string;
  panels: StoryboardPanel[];
  title: string;
}

export enum AppRoute {
  HOME = '/',
  AD_GENERATOR = '/ad-generator',
  STORYBOARD = '/storyboard',
  COMICS = '/comics',
  HERO_CREATOR = '/hero-creator',
  SUPER_PROMPT = '/super-prompt',
  MOMENT_FINDER = '/moment-finder',
  MEDIA_EDITOR = '/media-editor'
}