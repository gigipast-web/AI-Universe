import React from 'react';
import { TabType, Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  Sparkles, 
  Search, 
  Scale, 
  FolderHeart, 
  Bot, 
  Globe, 
  Crown,
  Zap,
  UserCheck,
  UserPlus,
  User
} from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  currentLang: Language;
  setLanguage: (lang: Language) => void;
  openPricingModal: () => void;
  compareCount: number;
  bookmarkCount: number;
  user: UserProfile | null;
  openAuthModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currentLang,
  setLanguage,
  openPricingModal,
  compareCount,
  bookmarkCount,
  user,
  openAuthModal
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 p-0.5 shadow-md shadow-indigo-500/15 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900">
                  AI Universe
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200/80 rounded-full">
                  2026 OS
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden md:block">
                {t.appTagline}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'home'
                  ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              {t.navHome}
            </button>

            <button
              onClick={() => setActiveTab('explore')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'explore'
                  ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <Search className="w-4 h-4 text-emerald-600" />
              {t.navExplore}
            </button>

            <button
              onClick={() => setActiveTab('compare')}
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'compare'
                  ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <Scale className="w-4 h-4 text-amber-600" />
              {t.navCompare}
              {compareCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-xs font-bold text-white bg-amber-500 rounded-full">
                  {compareCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('space')}
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'space'
                  ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <FolderHeart className="w-4 h-4 text-rose-500" />
              {t.navSpace}
              {bookmarkCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-xs font-bold text-white bg-rose-500 rounded-full">
                  {bookmarkCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('agent')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'agent'
                  ? 'bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white shadow-md ring-2 ring-indigo-400/30'
                  : 'text-indigo-700 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              <Bot className="w-4 h-4 text-indigo-600 animate-bounce" />
              {t.navAgent}
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-indigo-600 text-white rounded">
                HOT
              </span>
            </button>
          </nav>

          {/* Right Utilities: Language & Monetization Badge */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div className="relative group">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-xs font-medium border border-slate-200 text-slate-700 cursor-pointer shadow-sm">
                <Globe className="w-3.5 h-3.5 text-indigo-600" />
                <span>
                  {languages.find((l) => l.code === currentLang)?.flag}{' '}
                  {currentLang.toUpperCase()}
                </span>
              </div>

              {/* Dropdown menu */}
              <div className="absolute right-0 top-full mt-2 w-40 py-2 bg-white rounded-xl border border-slate-200 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                <div className="px-3 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Langue / Language
                </div>
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 hover:bg-slate-100 transition-colors ${
                      currentLang === l.code ? 'text-indigo-600 font-bold bg-indigo-50' : 'text-slate-700'
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Plan Badge */}
            <button
              onClick={openPricingModal}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 transition-all text-xs font-semibold shadow-xs"
            >
              <Crown className="w-3.5 h-3.5 text-amber-600" />
              <span>Formule :</span>
              <span className="font-bold">{user ? user.plan.toUpperCase() : 'Gratuit'}</span>
            </button>

            {/* User Profile / Auth Register Button */}
            {user ? (
              <button
                onClick={() => setActiveTab('space')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 transition-all text-xs text-indigo-950 font-bold shadow-xs"
              >
                <div className="w-6 h-6 rounded-md bg-indigo-600 text-white font-extrabold flex items-center justify-center text-[10px]">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name}</span>
              </button>
            ) : (
              <button
                onClick={openAuthModal}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-all hover:scale-105"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>S'inscrire</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-2 py-1.5 flex items-center justify-around shadow-sm">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-xs font-medium ${
            activeTab === 'home' ? 'text-indigo-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>{t.navHome}</span>
        </button>

        <button
          onClick={() => setActiveTab('explore')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-xs font-medium ${
            activeTab === 'explore' ? 'text-indigo-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>{t.navExplore}</span>
        </button>

        <button
          onClick={() => setActiveTab('compare')}
          className={`relative flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-xs font-medium ${
            activeTab === 'compare' ? 'text-indigo-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>{t.navCompare}</span>
          {compareCount > 0 && (
            <span className="absolute top-0 right-2 w-2 h-2 bg-amber-500 rounded-full"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('space')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-xs font-medium ${
            activeTab === 'space' ? 'text-indigo-600 font-bold' : 'text-slate-500'
          }`}
        >
          <FolderHeart className="w-4 h-4" />
          <span>{t.navSpace}</span>
        </button>

        <button
          onClick={() => setActiveTab('agent')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg text-xs font-bold ${
            activeTab === 'agent' ? 'text-indigo-600' : 'text-slate-600'
          }`}
        >
          <Bot className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span>{t.navAgent}</span>
        </button>
      </div>
    </header>
  );
};
