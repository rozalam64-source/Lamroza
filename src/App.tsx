import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, Mail, MapPin, Github, Linkedin, Globe, 
  Printer, Edit3, Check, RotateCcw, Plus, Trash2, 
  GraduationCap, Briefcase, Award, Languages, 
  FileText, Sparkles, ExternalLink, MessageSquare,
  Heart, Info, Eye, User, Download, Link, Lock, Unlock
} from 'lucide-react';
import { CVData, VisitorMessage, EducationItem, ProjectItem, LanguageItem, SkillItem } from './types';
import { defaultCVData } from './data';
import SkillProgress from './components/SkillProgress';
import ContactForm from './components/ContactForm';
import MessageInbox from './components/MessageInbox';
import ProfileImageSelector from './components/ProfileImageSelector';
import DesignSettings, { THEME_PRESETS, DesignConfig } from './components/DesignSettings';
import PersonalProfile from './components/PersonalProfile';

const CV_STORAGE_KEY = 'lam_roza_cv_data_v1';
const MESSAGES_STORAGE_KEY = 'lam_roza_cv_messages_v1';

export default function App() {
  // --- STATE INITIALIZATION ---
  const [cvData, setCvData] = useState<CVData>(() => {
    const saved = localStorage.getItem(CV_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved CV data", e);
      }
    }
    return defaultCVData;
  });

  const [messages, setMessages] = useState<VisitorMessage[]>(() => {
    const saved = localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved messages", e);
      }
    }
    // Pre-populate with an encouraging first message
    return [
      {
        id: 'msg-default-1',
        name: 'National University of Management Recruiter',
        email: 'careers@num.edu.kh',
        message: 'Hi Lam Roza! We have reviewed your modern Digital Economy CV. Your profile is exceptionally well-presented and shows superb drive. This interactive portal is brilliant. Keep up the phenomenal work!',
        timestamp: new Date().toLocaleString()
      }
    ];
  });

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'cv' | 'messages' | 'profile'>('cv');
  const [showSaveNotice, setShowSaveNotice] = useState(false);
  const [showShareNotice, setShowShareNotice] = useState(false);
  
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return localStorage.getItem('is_editor_verified_v1') === 'true';
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authError, setAuthError] = useState('');

  const [designConfig, setDesignConfig] = useState<DesignConfig>(() => {
    const saved = localStorage.getItem('lam_roza_cv_design_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved design config", e);
      }
    }
    return {
      themeId: 'emerald-digital',
      layout: 'sidebar',
      fontFamily: 'sans',
      showTimelineDots: true
    };
  });

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(cvData));
  }, [cvData]);

  useEffect(() => {
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('lam_roza_cv_design_v1', JSON.stringify(designConfig));
  }, [designConfig]);

  // --- ACTIONS ---
  const handleProfileImageChange = (newImage: string | undefined) => {
    setCvData({
      ...cvData,
      contact: {
        ...cvData.contact,
        profileImage: newImage
      }
    });
  };

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to restore the original CV details? This will overwrite your current edits.")) {
      setCvData(defaultCVData);
      setDesignConfig({
        themeId: 'emerald-digital',
        layout: 'sidebar',
        fontFamily: 'sans',
        showTimelineDots: true
      });
      setIsEditing(false);
      showTemporaryNotice();
    }
  };

  const showTemporaryNotice = () => {
    setShowSaveNotice(true);
    setTimeout(() => setShowSaveNotice(false), 3000);
  };

  const handlePrint = () => {
    // If we're editing, exit edit mode to ensure a clean layout
    setIsEditing(false);
    // Let the React render cycle finish before printing
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleDownloadCV = () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(() => {
          setShowShareNotice(true);
          setTimeout(() => setShowShareNotice(false), 3000);
        });
      } else {
        // Fallback for non-secure or limited iframe contexts
        const textArea = document.createElement("textarea");
        textArea.value = url;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
        setShowShareNotice(true);
        setTimeout(() => setShowShareNotice(false), 3000);
      }
    } catch (err) {
      console.error("Could not copy URL to clipboard: ", err);
    }
  };

  // --- FIELD EDIT HELPERS ---
  const updateContact = (field: keyof typeof cvData.contact, value: string) => {
    setCvData({
      ...cvData,
      contact: { ...cvData.contact, [field]: value }
    });
  };

  const handleUpdateSkill = (updatedSkill: SkillItem) => {
    setCvData({
      ...cvData,
      skills: cvData.skills.map(s => s.id === updatedSkill.id ? updatedSkill : s)
    });
  };

  const handleAddSkill = () => {
    const newSkill: SkillItem = {
      id: `skill-${Date.now()}`,
      name: "New Custom Skill",
      description: "Brief description of your skill capabilities.",
      level: 80,
      category: 'interpersonal'
    };
    setCvData({
      ...cvData,
      skills: [...cvData.skills, newSkill]
    });
  };

  const handleDeleteSkill = (id: string) => {
    setCvData({
      ...cvData,
      skills: cvData.skills.filter(s => s.id !== id)
    });
  };

  // --- EDUCATION HELPERS ---
  const handleUpdateEdu = (id: string, field: keyof EducationItem, value: string) => {
    setCvData({
      ...cvData,
      education: cvData.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    });
  };

  const handleAddEdu = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: "Degree / Course Name",
      institution: "University / High School Name",
      period: "Year – Year",
      description: "Brief overview of what you studied or honors received."
    };
    setCvData({
      ...cvData,
      education: [...cvData.education, newEdu]
    });
  };

  const handleDeleteEdu = (id: string) => {
    setCvData({
      ...cvData,
      education: cvData.education.filter(edu => edu.id !== id)
    });
  };

  // --- PROJECT HELPERS ---
  const handleUpdateProj = (id: string, field: keyof ProjectItem, value: any) => {
    setCvData({
      ...cvData,
      projects: cvData.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
    });
  };

  const handleAddProj = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: "New Project or Academic Presentation",
      subtitle: "Course Name / Subject | Group Assignment",
      description: "Short description of the assignment or group work.",
      highlights: [
        "Collaborated with peers to solve assignments",
        "Presented findings clearly using slide decks"
      ]
    };
    setCvData({
      ...cvData,
      projects: [...cvData.projects, newProj]
    });
  };

  const handleDeleteProj = (id: string) => {
    setCvData({
      ...cvData,
      projects: cvData.projects.filter(p => p.id !== id)
    });
  };

  // --- LANGUAGE HELPERS ---
  const handleUpdateLang = (id: string, field: keyof LanguageItem, value: string) => {
    setCvData({
      ...cvData,
      languages: cvData.languages.map(lang => lang.id === id ? { ...lang, [field]: value } : lang)
    });
  };

  const handleAddLang = () => {
    const newLang: LanguageItem = {
      id: `lang-${Date.now()}`,
      language: "Language Name",
      proficiency: "e.g., Professional proficiency"
    };
    setCvData({
      ...cvData,
      languages: [...cvData.languages, newLang]
    });
  };

  const handleDeleteLang = (id: string) => {
    setCvData({
      ...cvData,
      languages: cvData.languages.filter(l => l.id !== id)
    });
  };

  // --- MESSAGE INBOX ACTIONS ---
  const handleMessageSent = (newMsg: VisitorMessage) => {
    setMessages([newMsg, ...messages]);
  };

  const handleDeleteMessage = (id: string) => {
    setMessages(messages.filter(m => m.id !== id));
  };

  const handleClearAllMessages = () => {
    if (window.confirm("Are you sure you want to empty the interactive inbox?")) {
      setMessages([]);
    }
  };

  const activeTheme = THEME_PRESETS.find(t => t.id === designConfig.themeId) || THEME_PRESETS[0];
  const isDark = activeTheme.id === 'charcoal-obsidian';
  const fontClass = 
    designConfig.fontFamily === 'mono' ? 'font-mono' :
    designConfig.fontFamily === 'display' ? 'font-display' : 'font-sans';

  // --- RENDERING HELPERS FOR CV SECTION ---
  const renderProfileCard = () => (
     <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 text-center relative overflow-hidden shadow-sm transition-all duration-300`}>
        {/* Decorative accent banner */}
        <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${activeTheme.primary}`} />
        
        {isEditing && (
          <div className="edit-indicator absolute top-3 right-3 bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-mono animate-pulse">
            Edit Active
          </div>
        )}

        {/* Profile Photo Selector (Drag & Drop, Camera Snapshot, Presets!) */}
        <div className="mb-4 sm:mb-6 flex justify-center">
          <ProfileImageSelector 
            currentImage={cvData.contact.profileImage}
            initials={cvData.contact.name.split(' ').map(n => n.charAt(0)).join('')}
            onImageChange={handleProfileImageChange}
            isEditing={isEditing}
          />
        </div>

        {/* Name and Title */}
        <div className="space-y-2">
          {isEditing ? (
            <div className="space-y-1.5 text-left font-sans">
              <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">Full Name</label>
              <input
                type="text"
                value={cvData.contact.name}
                onChange={(e) => updateContact('name', e.target.value)}
                className={`w-full text-center font-display font-bold text-xl rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
              <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider mt-2">Professional Headline</label>
              <input
                type="text"
                value={cvData.contact.title}
                onChange={(e) => updateContact('title', e.target.value)}
                className={`w-full text-center font-medium text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          ) : (
            <>
              <h2 className={`font-display font-extrabold text-2xl tracking-tight leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {cvData.contact.name}
              </h2>
              <p className={`text-xs sm:text-sm font-semibold uppercase tracking-wider font-mono ${activeTheme.accentText}`}>
                {cvData.contact.title}
              </p>
            </>
          )}
        </div>

        <hr className={`my-6 ${isDark ? 'border-slate-850' : 'border-slate-100'}`} />

        {/* Contact Links */}
        <div className="space-y-4 text-left font-sans">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Contact Information</h3>
          
          {/* Phone */}
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-50 text-slate-500'}`}>
              <Phone className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Phone</p>
              {isEditing ? (
                <input
                  type="text"
                  value={cvData.contact.phone}
                  onChange={(e) => updateContact('phone', e.target.value)}
                  className={`w-full text-xs font-medium rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-sky-500 font-mono ${
                    isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              ) : (
                <a href={`tel:${cvData.contact.phone}`} className={`text-xs md:text-sm font-medium transition-colors font-mono ${isDark ? 'text-slate-300 hover:text-sky-400' : 'text-slate-700 hover:text-sky-600'}`}>
                  {cvData.contact.phone}
                </a>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-50 text-slate-500'}`}>
              <Mail className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Email</p>
              {isEditing ? (
                <input
                  type="email"
                  value={cvData.contact.email}
                  onChange={(e) => updateContact('email', e.target.value)}
                  className={`w-full text-xs font-medium rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-sky-500 font-mono ${
                    isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              ) : (
                <a href={`mailto:${cvData.contact.email}`} className={`text-xs md:text-sm font-medium transition-colors break-all font-mono ${isDark ? 'text-slate-300 hover:text-sky-400' : 'text-slate-700 hover:text-sky-600'}`}>
                  {cvData.contact.email}
                </a>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-50 text-slate-500'}`}>
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Location</p>
              {isEditing ? (
                <textarea
                  value={cvData.contact.address}
                  onChange={(e) => updateContact('address', e.target.value)}
                  className={`w-full text-xs font-medium rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-sky-500 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                  rows={3}
                />
              ) : (
                <span className={`text-xs md:text-sm font-medium leading-relaxed block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {cvData.contact.address}
                </span>
              )}
            </div>
          </div>

          {/* Social links */}
          <div className={`pt-2 space-y-3 border-t mt-4 ${isDark ? 'border-slate-850' : 'border-slate-100'}`}>
            {/* GitHub */}
            <div className="flex items-center gap-3">
              <Github className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <input
                    type="text"
                    value={cvData.contact.github || ''}
                    onChange={(e) => updateContact('github', e.target.value)}
                    placeholder="github.com/profile"
                    className={`w-full text-xs font-mono rounded px-1.5 py-0.5 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                ) : (
                  cvData.contact.github && (
                    <a href={`https://${cvData.contact.github}`} target="_blank" rel="noreferrer" className={`text-xs transition-colors truncate block font-mono flex items-center gap-1 ${isDark ? 'text-slate-400 hover:text-sky-400' : 'text-slate-500 hover:text-sky-600'}`}>
                      {cvData.contact.github} <ExternalLink className="w-2.5 h-2.5 no-print" />
                    </a>
                  )
                )}
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-3">
              <Linkedin className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <input
                    type="text"
                    value={cvData.contact.linkedin || ''}
                    onChange={(e) => updateContact('linkedin', e.target.value)}
                    placeholder="linkedin.com/in/profile"
                    className={`w-full text-xs font-mono rounded px-1.5 py-0.5 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                ) : (
                  cvData.contact.linkedin && (
                    <a href={`https://${cvData.contact.linkedin}`} target="_blank" rel="noreferrer" className={`text-xs transition-colors truncate block font-mono flex items-center gap-1 ${isDark ? 'text-slate-400 hover:text-sky-400' : 'text-slate-500 hover:text-sky-600'}`}>
                      {cvData.contact.linkedin} <ExternalLink className="w-2.5 h-2.5 no-print" />
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Website */}
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <input
                    type="text"
                    value={cvData.contact.website || ''}
                    onChange={(e) => updateContact('website', e.target.value)}
                    placeholder="portfolio-website.com"
                    className={`w-full text-xs font-mono rounded px-1.5 py-0.5 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                ) : (
                  cvData.contact.website && (
                    <a href={`https://${cvData.contact.website}`} target="_blank" rel="noreferrer" className={`text-xs transition-colors truncate block font-mono flex items-center gap-1 ${isDark ? 'text-slate-400 hover:text-sky-400' : 'text-slate-500 hover:text-sky-600'}`}>
                      {cvData.contact.website} <ExternalLink className="w-2.5 h-2.5 no-print" />
                    </a>
                  )
                )}
              </div>
            </div>
          </div>

        </div>
     </div>
  );

  const renderLanguagesCard = () => (
    <div className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-sm font-bold uppercase tracking-widest flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
          <Languages className={`w-4 h-4 ${activeTheme.accentText}`} />
          Languages
        </h3>
        {isEditing && (
          <button
            onClick={handleAddLang}
            className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${isDark ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'}`}
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        )}
      </div>

      <div className="space-y-3.5">
        {cvData.languages.map((lang) => (
          <div key={lang.id} className={`relative group/lang flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b last:border-0 last:pb-0 ${isDark ? 'border-slate-800' : 'border-slate-50'}`}>
            {isEditing && (
              <button
                onClick={() => handleDeleteLang(lang.id)}
                className="absolute -top-1 -right-1 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 w-5 h-5 rounded-full flex items-center justify-center text-xs"
              >
                &times;
              </button>
            )}
            {isEditing ? (
              <div className="flex flex-col gap-1 w-full pr-4">
                <input
                  type="text"
                  value={lang.language}
                  onChange={(e) => handleUpdateLang(lang.id, 'language', e.target.value)}
                  className={`w-full text-xs font-bold rounded px-1.5 py-0.5 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                  placeholder="Language"
                />
                <input
                  type="text"
                  value={lang.proficiency}
                  onChange={(e) => handleUpdateLang(lang.id, 'proficiency', e.target.value)}
                  className={`w-full text-[11px] rounded px-1.5 py-0.5 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                  placeholder="Proficiency description"
                />
              </div>
            ) : (
              <>
                <span className={`font-semibold text-sm ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{lang.language}</span>
                <span className="text-xs font-medium font-mono text-slate-500">{lang.proficiency}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderSummarySection = () => (
    <section className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 shadow-sm transition-all duration-300`}>
      <h3 className={`text-lg font-bold font-display mb-4 pb-2 border-b flex items-center gap-2 ${isDark ? 'text-white border-slate-800' : 'text-slate-800 border-slate-100'}`}>
        <Award className={`w-5 h-5 ${activeTheme.accentText}`} />
        Professional Summary
      </h3>
      {isEditing ? (
        <textarea
          value={cvData.summary}
          onChange={(e) => setCvData({ ...cvData, summary: e.target.value })}
          className={`w-full text-sm rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-sky-500 leading-relaxed font-sans ${
            isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
          rows={6}
        />
      ) : (
        <p className={`text-sm md:text-base leading-relaxed text-justify ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {cvData.summary}
        </p>
      )}
    </section>
  );

  const renderEducationSection = () => (
    <section className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 shadow-sm print-avoid-break transition-all duration-300`}>
      <div className={`flex items-center justify-between mb-4 pb-2 border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <h3 className={`text-lg font-bold font-display flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
          <GraduationCap className={`w-5 h-5 ${activeTheme.accentText}`} />
          Education
        </h3>
        {isEditing && (
          <button
            onClick={handleAddEdu}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
              isDark ? 'bg-slate-850 text-sky-400 hover:bg-slate-800' : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" /> Add Education
          </button>
        )}
      </div>

      <div className="space-y-6">
        {cvData.education.map((edu) => (
          <div key={edu.id} className={`relative group/edu pl-5 border-l-2 last:border-0 pb-2 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
            {isEditing && (
              <button
                onClick={() => handleDeleteEdu(edu.id)}
                className="absolute top-0 right-0 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1 rounded-lg text-xs"
                title="Delete education entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            
            {/* Timeline Bullet node */}
            {designConfig.showTimelineDots && (
              <div className={`absolute -left-[6px] top-1.5 w-2.5 h-2.5 bg-gradient-to-tr ${activeTheme.primary} rounded-full border-2 shadow-xs ${isDark ? 'border-slate-950' : 'border-white'}`} />
            )}

            {isEditing ? (
              <div className="space-y-2 mt-1 pr-6 font-sans">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleUpdateEdu(edu.id, 'degree', e.target.value)}
                  className={`w-full text-sm font-bold rounded px-2 py-1 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                  placeholder="Degree / Diploma Title"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => handleUpdateEdu(edu.id, 'institution', e.target.value)}
                    className={`w-full text-xs font-semibold rounded px-2 py-1 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                    placeholder="School / University Name"
                  />
                  <input
                    type="text"
                    value={edu.period}
                    onChange={(e) => handleUpdateEdu(edu.id, 'period', e.target.value)}
                    className={`w-full text-xs rounded px-2 py-1 font-mono ${
                      isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                    placeholder="Timeline (e.g. 2025 - Present)"
                  />
                </div>
                <textarea
                  value={edu.description}
                  onChange={(e) => handleUpdateEdu(edu.id, 'description', e.target.value)}
                  className={`w-full text-xs rounded p-2 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                  placeholder="Overview of study program / achievements"
                  rows={2}
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className={`font-bold text-sm md:text-base leading-tight ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                    {edu.degree}
                  </h4>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full font-mono shrink-0 w-fit border ${
                    isDark 
                      ? 'bg-slate-800/80 border-slate-750 text-sky-400' 
                      : 'bg-sky-50 border-sky-100 text-sky-600'
                  }`}>
                    {edu.period}
                  </span>
                </div>
                <p className={`text-xs md:text-sm font-semibold italic ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {edu.institution}
                </p>
                <p className={`text-xs md:text-sm leading-relaxed text-justify ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {edu.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderProjectsSection = () => (
    <section className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 shadow-sm print-avoid-break transition-all duration-300`}>
      <div className={`flex items-center justify-between mb-4 pb-2 border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <h3 className={`text-lg font-bold font-display flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
          <Briefcase className={`w-5 h-5 ${activeTheme.accentText}`} />
          Projects & Highlights
        </h3>
        {isEditing && (
          <button
            onClick={handleAddProj}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
              isDark ? 'bg-slate-850 text-sky-400 hover:bg-slate-800' : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" /> Add Project
          </button>
        )}
      </div>

      <div className="space-y-6">
        {cvData.projects.map((proj) => (
          <div key={proj.id} className={`relative group/proj pl-5 border-l-2 last:border-0 pb-2 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
            {isEditing && (
              <button
                onClick={() => handleDeleteProj(proj.id)}
                className="absolute top-0 right-0 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1 rounded-lg text-xs"
                title="Delete project entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            
            {designConfig.showTimelineDots && (
              <div className={`absolute -left-[6px] top-1.5 w-2.5 h-2.5 bg-gradient-to-tr ${activeTheme.primary} rounded-full border-2 shadow-xs ${isDark ? 'border-slate-950' : 'border-white'}`} />
            )}

            {isEditing ? (
              <div className="space-y-2 mt-1 pr-6 font-sans">
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => handleUpdateProj(proj.id, 'title', e.target.value)}
                  className={`w-full text-sm font-bold rounded px-2 py-1 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                  placeholder="Project Title"
                />
                <input
                  type="text"
                  value={proj.subtitle}
                  onChange={(e) => handleUpdateProj(proj.id, 'subtitle', e.target.value)}
                  className={`w-full text-xs font-semibold rounded px-2 py-1 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                  placeholder="Subtitle / Context"
                />
                <textarea
                  value={proj.description}
                  onChange={(e) => handleUpdateProj(proj.id, 'description', e.target.value)}
                  className={`w-full text-xs rounded p-2 ${
                    isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                  placeholder="Project Description"
                  rows={3}
                />
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Bullet Highlights (comma separated)</label>
                  <textarea
                    value={proj.highlights.join(', ')}
                    onChange={(e) => handleUpdateProj(proj.id, 'highlights', e.target.value.split(',').map(s => s.trim()).filter(s => s.length > 0))}
                    className={`w-full text-xs rounded p-2 ${
                      isDark ? 'bg-slate-950 border-slate-850 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                    placeholder="Highlight 1, Highlight 2, Highlight 3"
                    rows={2}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div>
                  <h4 className={`font-bold text-sm md:text-base leading-tight ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                    {proj.title}
                  </h4>
                  <p className={`text-xs font-semibold mt-0.5 ${activeTheme.accentText}`}>
                    {proj.subtitle}
                  </p>
                </div>
                <p className={`text-xs md:text-sm leading-relaxed text-justify ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {proj.description}
                </p>
                {proj.highlights && proj.highlights.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-xs md:text-sm pl-1">
                    {proj.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className={`leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        <span className="font-sans">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const renderSkillsSection = () => (
    <section className={`${activeTheme.cardBg} border ${activeTheme.borderStyle} rounded-3xl p-6 md:p-8 shadow-sm print-avoid-break transition-all duration-300`}>
      <div className={`flex items-center justify-between mb-4 pb-2 border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <h3 className={`text-lg font-bold font-display flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
          <Award className={`w-5 h-5 ${activeTheme.accentText}`} />
          Core Skills
        </h3>
      </div>

      <SkillProgress
        skills={cvData.skills}
        isEditing={isEditing}
        onUpdate={handleUpdateSkill}
        onDelete={handleDeleteSkill}
        onAdd={handleAddSkill}
        themeId={designConfig.themeId}
      />
    </section>
  );

  return (
    <div className={`min-h-screen ${activeTheme.bodyBg} ${isDark ? 'text-slate-100' : 'text-slate-800'} ${fontClass} selection:bg-sky-500 selection:text-white flex flex-col antialiased transition-colors duration-300`}>
      
      {/* WEB NAVIGATION BAR (HIDDEN IN PRINT) */}
      <header id="web-header" className={`no-print ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-100'} backdrop-blur-md sticky top-0 z-40 border-b shadow-2xs px-4 py-3 sm:py-4 transition-all duration-300`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-sky-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight flex items-center gap-2">
                <span className={`font-display font-extrabold text-lg sm:text-xl tracking-tight flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {cvData.contact.name}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-center font-sans">
            {/* View Tab Selector */}
            <div className={`p-1 rounded-xl flex items-center gap-1 mr-2 ${isDark ? 'bg-slate-950 border-slate-850' : 'bg-slate-100'}`}>
              <button
                onClick={() => setActiveTab('cv')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'cv' 
                    ? (isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-slate-900 shadow-xs') 
                    : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-900')
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Resume View
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'profile' 
                    ? (isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-slate-900 shadow-xs') 
                    : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-900')
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Personal Profile
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 relative cursor-pointer ${
                  activeTab === 'messages' 
                    ? (isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-slate-900 shadow-xs') 
                    : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-900')
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Inbox Hub
                {messages.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white font-mono text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                    {messages.length}
                  </span>
                )}
              </button>
            </div>

            {/* Download CV (Copies link to clipboard) */}
            <button
              onClick={handleDownloadCV}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-95 ${
                isDark 
                  ? 'bg-sky-600 hover:bg-sky-500 text-white' 
                  : 'bg-sky-500 hover:bg-sky-600 text-white'
              }`}
              title="Copy portfolio URL to clipboard to share / download"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>

            {/* Print Action */}
            <button
              onClick={handlePrint}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-95 ${
                isDark 
                  ? 'bg-white hover:bg-slate-100 text-slate-900' 
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
              title="Print CV or save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PDF / Print</span>
            </button>

            {/* Edit Mode Toggle */}
            <button
              onClick={() => {
                if (isEditing) {
                  setIsEditing(false);
                  showTemporaryNotice();
                } else {
                  if (isAuthorized) {
                    setIsEditing(true);
                  } else {
                    setShowAuthModal(true);
                  }
                }
              }}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95 ${
                isEditing 
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                  : (isDark 
                      ? 'bg-slate-800 hover:bg-slate-750 text-white border border-slate-700' 
                      : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-100')
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  {isAuthorized ? <Unlock className="w-3.5 h-3.5 text-emerald-500" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>Edit Details</span>
                </>
              )}
            </button>

            {/* Lock Verification Session (Sign Out Editor Mode) */}
            {isAuthorized && (
              <button
                onClick={() => {
                  setIsAuthorized(false);
                  setIsEditing(false);
                  localStorage.removeItem('is_editor_verified_v1');
                }}
                className={`border text-xs font-bold p-2 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                  isDark 
                    ? 'bg-red-950/40 border-red-900/40 text-red-400 hover:bg-red-900/30' 
                    : 'bg-red-50 border-red-100 text-red-600 hover:bg-red-100'
                }`}
                title="Lock editor access (for security)"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Reset Defaults */}
            <button
              onClick={handleResetData}
              className={`border text-xs font-bold p-2 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                isDark 
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850' 
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title="Reset resume content to original default text"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* NOTIFICATION TOAST */}
      <AnimatePresence>
        {showSaveNotice && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-950 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-slate-800"
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>Resume edits autosaved successfully to browser!</span>
          </motion.div>
        )}
        {showShareNotice && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-950 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-slate-800"
          >
            <Link className="w-4 h-4 text-emerald-400" />
            <span>Portfolio link copied to clipboard! Share it anywhere.</span>
          </motion.div>
        )}

        {/* OWNER AUTHENTICATION VERIFICATION MODAL */}
        {showAuthModal && (
          <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAuthModal(false);
                setAuthError('');
              }}
              className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className={`relative max-w-sm w-full rounded-2xl border p-6 md:p-7 shadow-2xl z-10 space-y-4 text-center ${
                isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-500">
                <Lock className="w-5 h-5" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display font-black text-lg tracking-tight">
                  Owner Authentication
                </h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  To prevent unauthorized edits to Lam Roza's resume, please verify with your owner email or passcode (e.g., <strong className="text-sky-500 font-bold">rozalam64</strong>).
                </p>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const input = authEmail.trim().toLowerCase();
                if (input === 'rozalam64@gmail.com' || input === 'rozalam64' || input === '1234' || input === 'roza') {
                  setIsAuthorized(true);
                  localStorage.setItem('is_editor_verified_v1', 'true');
                  setShowAuthModal(false);
                  setIsEditing(true);
                  setAuthEmail('');
                  setAuthError('');
                } else {
                  setAuthError('Incorrect passcode or email. (Hint: Use rozalam64)');
                }
              }} className="space-y-3 pt-1">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Owner Email or Passcode
                  </label>
                  <input
                    type="text"
                    required
                    value={authEmail}
                    onChange={(e) => {
                      setAuthEmail(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder="Enter email or passcode (e.g. rozalam64)"
                    className={`w-full text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500 border ${
                      isDark 
                        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-600' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                    }`}
                  />
                  {authError && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">
                      {authError}
                    </p>
                  )}
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAuthModal(false);
                      setAuthError('');
                    }}
                    className={`flex-1 text-xs font-bold py-2.5 rounded-xl border transition-all cursor-pointer ${
                      isDark 
                        ? 'bg-slate-800 hover:bg-slate-750 text-slate-300 border-slate-750' 
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 text-xs font-bold py-2.5 rounded-xl text-white bg-sky-600 hover:bg-sky-500 hover:shadow-md transition-all cursor-pointer active:scale-95"
                  >
                    Verify & Edit
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MAIN LAYOUT WRAPPER */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-10">

        {/* DESIGN SETTINGS ENGINE (ONLY DISPLAYED IN EDIT MODE, HIDDEN IN PRINT) */}
        {isEditing && activeTab === 'cv' && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="no-print mb-8"
          >
            <DesignSettings 
              config={designConfig} 
              onChange={setDesignConfig} 
            />
          </motion.div>
        )}
        
        <AnimatePresence mode="wait">
          {activeTab === 'profile' ? (
            <motion.div
              key="profile-section"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <PersonalProfile
                cvData={cvData}
                isEditing={isEditing}
                onUpdateContact={updateContact}
                onUpdateSummary={(val) => setCvData({ ...cvData, summary: val })}
                themeId={designConfig.themeId}
                onNavigateToTab={setActiveTab}
              />
            </motion.div>
          ) : activeTab === 'cv' ? (
            
            <motion.div
              key="cv-section"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {designConfig.layout === 'sidebar' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Sidebar Column (4/12) */}
                  <div className="lg:col-span-4 space-y-6 print-container">
                    {renderProfileCard()}
                    {renderLanguagesCard()}
                  </div>
                  {/* Right Main Column (8/12) */}
                  <div className="lg:col-span-8 space-y-6">
                    {renderSummarySection()}
                    {renderEducationSection()}
                    {renderProjectsSection()}
                    {renderSkillsSection()}
                  </div>
                </div>
              )}

              {designConfig.layout === 'columns-equal' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Symmetrical Column (6/12) */}
                  <div className="lg:col-span-6 space-y-6 print-container">
                    {renderProfileCard()}
                    {renderSummarySection()}
                    {renderEducationSection()}
                  </div>
                  {/* Right Symmetrical Column (6/12) */}
                  <div className="lg:col-span-6 space-y-6">
                    {renderProjectsSection()}
                    {renderSkillsSection()}
                    {renderLanguagesCard()}
                  </div>
                </div>
              )}

              {designConfig.layout === 'clean-minimal' && (
                <div className="space-y-8 max-w-4xl mx-auto print-container">
                  {/* Header full width */}
                  {renderProfileCard()}
                  {renderSummarySection()}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      {renderEducationSection()}
                      {renderLanguagesCard()}
                    </div>
                    <div className="space-y-6">
                      {renderProjectsSection()}
                      {renderSkillsSection()}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            /* --- TAB: RECEIVED MESSAGES / VISITOR INTERACTIONS --- */
            <motion.div
              key="messages-section"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans"
            >
              <div className="lg:col-span-12 mb-2">
                <h2 className={`text-2xl font-extrabold font-display flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  Visitor Connection Portal
                </h2>
                <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Manage communication inquiries and monitor incoming recruiter messages on your personal live portfolio.
                </p>
              </div>

              <div className="lg:col-span-5">
                <ContactForm onMessageSent={handleMessageSent} themeId={designConfig.themeId} />
              </div>

              <div className="lg:col-span-7 h-full">
                <MessageInbox 
                  messages={messages} 
                  onDeleteMessage={handleDeleteMessage}
                  onClearAll={handleClearAllMessages}
                  themeId={designConfig.themeId}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>



      </main>

      {/* FOOTER (HIDDEN IN PRINT) */}
      <footer className={`no-print mt-auto py-6 px-4 font-sans transition-all duration-300 ${
        isDark ? 'bg-slate-950 border-t border-slate-900 text-slate-500' : 'bg-white border-t border-slate-100 text-slate-400'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-1">
            <span>© 2026 {cvData.contact.name}. Portfolio Inspired by DenCV.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>Made for Lam Roza with</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            <span>• Digital Economy Student</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
