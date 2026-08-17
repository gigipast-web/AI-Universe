import React, { useState } from 'react';
import { AIModel, AICategory, Language, SmartRecommendationResult } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CATEGORIES_LIST, AI_DATABASE } from '../data/aiDatabase';
import { 
  Sparkles, 
  Search, 
  Bot, 
  Star, 
  ArrowRight, 
  Zap, 
  ShieldAlert, 
  ExternalLink,
  Scale,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Layers
} from 'lucide-react';

interface HomeTabProps {
  currentLang: Language;
  onSelectCategory: (category: AICategory) => void;
  onSelectModel: (model: AIModel) => void;
  onOpenAgentWithPrompt: (prompt: string) => void;
  onAddToCompare: (modelId: string) => void;
  comparedIds: string[];
}

export const HomeTab: React.FC<HomeTabProps> = ({
  currentLang,
  onSelectCategory,
  onSelectModel,
  onOpenAgentWithPrompt,
  onAddToCompare,
  comparedIds
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const [searchQuery, setSearchQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommendationResult, setRecommendationResult] = useState<SmartRecommendationResult | null>(null);

  // Quick preset triggers
  const presets = [
    t.presetVideoAd,
    t.presetCodeRefactor,
    t.presetResearchPaper,
    t.presetLogoDesign,
    t.presetMusicTrack
  ];

  // Featured AI Models
  const featuredModels = AI_DATABASE.filter((m) => m.isFeatured);

  // Handle Smart Search Analysis via backend Gemini endpoint
  const handleSmartSearch = async (queryText: string) => {
    const q = queryText || searchQuery;
    if (!q.trim()) return;

    setIsAnalyzing(true);
    setRecommendationResult(null);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, lang: currentLang })
      });

      const data = await response.json();
      if (data.recommendation) {
        setRecommendationResult({
          query: q,
          bestAiId: data.recommendation.bestAiId,
          bestAiName: data.recommendation.bestAiName,
          confidence: data.recommendation.confidence || 95,
          reasoning: data.recommendation.reasoning,
          alternativeAiIds: data.recommendation.alternativeAiIds || ['claude', 'gemini']
        });
      }
    } catch (err) {
      console.error('Error analyzing prompt:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-16 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Hero Section */}
      <section className="relative text-center space-y-6 pt-6 sm:pt-12 pb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold shadow-sm animate-fade-in">
          <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span>Plateforme Universelle d'IA 2026 • Système d'Exploitation Multi-IA</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
          {t.heroTitle}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          {t.heroSubtitle}
        </p>

        {/* Smart Search Bar */}
        <div className="max-w-3xl mx-auto mt-8">
          <div className="relative flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-white border-2 border-slate-200 shadow-xl focus-within:border-indigo-600 transition-all">
            <div className="flex items-center gap-3 px-3 w-full sm:w-auto flex-1">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch(searchQuery)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm focus:outline-none py-2"
              />
            </div>

            <button
              onClick={() => handleSmartSearch(searchQuery)}
              disabled={isAnalyzing}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all shrink-0 disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Bot className="w-4 h-4 animate-spin" />
                  <span>Analyse Gemini...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{t.smartAnalyzeButton}</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Preset Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{t.quickPromptsTitle}</span>
            {presets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSearchQuery(preset);
                  handleSmartSearch(preset);
                }}
                className="px-3 py-1 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm transition-colors"
              >
                "{preset.substring(0, 32)}..."
              </button>
            ))}
          </div>
        </div>

        {/* Recommendation Widget Result (When Prompt Analyzed) */}
        {recommendationResult && (
          <div className="max-w-3xl mx-auto mt-8 p-6 bg-white border-2 border-indigo-500 rounded-2xl shadow-xl text-left space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Recommandation Gemini (Confiance {recommendationResult.confidence}%)
              </div>
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                AI Engine Result
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div>
                <span className="text-xs text-slate-500 block">Meilleur Modèle Recommandé :</span>
                <span className="text-xl font-bold text-slate-900">{recommendationResult.bestAiName}</span>
                <p className="text-xs text-slate-600 mt-1">{recommendationResult.reasoning}</p>
              </div>

              <button
                onClick={() => {
                  const targetModel = AI_DATABASE.find((m) => m.id === recommendationResult.bestAiId) || AI_DATABASE[0];
                  onSelectModel(targetModel);
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 shadow-sm"
              >
                <span>Fiche Modèle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Launch Orchestrator Action */}
            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Vous voulez orchestrer plusieurs IA pour réaliser ce projet de A à Z ?
              </span>
              <button
                onClick={() => onOpenAgentWithPrompt(recommendationResult.query)}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow"
              >
                <Bot className="w-4 h-4 text-indigo-400" />
                <span>Lancer dans l'AI Agent</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Featured & Trending Showcase Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-amber-500" />
              {t.featuredModelsTitle}
            </h2>
            <p className="text-xs text-slate-500">Les modèles les plus utilisés et performants sélectionnées par les experts</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredModels.slice(0, 6).map((model) => {
            const tagline = model.tagline[currentLang] || model.tagline.fr;
            const isCompared = comparedIds.includes(model.id);

            return (
              <div
                key={model.id}
                className="group relative bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-indigo-600 font-bold text-xl shadow-xs">
                        {model.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors">
                          {model.name}
                        </h3>
                        <span className="text-xs text-slate-500">{model.developer}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200/80 rounded-full">
                        {model.pricingModel}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {model.rating}
                      </span>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                    {tagline}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {model.capabilities.slice(0, 3).map((cap, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200/80"
                      >
                        {cap}
                      </span>
                    ))}
                    {model.capabilities.length > 3 && (
                      <span className="px-1.5 py-0.5 text-[10px] text-slate-400">
                        +{model.capabilities.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onAddToCompare(model.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                      isCompared
                        ? 'bg-amber-500 text-white font-bold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>{isCompared ? "Ajouté" : t.addToCompare}</span>
                  </button>

                  <button
                    onClick={() => onSelectModel(model)}
                    className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs"
                  >
                    <span>{t.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8 Categories Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.categoriesTitle}</h2>
          <p className="text-xs text-slate-500">{t.categoriesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES_LIST.map((cat) => {
            const catName = cat.name[currentLang] || cat.name.fr;
            const catDesc = cat.description[currentLang] || cat.description.fr;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group p-5 bg-white hover:bg-slate-50/80 border border-slate-200 hover:border-indigo-300 rounded-2xl cursor-pointer transition-all duration-200 flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 rounded-full">
                      {cat.count} IA
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors mb-1">
                    {catName}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {catDesc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-indigo-600">
                  <span>Explorer la catégorie</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Multi-AI Orchestrator Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white border border-slate-800 p-8 sm:p-12 shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/80 border border-indigo-700 text-indigo-300 text-xs font-bold">
            <Bot className="w-4 h-4 text-indigo-400 animate-bounce" />
            <span>Système d'Exploitation des IA</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.orchestratorHighlightTitle}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.orchestratorHighlightText}
          </p>

          <button
            onClick={() => onOpenAgentWithPrompt("Je veux créer une campagne publicitaire vidéo complète avec script, images de produits, vidéo et voix off.")}
            className="mt-4 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{t.launchOrchestratorButton}</span>
          </button>
        </div>
      </section>

    </div>
  );
};
