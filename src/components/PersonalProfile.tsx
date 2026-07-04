import React from 'react';
import { motion } from 'motion/react';
import { 
  User, Calendar, Compass, Shield, Heart, Award, 
  Phone, Mail, MapPin, Github, Linkedin, Globe, 
  Briefcase, ArrowRight, Star, Sparkles, BookOpen 
} from 'lucide-react';
import { CVData } from '../types';
import { THEME_PRESETS } from './DesignSettings';
import ProfileImageSelector from './ProfileImageSelector';

interface PersonalProfileProps {
  cvData: CVData;
  isEditing: boolean;
  onUpdateContact: (field: keyof CVData['contact'], value: string) => void;
  onUpdateSummary: (value: string) => void;
  themeId?: string;
  onNavigateToTab: (tab: 'cv' | 'messages') => void;
}

export default function PersonalProfile({
  cvData,
  isEditing,
  onUpdateContact,
  onUpdateSummary,
  themeId,
  onNavigateToTab
}: PersonalProfileProps) {
  const activeTheme = THEME_PRESETS.find(t => t.id === themeId) || THEME_PRESETS[0];
  const isDark = activeTheme.id === 'charcoal-obsidian';

  // Format initials for profile selector
  const initials = cvData.contact.name
    ? cvData.contact.name.split(' ').map(n => n.charAt(0)).join('')
    : 'LR';

  const handleProfileImageChange = (newImage: string | undefined) => {
    onUpdateContact('profileImage', newImage || '');
  };

  // Fun stats for interactive profile badges
  const badges = [
    { label: "Digital Economist", desc: "Expert on business models", icon: <Compass className="w-4 h-4 text-sky-500" /> },
    { label: "Rapport Architect", desc: "Building positive relations", icon: <Heart className="w-4 h-4 text-rose-500" /> },
    { label: "Digital Literate", desc: "Fast software learning", icon: <Sparkles className="w-4 h-4 text-amber-500" /> },
    { label: "Team Catalyst", desc: "Facilitating group work", icon: <Star className="w-4 h-4 text-emerald-500" /> },
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-dashed dark:border-slate-800 border-slate-200 pb-4">
        <div>
          <h2 className={`text-2xl font-black font-display tracking-tight flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-950'}`}>
            <User className={`w-6 h-6 ${activeTheme.accentText}`} />
            Personal Profile Center
          </h2>
          <p className={`text-xs sm:text-sm mt-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Explore detailed personal traits, core values, and administrative profile data of the candidate.
          </p>
        </div>
      </div>

      {/* MAIN BENTO BOX GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: PRIMARY AVATAR & HERO ABOUT ME (5/12) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* AVATAR HERO CARD */}
          <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 text-center relative overflow-hidden shadow-sm flex flex-col items-center justify-center min-h-[320px] transition-all duration-300`}>
            {/* Ambient decorative banner */}
            <div className={`absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r ${activeTheme.primary}`} />
            
            <div className="mb-5 flex justify-center">
              <ProfileImageSelector 
                currentImage={cvData.contact.profileImage}
                initials={initials}
                onImageChange={handleProfileImageChange}
                isEditing={isEditing}
              />
            </div>

            <div className="space-y-1.5 w-full">
              {isEditing ? (
                <div className="space-y-2 mt-2 text-left">
                  <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">Full Name</label>
                  <input
                    type="text"
                    value={cvData.contact.name}
                    onChange={(e) => onUpdateContact('name', e.target.value)}
                    className={`w-full text-center font-display font-bold text-lg rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                  <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">Professional Headline</label>
                  <input
                    type="text"
                    value={cvData.contact.title}
                    onChange={(e) => onUpdateContact('title', e.target.value)}
                    className={`w-full text-center text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>
              ) : (
                <>
                  <h3 className={`font-display font-black text-xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {cvData.contact.name}
                  </h3>
                  <p className={`text-xs font-bold uppercase tracking-widest font-mono ${activeTheme.accentText}`}>
                    {cvData.contact.title}
                  </p>
                  <span className={`inline-block text-[10px] px-2.5 py-0.5 mt-2 rounded-full font-mono border ${
                    isDark ? 'bg-slate-950 border-slate-850 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}>
                    Year 1 Student | National University of Management
                  </span>
                </>
              )}
            </div>
          </div>

          {/* INTERACTIVE STRENGTH TRAITS */}
          <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 shadow-sm transition-all duration-300`}>
            <h4 className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-4 ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
              <Award className={`w-4 h-4 ${activeTheme.accentText}`} />
              Candidate Badges & DNA
            </h4>

            <div className="grid grid-cols-2 gap-3">
              {badges.map((b, idx) => (
                <div 
                  key={idx}
                  className={`p-3 rounded-2xl border transition-all hover:scale-[1.02] cursor-default ${
                    isDark 
                      ? 'bg-slate-950/40 border-slate-850 hover:bg-slate-950/80 hover:border-slate-800' 
                      : 'bg-slate-50/50 border-slate-100 hover:bg-white hover:border-slate-200 shadow-3xs'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    {b.icon}
                    <span className={`text-[11px] font-black tracking-tight ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                      {b.label}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal font-sans">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DETAILED INFO CARDS & SUMMARY (7/12) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* ABOUT ME BIOGRAPHY CARD */}
          <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-7 shadow-sm transition-all duration-300`}>
            <h4 className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-4.5 ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
              <BookOpen className={`w-4 h-4 ${activeTheme.accentText}`} />
              Executive Bio Summary
            </h4>

            {isEditing ? (
              <div className="space-y-1">
                <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Professional Bio</label>
                <textarea
                  value={cvData.summary}
                  onChange={(e) => onUpdateSummary(e.target.value)}
                  className={`w-full text-xs rounded-xl p-3 leading-relaxed focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                  rows={4}
                  placeholder="Tell recruiters about yourself..."
                />
              </div>
            ) : (
              <div className="relative">
                <span className="absolute -top-3 -left-2 text-4xl text-sky-400/20 font-serif">“</span>
                <p className={`text-xs sm:text-sm leading-relaxed text-justify relative z-10 font-sans ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {cvData.summary}
                </p>
              </div>
            )}
          </div>

          {/* BASIC ADMINISTRATIVE INFORMATION */}
          <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-7 shadow-sm transition-all duration-300`}>
            <h4 className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-5 ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
              <Shield className={`w-4 h-4 ${activeTheme.accentText}`} />
              Basic Personal Info
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Date of Birth */}
              <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50/40 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-sky-500" />
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Date of Birth</span>
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={cvData.contact.birthDate || ''}
                    onChange={(e) => onUpdateContact('birthDate', e.target.value)}
                    className={`w-full text-xs font-semibold rounded-lg px-2 py-1 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                    placeholder="e.g. November 10, 2006"
                  />
                ) : (
                  <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    {cvData.contact.birthDate || "November 10, 2006"}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50/40 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-indigo-500" />
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Gender</span>
                </div>
                {isEditing ? (
                  <select
                    value={cvData.contact.gender || 'Male'}
                    onChange={(e) => onUpdateContact('gender', e.target.value)}
                    className={`w-full text-xs font-semibold rounded-lg p-1 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    {cvData.contact.gender || "Male"}
                  </p>
                )}
              </div>

              {/* Nationality */}
              <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50/40 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Globe className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nationality</span>
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={cvData.contact.nationality || ''}
                    onChange={(e) => onUpdateContact('nationality', e.target.value)}
                    className={`w-full text-xs font-semibold rounded-lg px-2 py-1 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                    placeholder="e.g. Cambodian"
                  />
                ) : (
                  <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    {cvData.contact.nationality || "Cambodian"}
                  </p>
                )}
              </div>

              {/* Marital Status */}
              <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50/40 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Marital Status</span>
                </div>
                {isEditing ? (
                  <select
                    value={cvData.contact.maritalStatus || 'Single'}
                    onChange={(e) => onUpdateContact('maritalStatus', e.target.value)}
                    className={`w-full text-xs font-semibold rounded-lg p-1 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Rather not say">Rather not say</option>
                  </select>
                ) : (
                  <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    {cvData.contact.maritalStatus || "Single"}
                  </p>
                )}
              </div>

              {/* Religion */}
              <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50/40 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Religion</span>
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={cvData.contact.religion || ''}
                    onChange={(e) => onUpdateContact('religion', e.target.value)}
                    className={`w-full text-xs font-semibold rounded-lg px-2 py-1 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
                    }`}
                    placeholder="e.g. Buddhism"
                  />
                ) : (
                  <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    {cvData.contact.religion || "Buddhism"}
                  </p>
                )}
              </div>

              {/* Recruiter Portal Redirection Badge */}
              <div 
                onClick={() => onNavigateToTab('messages')}
                className={`p-3.5 rounded-2xl border flex flex-col justify-center transition-all hover:scale-[1.01] hover:border-sky-400/50 cursor-pointer ${
                  isDark 
                    ? 'bg-slate-950/30 border-slate-850 hover:bg-slate-950' 
                    : 'bg-sky-50/40 border-sky-100 hover:bg-white shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-sky-500 tracking-wider">Recruiter Portal</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-500" />
                </div>
                <p className={`text-xs font-extrabold mt-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  Connect Immediately
                </p>
              </div>

            </div>
          </div>

          {/* CONTACT & SOCIAL HUB */}
          <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-7 shadow-sm transition-all duration-300`}>
            <h4 className={`text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-5 ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
              <Phone className={`w-4 h-4 ${activeTheme.accentText}`} />
              Contact & Social Channels
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Phone</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={cvData.contact.phone}
                      onChange={(e) => onUpdateContact('phone', e.target.value)}
                      className={`w-full text-xs font-medium rounded-lg px-2 py-0.5 font-mono ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  ) : (
                    <a href={`tel:${cvData.contact.phone}`} className={`text-xs sm:text-sm font-bold font-mono hover:underline ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
                      {cvData.contact.phone}
                    </a>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Email</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={cvData.contact.email}
                      onChange={(e) => onUpdateContact('email', e.target.value)}
                      className={`w-full text-xs font-medium rounded-lg px-2 py-0.5 font-mono ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  ) : (
                    <a href={`mailto:${cvData.contact.email}`} className={`text-xs sm:text-sm font-bold font-mono hover:underline break-all ${isDark ? 'text-slate-200' : 'text-slate-850'}`}>
                      {cvData.contact.email}
                    </a>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3 md:col-span-2">
                <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Current Residence</p>
                  {isEditing ? (
                    <textarea
                      value={cvData.contact.address}
                      onChange={(e) => onUpdateContact('address', e.target.value)}
                      className={`w-full text-xs font-medium rounded-lg px-2 py-1 ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                      rows={2}
                    />
                  ) : (
                    <span className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {cvData.contact.address}
                    </span>
                  )}
                </div>
              </div>

              {/* Github */}
              <div className="flex items-center gap-3">
                <Github className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">GitHub</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={cvData.contact.github || ''}
                      onChange={(e) => onUpdateContact('github', e.target.value)}
                      className={`w-full text-xs font-mono rounded-lg px-2 py-0.5 ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  ) : (
                    cvData.contact.github && (
                      <a href={`https://${cvData.contact.github}`} target="_blank" rel="noreferrer" className={`text-xs font-semibold font-mono hover:underline truncate block text-sky-500`}>
                        {cvData.contact.github}
                      </a>
                    )
                  )}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-3">
                <Linkedin className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">LinkedIn</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={cvData.contact.linkedin || ''}
                      onChange={(e) => onUpdateContact('linkedin', e.target.value)}
                      className={`w-full text-xs font-mono rounded-lg px-2 py-0.5 ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  ) : (
                    cvData.contact.linkedin && (
                      <a href={`https://${cvData.contact.linkedin}`} target="_blank" rel="noreferrer" className={`text-xs font-semibold font-mono hover:underline truncate block text-sky-500`}>
                        {cvData.contact.linkedin}
                      </a>
                    )
                  )}
                </div>
              </div>

              {/* Website */}
              <div className="flex items-center gap-3 md:col-span-2">
                <Globe className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Personal Website</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={cvData.contact.website || ''}
                      onChange={(e) => onUpdateContact('website', e.target.value)}
                      className={`w-full text-xs font-mono rounded-lg px-2 py-0.5 ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  ) : (
                    cvData.contact.website && (
                      <a href={`https://${cvData.contact.website}`} target="_blank" rel="noreferrer" className={`text-xs font-semibold font-mono hover:underline truncate block text-sky-500`}>
                        {cvData.contact.website}
                      </a>
                    )
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
