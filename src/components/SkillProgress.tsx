import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillItem } from '../types';
import { 
  Trophy, Settings, Users, Plus, Trash2, 
  HelpCircle, X, Bookmark, Sparkles, Star, Award, Check
} from 'lucide-react';
import { THEME_PRESETS } from './DesignSettings';

interface SkillProgressProps {
  skills: SkillItem[];
  isEditing: boolean;
  onUpdate: (updatedSkill: SkillItem) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  themeId?: string;
}

export default function SkillProgress({ 
  skills = [], 
  isEditing, 
  onUpdate, 
  onDelete, 
  onAdd, 
  themeId 
}: SkillProgressProps) {
  const activeTheme = THEME_PRESETS.find(t => t.id === themeId) || THEME_PRESETS[0];
  const isDark = activeTheme.id === 'charcoal-obsidian';

  // State to track which skill is clicked/selected for the detailed info panel pop-up
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const getCategoryDetails = (category: string) => {
    switch (category) {
      case 'core':
        return {
          icon: <Trophy className="w-4 h-4 text-amber-500" />,
          label: 'Core / Economic & Analytical',
          pillColor: 'bg-amber-500 hover:bg-amber-600 text-white',
          badgeColor: 'text-amber-600 dark:text-amber-400 bg-amber-50/70 dark:bg-amber-950/30 border-amber-100/80 dark:border-amber-900/30'
        };
      case 'technical':
        return {
          icon: <Settings className="w-4.5 h-4.5 text-blue-500" />,
          label: 'Technical / Digital Tools',
          // Matches the beautiful royal blue pills in the picture perfectly
          pillColor: 'bg-blue-600 hover:bg-blue-700 text-white',
          badgeColor: 'text-blue-600 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/30 border-blue-100/80 dark:border-blue-900/30'
        };
      case 'interpersonal':
      default:
        return {
          icon: <Users className="w-4 h-4 text-emerald-500" />,
          label: 'Interpersonal & Relations',
          pillColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          badgeColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-100/80 dark:border-emerald-900/30'
        };
    }
  };

  // Group skills by category to render structured sections
  const groupSkillsByCategory = () => {
    const grouped: Record<'technical' | 'core' | 'interpersonal', SkillItem[]> = {
      technical: [],
      core: [],
      interpersonal: []
    };

    skills.forEach(skill => {
      if (skill.category === 'core' || skill.category === 'technical' || skill.category === 'interpersonal') {
        grouped[skill.category].push(skill);
      } else {
        grouped.interpersonal.push(skill);
      }
    });

    return grouped;
  };

  const groupedSkills = groupSkillsByCategory();

  const handleAddNewSkill = () => {
    // Generate a temporary unique ID
    const tempId = 'skill_' + Date.now();
    // Create new skill template
    const newSkill: SkillItem = {
      id: tempId,
      name: 'New Custom Skill',
      level: 80,
      category: 'technical',
      description: 'A newly added core competency. Click edit mode to customize its name, slider percentage, category, and description text.'
    };
    onAdd();
    // Directly open the pop-up modal for this brand new skill
    setSelectedSkill(newSkill);
  };

  // Safe handler to update skill both locally for the popup state and upstream
  const handleLocalSkillUpdate = (updated: SkillItem) => {
    setSelectedSkill(updated);
    onUpdate(updated);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* SCREEN VIEW (HIDDEN IN PRINT) */}
      <div className="no-print space-y-6">
        
        {/* SKILLS HEADER WITH BOOKMARK ACCENT (MATCHES UPLOADED PHOTO STYLE) */}
        <div className="flex items-center justify-between border-b border-dashed dark:border-slate-800 border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400`}>
              <Bookmark className="w-5.5 h-5.5 fill-current" />
            </div>
            <div>
              <h3 className={`text-xl sm:text-2xl font-black font-display tracking-tight flex items-center gap-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Skills
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-1`}>
                Click any skill pill to view complete competency information & practical meanings.
              </p>
            </div>
          </div>

          {isEditing && (
            <button
              onClick={handleAddNewSkill}
              className={`text-xs font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-dashed transition-all cursor-pointer active:scale-95 ${
                isDark 
                  ? 'border-slate-800 hover:border-slate-700 bg-slate-900/30 text-slate-300 hover:text-sky-400' 
                  : 'border-slate-250 hover:border-slate-350 bg-slate-50 text-slate-600 hover:text-blue-600 shadow-2xs'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Custom Skill</span>
            </button>
          )}
        </div>

        {/* INTERACTIVE COMPREHENSIVE LETTER HUB & PILL CLOUD (MATCHES PHOTO LAYOUT) */}
        <div className="space-y-8">
          
          {/* CATEGORIES GRID */}
          <div className="space-y-8">
            {(['technical', 'core', 'interpersonal'] as const).map(catKey => {
              const categorySkills = groupedSkills[catKey];
              if (categorySkills.length === 0) return null;
              
              const catDetails = getCategoryDetails(catKey);

              return (
                <div key={catKey} className="space-y-3">
                  {/* Category Title Heading */}
                  <h4 className={`text-sm sm:text-base font-extrabold tracking-tight ${isDark ? 'text-slate-200' : 'text-slate-800'} flex items-center gap-2`}>
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                    {catDetails.label}
                  </h4>

                  {/* Bubble Pills list (matches exact design of HTML, CSS, JS pill buttons in photo) */}
                  <div className="flex flex-wrap gap-2.5">
                    {categorySkills.map(skill => {
                      // Dynamically choose style based on active design preset or fallback to perfect blue pill
                      let pillBgClass = 'bg-blue-600 hover:bg-blue-700 text-white';
                      if (themeId === 'emerald-digital') {
                        pillBgClass = 'bg-emerald-600 hover:bg-emerald-700 text-white';
                      } else if (themeId === 'sunset-coral') {
                        pillBgClass = 'bg-rose-500 hover:bg-rose-600 text-white';
                      } else if (themeId === 'charcoal-obsidian') {
                        pillBgClass = 'bg-sky-600 hover:bg-sky-500 text-white';
                      } else if (themeId === 'swiss-minimal') {
                        pillBgClass = 'bg-slate-800 hover:bg-slate-900 text-white';
                      }

                      return (
                        <motion.button
                          key={skill.id}
                          onClick={() => setSelectedSkill(skill)}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className={`rounded-full px-4.5 py-2 font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all select-none cursor-pointer border border-transparent duration-200 ${pillBgClass}`}
                        >
                          {skill.name}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* HIGH-FIDELITY MODAL OVERLAY: DETAILED SKILL POPUP PANEL */}
        <AnimatePresence>
          {selectedSkill && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Animated Glass Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSkill(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
              />

              {/* Popup Dialog Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className={`relative w-full max-w-md ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                } border rounded-3xl shadow-2xl overflow-hidden p-6 md:p-7 z-10`}
              >
                {/* Close Button Header Icon */}
                <button
                  onClick={() => setSelectedSkill(null)}
                  className={`absolute top-4 right-4 p-1.5 rounded-full transition-all cursor-pointer ${
                    isDark ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-100' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                  }`}
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* POPUP INFORMATION CONTENT */}
                <div className="space-y-5">
                  
                  {/* Category Accent Badge */}
                  <div className="flex items-center gap-2">
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      getCategoryDetails(selectedSkill.category).badgeColor
                    }`}>
                      {getCategoryDetails(selectedSkill.category).icon}
                      <span>{getCategoryDetails(selectedSkill.category).label}</span>
                    </span>
                  </div>

                  {/* Skill Title Header */}
                  {isEditing ? (
                    <div className="space-y-1 mt-1">
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Skill Name</label>
                      <input
                        type="text"
                        value={selectedSkill.name}
                        onChange={(e) => handleLocalSkillUpdate({ ...selectedSkill, name: e.target.value })}
                        className={`w-full text-sm font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                          isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-250 text-slate-800'
                        }`}
                        placeholder="Skill Name (e.g. Graphic Design)"
                      />
                    </div>
                  ) : (
                    <h3 className={`font-display font-black text-xl sm:text-2xl tracking-tight leading-tight pr-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {selectedSkill.name}
                    </h3>
                  )}

                  {/* Competency Meter Slider / Progress Bar */}
                  <div className="space-y-2 py-1">
                    <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-500">
                      <span>Core Competency</span>
                      <span className={`text-sm ${activeTheme.accentText}`}>{selectedSkill.level}%</span>
                    </div>

                    {isEditing ? (
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={selectedSkill.level}
                          onChange={(e) => handleLocalSkillUpdate({ ...selectedSkill, level: parseInt(e.target.value) })}
                          className="w-full accent-blue-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                        />
                        <span className={`text-xs font-mono font-bold rounded-lg px-2 py-1 ${
                          isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {selectedSkill.level}%
                        </span>
                      </div>
                    ) : (
                      <div className={`w-full rounded-full h-3 overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                        <motion.div
                          className={`bg-gradient-to-r ${activeTheme.primary} h-3 rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedSkill.level}%` }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Category Dropdown (Only in editing mode) */}
                  {isEditing && (
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Group Category</label>
                      <select
                        value={selectedSkill.category}
                        onChange={(e) => handleLocalSkillUpdate({ ...selectedSkill, category: e.target.value as 'core' | 'technical' | 'interpersonal' })}
                        className={`w-full text-xs rounded-xl p-2 font-semibold ${
                          isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-250 text-slate-700'
                        }`}
                      >
                        <option value="technical">Technical / Digital Tools</option>
                        <option value="core">Core / Analytical & Economic</option>
                        <option value="interpersonal">Interpersonal & Relations</option>
                      </select>
                    </div>
                  )}

                  {/* Description text area / read-only description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wider block">
                      {isEditing ? 'Detailed Meaning & Practical Application' : 'Competency Description'}
                    </label>
                    {isEditing ? (
                      <textarea
                        value={selectedSkill.description}
                        onChange={(e) => handleLocalSkillUpdate({ ...selectedSkill, description: e.target.value })}
                        className={`w-full text-xs rounded-xl p-2.5 leading-relaxed focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                          isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-250 text-slate-600'
                        }`}
                        rows={3}
                        placeholder="Describe how and where this skill has been applied..."
                      />
                    ) : (
                      <div className={`p-4 rounded-2xl border leading-relaxed text-xs sm:text-sm text-justify italic ${
                        isDark ? 'bg-slate-950/40 border-slate-850 text-slate-300' : 'bg-slate-50/50 border-slate-100 text-slate-650'
                      }`}>
                        "{selectedSkill.description}"
                      </div>
                    )}
                  </div>

                  {/* Footer Actions inside Popup */}
                  <div className="flex items-center justify-between pt-3 border-t border-dashed dark:border-slate-800 border-slate-100">
                    {isEditing ? (
                      <button
                        onClick={() => {
                          onDelete(selectedSkill.id);
                          setSelectedSkill(null);
                        }}
                        className="text-xs font-bold text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete Skill</span>
                      </button>
                    ) : (
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        Professional Portfolio Candidate Info
                      </span>
                    )}

                    <button
                      onClick={() => setSelectedSkill(null)}
                      className={`text-xs font-bold px-5 py-2 rounded-xl transition-all cursor-pointer shadow-2xs hover:shadow-xs active:scale-95 flex items-center gap-1 ${
                        isDark 
                          ? 'bg-slate-800 hover:bg-slate-700 text-white' 
                          : 'bg-slate-900 hover:bg-slate-950 text-white'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Done</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>

      {/* PRINT-ONLY LAYOUT (AUTOMATICALLY REVEALED IN PDF/PRINT, HIGHLY COMPACT RESUME DESIGN) */}
      <div className="hidden print:block space-y-4 font-sans">
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          {skills.map((skill) => {
            const cat = getCategoryDetails(skill.category);

            return (
              <div key={skill.id} className="space-y-1.5 break-inside-avoid">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                    {skill.name}
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-slate-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-slate-900 h-1.5 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-600 leading-normal text-justify italic">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
