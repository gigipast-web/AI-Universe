import React, { useState, useMemo } from 'react';
import { AIModel, AICategory, Language, PricingModel } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { CATEGORIES_LIST, AI_DATABASE } from '../data/aiDatabase';
import { 
  Search, 
  Filter, 
  Star, 
  Scale, 
  FolderPlus, 
  ExternalLink, 
  ArrowRight, 
  Grid, 
  List, 
  Sparkles,
  Zap
} from 'lucide-react';

interface ExploreTabProps {
  currentLang: Language;
  selectedCategoryFilter?: AICategory;
  onSelectModel: (model: AIModel) => void;
  onAddToCompare: (modelId: string) => void;
  onToggleBookmark: (modelId: string) => void;
  comparedIds: string[];
  bookmarkedIds: string[];
}

export const ExploreTab: React.FC<ExploreTabProps> = ({
  currentLang,
  selectedCategoryFilter,
  onSelectModel,
  onAddToCompare,
  onToggleBookmark,
  comparedIds,
  bookmarkedIds
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AICategory | 'all'>(selectedCategoryFilter || 'all');
  const [activePricing, setActivePricing] = useState<PricingModel | 'all'>('all');
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'speed'>('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter and sort models
  const filteredModels = useMemo(() => {
    return AI_DATABASE.filter((model) => {
      // Category filter
      if (activeCategory !== 'all' && model.category !== activeCategory) {
        return false;
      }

      // Pricing filter
      if (activePricing !== 'all' && model.pricingModel !== activePricing) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const nameMatch = model.name.toLowerCase().includes(q);
        const devMatch = model.developer.toLowerCase().includes(q);
        const tagFr = (model.tagline.fr || '').toLowerCase().includes(q);
        const tagEn = (model.tagline.en || '').toLowerCase().includes(q);
        const capMatch = model.capabilities.some((c) => c.toLowerCase().includes(q));

        if (!nameMatch && !devMatch && !tagFr && !tagEn && !capMatch) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'speed') return b.speedScore - a.speedScore;
      return b.popularityScore - a.popularityScore;
    });
  }, [activeCategory, activePricing, searchQuery, sortBy]);

  return (
    <div className="space-y-8 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title & Filter Controls Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{t.navExplore}</h1>
          <p className="text-xs text-slate-500 mt-1">
            Explorez plus de 45 modèles d'IA mondiaux classés et mis à jour quotidiennement
          </p>
        </div>

        {/* View mode toggle & item count */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500">
            {filteredModels.length} IA trouvées
          </span>

          <div className="flex items-center bg-white border border-slate-200 p-1 rounded-lg shadow-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md ${
                viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md ${
                viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
        
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par nom, capacité, auteur..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
          />
        </div>

        {/* Category Selector */}
        <div>
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value as any)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
          >
            <option value="all">{t.allCategories}</option>
            {CATEGORIES_LIST.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name[currentLang] || c.name.fr} ({c.count})
              </option>
            ))}
          </select>
        </div>

        {/* Pricing Selector */}
        <div>
          <select
            value={activePricing}
            onChange={(e) => setActivePricing(e.target.value as any)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
          >
            <option value="all">{t.allPricings}</option>
            <option value="free">{t.pricingFree}</option>
            <option value="freemium">{t.pricingFreemium}</option>
            <option value="paid">{t.pricingPaid}</option>
            <option value="open_source">{t.pricingOpenSource}</option>
          </select>
        </div>

        {/* Sort By Selector */}
        <div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600"
          >
            <option value="popularity">{t.sortPopularity}</option>
            <option value="rating">{t.sortRating}</option>
            <option value="speed">{t.sortSpeed}</option>
          </select>
        </div>

      </div>

      {/* Category Chips Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeCategory === 'all'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          {t.allCategories}
        </button>
        {CATEGORIES_LIST.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === c.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {c.name[currentLang] || c.name.fr}
          </button>
        ))}
      </div>

      {/* Catalog Display */}
      {filteredModels.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs">
          <p className="text-sm text-slate-500">{t.searchNoResults}</p>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map((model) => {
            const tagline = model.tagline[currentLang] || model.tagline.fr;
            const isCompared = comparedIds.includes(model.id);
            const isBookmarked = bookmarkedIds.includes(model.id);

            return (
              <div
                key={model.id}
                className="group relative bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div>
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
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800 bg-amber-50 border border-amber-200/80 rounded-full">
                        {model.pricingModel}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {model.rating}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                    {tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {model.capabilities.slice(0, 3).map((cap, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200/80"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onAddToCompare(model.id)}
                      className={`p-2 rounded-lg text-xs font-semibold transition-all ${
                        isCompared
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      title={t.addToCompare}
                    >
                      <Scale className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onToggleBookmark(model.id)}
                      className={`p-2 rounded-lg text-xs font-semibold transition-all ${
                        isBookmarked
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                      title="Favori"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                    </button>
                  </div>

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
      ) : (
        /* LIST VIEW */
        <div className="space-y-3">
          {filteredModels.map((model) => {
            const tagline = model.tagline[currentLang] || model.tagline.fr;
            const isCompared = comparedIds.includes(model.id);
            const isBookmarked = bookmarkedIds.includes(model.id);

            return (
              <div
                key={model.id}
                className="p-4 bg-white border border-slate-200 hover:border-slate-300 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all shadow-xs"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-indigo-600 font-bold text-lg shrink-0">
                    {model.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">{model.name}</h3>
                      <span className="text-xs text-slate-500">({model.developer})</span>
                      <span className="px-2 py-0.5 text-[10px] uppercase font-bold text-amber-800 bg-amber-50 rounded-full border border-amber-200/60">
                        {model.pricingModel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">{tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                  <button
                    onClick={() => onAddToCompare(model.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                      isCompared ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{isCompared ? "Ajouté" : "Comparer"}</span>
                  </button>

                  <button
                    onClick={() => onSelectModel(model)}
                    className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
                  >
                    {t.viewDetails}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
