import React from 'react';
import { AIModel, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  X, 
  ExternalLink, 
  Star, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  Scale, 
  FolderPlus, 
  Sparkles, 
  Cpu, 
  Layers, 
  Globe 
} from 'lucide-react';

interface AIDetailModalProps {
  model: AIModel | null;
  onClose: () => void;
  currentLang: Language;
  onAddToCompare: (modelId: string) => void;
  onToggleBookmark: (modelId: string) => void;
  isCompared: boolean;
  isBookmarked: boolean;
}

export const AIDetailModal: React.FC<AIDetailModalProps> = ({
  model,
  onClose,
  currentLang,
  onAddToCompare,
  onToggleBookmark,
  isCompared,
  isBookmarked
}) => {
  if (!model) return null;

  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const pros = model.pros[currentLang] || model.pros.fr || [];
  const cons = model.cons[currentLang] || model.cons.fr || [];
  const tagline = model.tagline[currentLang] || model.tagline.fr || '';
  const description = model.description[currentLang] || model.description.fr || '';
  const bestFor = model.bestFor[currentLang] || model.bestFor.fr || '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header Banner */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-indigo-600 font-bold text-2xl shadow-xs">
              {model.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-slate-900">{model.name}</h2>
                {model.benchmarkScore && (
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 rounded-full">
                    {model.benchmarkScore}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">{tagline}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Par {model.developer}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-amber-600 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {model.rating} / 5
                </span>
                <span>•</span>
                <span className="uppercase font-semibold text-indigo-600">{model.pricingModel}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Main Description */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Présentation générale</h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {description}
            </p>
          </div>

          {/* Core Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">{t.specContextWindow}</span>
              <span className="text-sm font-bold text-indigo-700">{model.contextWindow}</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">{t.specPricing}</span>
              <span className="text-sm font-bold text-amber-600">{model.startingPrice}</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">{t.specSpeed}</span>
              <span className="text-sm font-bold text-emerald-600">{model.speedScore} / 10</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">{t.specHasApi}</span>
              <span className="text-sm font-bold text-purple-700">{model.hasApi ? "API disponible" : "Web UI uniquement"}</span>
            </div>
          </div>

          {/* Capabilities Badges */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Capacités & Fonctionnalités</h4>
            <div className="flex flex-wrap gap-2">
              {model.capabilities.map((cap, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs font-medium bg-slate-100 border border-slate-200 text-slate-700 rounded-lg flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-indigo-600" />
                  {cap}
                </span>
              ))}
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
              <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Points Forts
              </h5>
              <ul className="space-y-2 text-xs text-slate-700">
                {pros.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-4">
              <h5 className="text-xs font-bold text-rose-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-rose-600" /> Limites à Connaître
              </h5>
              <ul className="space-y-2 text-xs text-slate-700">
                {cons.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-600">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommended Use Cases */}
          {bestFor && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
              <h5 className="text-xs font-bold text-indigo-800 uppercase tracking-wider mb-1">
                {t.bestForLabel}
              </h5>
              <p className="text-xs text-slate-700 italic">
                "{bestFor}"
              </p>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCompare(model.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isCompared
                  ? 'bg-amber-500 text-white font-bold'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-xs'
              }`}
            >
              <Scale className="w-4 h-4" />
              {isCompared ? "Dans le comparateur" : t.addToCompare}
            </button>

            <button
              onClick={() => onToggleBookmark(model.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isBookmarked
                  ? 'bg-rose-500 text-white font-bold'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-xs'
              }`}
            >
              <FolderPlus className="w-4 h-4" />
              {isBookmarked ? "Enregistré" : "Favori"}
            </button>
          </div>

          <a
            href={model.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs"
          >
            <span>{t.visitWebsite}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};
