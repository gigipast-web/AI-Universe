import React from 'react';
import { AIModel, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AI_DATABASE } from '../data/aiDatabase';
import { 
  Scale, 
  X, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Star, 
  Zap, 
  ExternalLink,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';

interface CompareTabProps {
  currentLang: Language;
  comparedIds: string[];
  onRemoveFromCompare: (modelId: string) => void;
  onClearCompare: () => void;
  onSelectModel: (model: AIModel) => void;
  onOpenExplore: () => void;
}

export const CompareTab: React.FC<CompareTabProps> = ({
  currentLang,
  comparedIds,
  onRemoveFromCompare,
  onClearCompare,
  onSelectModel,
  onOpenExplore
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const modelsToCompare = AI_DATABASE.filter((m) => comparedIds.includes(m.id));

  return (
    <div className="space-y-8 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <Scale className="w-8 h-8 text-amber-500" />
            {t.compareTitle}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {t.compareSubtitle}
          </p>
        </div>

        {modelsToCompare.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenExplore}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4 text-white" />
              <span>{t.addModelToCompareBtn}</span>
            </button>

            <button
              onClick={onClearCompare}
              className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1.5"
            >
              <X className="w-4 h-4" />
              <span>{t.clearCompare}</span>
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {modelsToCompare.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl max-w-xl mx-auto space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto">
            <Scale className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Comparateur vide</h3>
          <p className="text-xs text-slate-500">
            {t.compareEmptyState}
          </p>
          <button
            onClick={onOpenExplore}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm"
          >
            {t.addModelToCompareBtn}
          </button>
        </div>
      ) : (
        /* Comparison Table Grid */
        <div className="overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-slate-200 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <table className="w-full text-left border-collapse min-w-[700px]">
            
            {/* Header Row: Model Cards */}
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-4 w-48 text-xs font-bold text-slate-500 bg-slate-50 sticky left-0 z-10">
                  Caractéristiques
                </th>
                {modelsToCompare.map((model) => (
                  <th key={model.id} className="p-4 min-w-[220px] bg-white relative border-l border-slate-200">
                    <button
                      onClick={() => onRemoveFromCompare(model.id)}
                      className="absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-indigo-600 font-bold text-lg">
                        {model.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{model.name}</h3>
                        <span className="text-[10px] text-slate-500 block">{model.developer}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectModel(model)}
                      className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs mt-2 transition-all shadow-xs"
                    >
                      Voir Fiche
                    </button>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 text-xs">
              
              {/* Rating Row */}
              <tr className="bg-slate-50/50">
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  {t.specRating}
                </td>
                {modelsToCompare.map((m) => (
                  <td key={m.id} className="p-4 border-l border-slate-200 text-amber-600 font-bold">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      <span>{m.rating} / 5</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Speed Score Row */}
              <tr>
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  {t.specSpeed}
                </td>
                {modelsToCompare.map((m) => (
                  <td key={m.id} className="p-4 border-l border-slate-200 font-bold text-emerald-600">
                    {m.speedScore} / 10
                  </td>
                ))}
              </tr>

              {/* Context Window Row */}
              <tr className="bg-slate-50/50">
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  {t.specContextWindow}
                </td>
                {modelsToCompare.map((m) => (
                  <td key={m.id} className="p-4 border-l border-slate-200 text-indigo-700 font-bold">
                    {m.contextWindow}
                  </td>
                ))}
              </tr>

              {/* Pricing Model Row */}
              <tr>
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  {t.specPricing}
                </td>
                {modelsToCompare.map((m) => (
                  <td key={m.id} className="p-4 border-l border-slate-200">
                    <span className="px-2 py-0.5 font-bold uppercase text-amber-800 bg-amber-50 border border-amber-200/80 rounded-full text-[10px]">
                      {m.pricingModel}
                    </span>
                    <span className="block text-[10px] text-slate-500 mt-1">{m.startingPrice}</span>
                  </td>
                ))}
              </tr>

              {/* API Availability Row */}
              <tr className="bg-slate-50/50">
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  {t.specHasApi}
                </td>
                {modelsToCompare.map((m) => (
                  <td key={m.id} className="p-4 border-l border-slate-200 font-semibold text-slate-800">
                    {m.hasApi ? (
                      <span className="text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> API Disponible
                      </span>
                    ) : (
                      <span className="text-rose-600 flex items-center gap-1">
                        <XCircle className="w-4 h-4 text-rose-600" /> Non disponible
                      </span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Benchmark Score Row */}
              <tr>
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  Benchmark Score
                </td>
                {modelsToCompare.map((m) => (
                  <td key={m.id} className="p-4 border-l border-slate-200 font-bold text-slate-800">
                    {m.benchmarkScore || "N/A"}
                  </td>
                ))}
              </tr>

              {/* Pros Row */}
              <tr className="bg-slate-50/50">
                <td className="p-4 font-semibold text-slate-700 sticky left-0 bg-slate-50 z-10">
                  Points Forts
                </td>
                {modelsToCompare.map((m) => {
                  const pros = m.pros[currentLang] || m.pros.fr || [];
                  return (
                    <td key={m.id} className="p-4 border-l border-slate-200">
                      <ul className="space-y-1 text-slate-600">
                        {pros.map((p, i) => (
                          <li key={i} className="flex items-start gap-1">
                            <span className="text-emerald-600">•</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  );
                })}
              </tr>

            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
