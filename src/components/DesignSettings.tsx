import React from 'react';
import { Palette, Layout, Type, Sparkles, Check, Info } from 'lucide-react';

export interface ThemePreset {
  id: string;
  name: string;
  primary: string; // Gradient or solid color
  secondary: string;
  cardBg: string;
  bodyBg: string;
  accentText: string;
  headingColor: string;
  badgeBg: string;
  badgeText: string;
  borderStyle: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'emerald-digital',
    name: 'Emerald Digital (Eco-Tech)',
    primary: 'from-emerald-500 to-teal-600',
    secondary: 'teal',
    cardBg: 'bg-white',
    bodyBg: 'bg-slate-50',
    accentText: 'text-emerald-600',
    headingColor: 'text-slate-900',
    badgeBg: 'bg-emerald-50 border-emerald-100',
    badgeText: 'text-emerald-700',
    borderStyle: 'border-slate-100'
  },
  {
    id: 'royal-sapphire',
    name: 'Royal Sapphire (Executive)',
    primary: 'from-blue-600 to-indigo-800',
    secondary: 'indigo',
    cardBg: 'bg-white',
    bodyBg: 'bg-slate-50',
    accentText: 'text-indigo-600',
    headingColor: 'text-slate-900',
    badgeBg: 'bg-indigo-50 border-indigo-100',
    badgeText: 'text-indigo-700',
    borderStyle: 'border-slate-100'
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral (Warm Creative)',
    primary: 'from-rose-500 to-orange-500',
    secondary: 'rose',
    cardBg: 'bg-white',
    bodyBg: 'bg-amber-50/20',
    accentText: 'text-rose-600',
    headingColor: 'text-slate-900',
    badgeBg: 'bg-rose-50 border-rose-100',
    badgeText: 'text-rose-700',
    borderStyle: 'border-slate-100'
  },
  {
    id: 'charcoal-obsidian',
    name: 'Obsidian Dark (Sleek Tech)',
    primary: 'from-sky-400 to-blue-500',
    secondary: 'sky',
    cardBg: 'bg-slate-900 border-slate-800',
    bodyBg: 'bg-slate-950',
    accentText: 'text-sky-400',
    headingColor: 'text-white',
    badgeBg: 'bg-sky-950/50 border-sky-900/50',
    badgeText: 'text-sky-400',
    borderStyle: 'border-slate-800'
  },
  {
    id: 'swiss-minimal',
    name: 'Swiss Minimalist (Modernist)',
    primary: 'from-slate-800 to-slate-950',
    secondary: 'slate',
    cardBg: 'bg-white',
    bodyBg: 'bg-slate-50',
    accentText: 'text-slate-800',
    headingColor: 'text-slate-900',
    badgeBg: 'bg-slate-100 border-slate-200',
    badgeText: 'text-slate-800',
    borderStyle: 'border-slate-200'
  }
];

export interface DesignConfig {
  themeId: string;
  layout: 'sidebar' | 'columns-equal' | 'clean-minimal';
  fontFamily: 'sans' | 'display' | 'mono';
  showTimelineDots: boolean;
}

interface DesignSettingsProps {
  config: DesignConfig;
  onChange: (newConfig: DesignConfig) => void;
}

export default function DesignSettings({ config, onChange }: DesignSettingsProps) {
  const activeTheme = THEME_PRESETS.find(t => t.id === config.themeId) || THEME_PRESETS[0];

  const updateConfig = (key: keyof DesignConfig, value: any) => {
    onChange({
      ...config,
      [key]: value
    });
  };

  return (
    <div className="bg-white border border-slate-150 rounded-3xl p-5 md:p-6 shadow-xs relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-indigo-600" />
      
      <div className="flex items-center gap-2 mb-4">
        <Palette className="w-5 h-5 text-indigo-600" />
        <h3 className="font-display font-bold text-base text-slate-900">Custom Design Engine</h3>
        <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full ml-auto uppercase tracking-wide">
          Real-time updates
        </span>
      </div>

      <p className="text-xs text-slate-500 mb-5 leading-relaxed">
        Personalize Lam Roza's professional resume layout, typographic scale, and visual identity instantly below. Any change you make will update the print-preview automatically.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Color Themes */}
        <div className="space-y-3">
          <label className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-1">
            <Palette className="w-3.5 h-3.5" /> Color Accent Themes
          </label>
          <div className="space-y-2">
            {THEME_PRESETS.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => updateConfig('themeId', theme.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  config.themeId === theme.id 
                    ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                    : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-tr ${theme.primary} shadow-inner shrink-0`} />
                  <span>{theme.name.split(' (')[0]}</span>
                </div>
                {config.themeId === theme.id && <Check className="w-3.5 h-3.5 text-indigo-600" />}
              </button>
            ))}
          </div>
        </div>

        {/* Layout structures */}
        <div className="space-y-3">
          <label className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-1">
            <Layout className="w-3.5 h-3.5" /> Structural Layouts
          </label>
          <div className="space-y-2">
            {/* Sidebar */}
            <button
              type="button"
              onClick={() => updateConfig('layout', 'sidebar')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                config.layout === 'sidebar' 
                  ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                  : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="font-bold">Classic Sidebar</p>
                <p className="text-[10px] text-slate-400 font-normal mt-0.5">Left-side bio, right-side details</p>
              </div>
              {config.layout === 'sidebar' && <Check className="w-3.5 h-3.5 text-indigo-600" />}
            </button>

            {/* Split Equal */}
            <button
              type="button"
              onClick={() => updateConfig('layout', 'columns-equal')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                config.layout === 'columns-equal' 
                  ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                  : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="font-bold">Symmetrical Columns</p>
                <p className="text-[10px] text-slate-400 font-normal mt-0.5">Balanced dual columns layout</p>
              </div>
              {config.layout === 'columns-equal' && <Check className="w-3.5 h-3.5 text-indigo-600 animate-scale-up" />}
            </button>

            {/* Clean minimal */}
            <button
              type="button"
              onClick={() => updateConfig('layout', 'clean-minimal')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                config.layout === 'clean-minimal' 
                  ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                  : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="font-bold">Clean Minimalist Stack</p>
                <p className="text-[10px] text-slate-400 font-normal mt-0.5">Vertical flow with full-width sections</p>
              </div>
              {config.layout === 'clean-minimal' && <Check className="w-3.5 h-3.5 text-indigo-600" />}
            </button>
          </div>
        </div>

        {/* Typography settings */}
        <div className="space-y-3">
          <label className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-1">
            <Type className="w-3.5 h-3.5" /> Typographic Scale
          </label>
          <div className="space-y-2">
            {/* Sans font */}
            <button
              type="button"
              onClick={() => updateConfig('fontFamily', 'sans')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer font-sans ${
                config.fontFamily === 'sans' 
                  ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                  : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="font-bold">Swiss Sans-Serif (Inter)</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Clean, highly legible corporate standard</p>
              </div>
              {config.fontFamily === 'sans' && <Check className="w-3.5 h-3.5 text-indigo-600" />}
            </button>

            {/* Display font */}
            <button
              type="button"
              onClick={() => updateConfig('fontFamily', 'display')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer font-display ${
                config.fontFamily === 'display' 
                  ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                  : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="font-bold">Space Grotesk (Tech-Forward)</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans font-normal font-sans">Bold modern geometric presentation</p>
              </div>
              {config.fontFamily === 'display' && <Check className="w-3.5 h-3.5 text-indigo-600" />}
            </button>

            {/* Mono font */}
            <button
              type="button"
              onClick={() => updateConfig('fontFamily', 'mono')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer font-mono ${
                config.fontFamily === 'mono' 
                  ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900 ring-2 ring-indigo-600/15' 
                  : 'border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <p className="font-bold">JetBrains Mono (Digital Developer)</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans font-normal">Sleek, tech-centric digital look</p>
              </div>
              {config.fontFamily === 'mono' && <Check className="w-3.5 h-3.5 text-indigo-600" />}
            </button>
          </div>
        </div>

      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={config.showTimelineDots}
            onChange={(e) => updateConfig('showTimelineDots', e.target.checked)}
            className="w-4 h-4 text-indigo-600 border-slate-300 rounded-sm focus:ring-indigo-500 accent-indigo-600"
          />
          Show decorative timeline dots & connect-lines
        </label>
        <span className="text-[10px] text-slate-400 flex items-center gap-1">
          <Info className="w-3.5 h-3.5" /> Pro-tip: Obsidian Dark theme is stunning in full screen!
        </span>
      </div>
    </div>
  );
}
