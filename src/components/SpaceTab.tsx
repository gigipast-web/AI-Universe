import React, { useState } from 'react';
import { AIModel, Language, OrchestrationResult, UserProfile, UserSubscription } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AI_DATABASE } from '../data/aiDatabase';
import { 
  FolderHeart, 
  Calculator, 
  History, 
  Trash2, 
  ExternalLink, 
  Plus, 
  Sparkles, 
  ArrowRight,
  Crown,
  UserCheck,
  Server,
  LogOut,
  Building2,
  Briefcase,
  Mail,
  ShieldCheck,
  RefreshCw,
  UserPlus,
  Smartphone
} from 'lucide-react';

interface SpaceTabProps {
  currentLang: Language;
  user: UserProfile | null;
  bookmarkedIds: string[];
  projectHistory: OrchestrationResult[];
  onToggleBookmark: (modelId: string) => void;
  onSelectModel: (model: AIModel) => void;
  onOpenExplore: () => void;
  openPricingModal: () => void;
  openAuthModal: () => void;
  onOpenPwaModal?: () => void;
  onLogout: () => void;
  onSyncServer: () => void;
  userSubscriptions: UserSubscription[];
  setUserSubscriptions: (subs: UserSubscription[]) => void;
  isSyncing: boolean;
}

export const SpaceTab: React.FC<SpaceTabProps> = ({
  currentLang,
  user,
  bookmarkedIds,
  projectHistory,
  onToggleBookmark,
  onSelectModel,
  onOpenExplore,
  openPricingModal,
  openAuthModal,
  onOpenPwaModal,
  onLogout,
  onSyncServer,
  userSubscriptions,
  setUserSubscriptions,
  isSyncing
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const [activeTab, setActiveTab] = useState<'bookmarks' | 'calc' | 'history'>('bookmarks');

  const [customSubName, setCustomSubName] = useState('');
  const [customSubPrice, setCustomSubPrice] = useState('');

  const bookmarkedModels = AI_DATABASE.filter((m) => bookmarkedIds.includes(m.id));

  // Total calculated cost
  const totalMonthlySpend = userSubscriptions
    .filter((s) => s.active)
    .reduce((sum, item) => sum + item.price, 0);

  const handleAddCustomSub = () => {
    if (!customSubName || !customSubPrice) return;
    setUserSubscriptions([
      ...userSubscriptions,
      { name: customSubName, price: parseFloat(customSubPrice) || 0, active: true }
    ]);
    setCustomSubName('');
    setCustomSubPrice('');
  };

  const toggleSubActive = (idx: number) => {
    const updated = [...userSubscriptions];
    updated[idx].active = !updated[idx].active;
    setUserSubscriptions(updated);
  };

  const removeSub = (idx: number) => {
    setUserSubscriptions(userSubscriptions.filter((_, i) => i !== idx));
  };

  // If user is not logged in / registered, present the Registration Gate
  if (!user) {
    return (
      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="p-8 sm:p-10 bg-white border-2 border-indigo-200 rounded-3xl shadow-xl text-center space-y-6 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-100 rounded-full blur-2xl opacity-60 pointer-events-none" />
          
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-md">
            <UserCheck className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-2xl mx-auto">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-extrabold rounded-full uppercase tracking-wider">
              Inscription Obligatoire
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Inscrivez-vous pour accéder à "Mon Espace"
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pour des raisons de sécurité et de persistance des données, vous devez créer un compte. Vos favoris, vos calculs d'abonnements et vos projets multi-IA seront automatiquement enregistrés et conservés sur notre serveur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left max-w-2xl mx-auto">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <Server className="w-5 h-5 text-indigo-600 mb-2" />
              <h4 className="text-xs font-bold text-slate-900">Sauvegarde Serveur</h4>
              <p className="text-[11px] text-slate-500 mt-1">Vos données restent synchronisées sur le serveur même en fermant le navigateur.</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <FolderHeart className="w-5 h-5 text-rose-500 mb-2" />
              <h4 className="text-xs font-bold text-slate-900">Favoris illimités</h4>
              <p className="text-[11px] text-slate-500 mt-1">Bookmarkez et organisez vos modèles d'IA préférés dans votre coffre-fort.</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <Crown className="w-5 h-5 text-amber-500 mb-2" />
              <h4 className="text-xs font-bold text-slate-900">Calculateur & Projets</h4>
              <p className="text-[11px] text-slate-500 mt-1">Estimez votre budget d'abonnements et conservez l'historique d'orchestration.</p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={openAuthModal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02]"
            >
              <UserPlus className="w-5 h-5" />
              <span>S'inscrire / Se Connecter Maintenant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenExplore}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
            >
              Continuer d'explorer le catalogue
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Registered User Profile Banner (Stored on Server) */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 border-2 border-indigo-400/40 flex items-center justify-center text-white font-black text-2xl shadow-md shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full ${
                user.plan === 'premium'
                  ? 'bg-amber-400 text-slate-950'
                  : user.plan === 'business'
                  ? 'bg-purple-400 text-slate-950'
                  : 'bg-slate-800 text-slate-300 border border-slate-700'
              }`}>
                Formule {user.plan.toUpperCase()}
              </span>
              <span className="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Inscrit sur Serveur
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-300 flex-wrap">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400" /> {user.email}
              </span>
              {user.role && (
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-amber-400" /> {user.role}
                </span>
              )}
              {user.company && (
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-cyan-400" /> {user.company}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Server Sync & PWA Controls */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-800 flex-wrap">
          {onOpenPwaModal && (
            <button
              onClick={onOpenPwaModal}
              className="px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-200 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
              title="Vérifier la conformité PWA et exporter vers PWABuilder"
            >
              <Smartphone className="w-3.5 h-3.5 text-indigo-400" />
              <span>PWA Builder</span>
            </button>
          )}

          <button
            onClick={onSyncServer}
            disabled={isSyncing}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
            title="Force la synchronisation des favoris et abonnements vers le serveur"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Sync...' : 'Synchroniser'}</span>
          </button>

          <button
            onClick={onLogout}
            className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      {/* Internal Space Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'bookmarks'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <FolderHeart className="w-4 h-4 text-rose-400" />
          <span>{t.bookmarksTab} ({bookmarkedModels.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('calc')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'calc'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{t.subscriptionCalcTab}</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'history'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <History className="w-4 h-4" />
          <span>{t.projectHistoryTab} ({projectHistory.length})</span>
        </button>
      </div>

      {/* TAB 1: Bookmarks */}
      {activeTab === 'bookmarks' && (
        <div>
          {bookmarkedModels.length === 0 ? (
            <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl max-w-xl mx-auto space-y-4 shadow-sm">
              <FolderHeart className="w-12 h-12 text-slate-400 mx-auto" />
              <p className="text-sm text-slate-500">{t.emptyBookmarks}</p>
              <button
                onClick={onOpenExplore}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
              >
                Explorer le catalogue
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedModels.map((model) => (
                <div
                  key={model.id}
                  className="p-6 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-slate-900 text-base">{model.name}</h3>
                      <button
                        onClick={() => onToggleBookmark(model.id)}
                        className="text-slate-400 hover:text-rose-600"
                        title="Retirer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                      {model.tagline[currentLang] || model.tagline.fr}
                    </p>
                  </div>
                  <button
                    onClick={() => onSelectModel(model)}
                    className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
                  >
                    Voir Fiche
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Subscription Budget Calculator */}
      {activeTab === 'calc' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-6 shadow-sm">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Calculateur de Budget d'Abonnements IA</h3>
                <p className="text-xs text-slate-500">Sélectionnez vos abonnements mensuels actuels pour estimer votre coût total</p>
              </div>
              <Calculator className="w-8 h-8 text-indigo-600" />
            </div>

            {/* List of subscriptions */}
            <div className="space-y-3">
              {userSubscriptions.map((sub, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    sub.active
                      ? 'bg-slate-50 border-indigo-300 text-slate-900'
                      : 'bg-slate-50/50 border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={sub.active}
                      onChange={() => toggleSubActive(idx)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold">{sub.name}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs font-extrabold text-amber-600">{sub.price} $ / mois</span>
                    <button
                      onClick={() => removeSub(idx)}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Custom Subscription */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="text"
                value={customSubName}
                onChange={(e) => setCustomSubName(e.target.value)}
                placeholder="Nom du service (ex: Runway Gen-3)"
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
              />
              <input
                type="number"
                value={customSubPrice}
                onChange={(e) => setCustomSubPrice(e.target.value)}
                placeholder="Prix en $/mois"
                className="w-full sm:w-28 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
              />
              <button
                onClick={handleAddCustomSub}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shrink-0 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter</span>
              </button>
            </div>

            {/* Total Summary */}
            <div className="p-4 bg-indigo-50 border-2 border-indigo-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-500 block">{t.calcTotalMonthly}</span>
                <span className="text-3xl font-extrabold text-slate-900">{totalMonthlySpend} $ / mois</span>
              </div>

              <div className="text-right">
                <button
                  onClick={openPricingModal}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-2 shadow-sm"
                >
                  <Crown className="w-4 h-4" />
                  <span>Substituer par AI Universe Premium ($19)</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-lg border border-slate-200">
              💡 {t.calcSavingsTip}
            </p>

          </div>
        </div>
      )}

      {/* TAB 3: Project History */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {projectHistory.length === 0 ? (
            <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl max-w-xl mx-auto space-y-4 shadow-sm">
              <History className="w-12 h-12 text-slate-400 mx-auto" />
              <p className="text-sm text-slate-500">{t.emptyProjects}</p>
            </div>
          ) : (
            projectHistory.map((proj, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-slate-200 rounded-2xl space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-base">{proj.projectName}</h3>
                  <span className="text-xs text-indigo-600 font-semibold">{proj.steps.length} Étapes d'IA</span>
                </div>
                <p className="text-xs text-slate-600">{proj.summary}</p>
                <div className="flex flex-wrap gap-2 text-[10px] text-slate-500">
                  <span>Temps estimé : {proj.estimatedTime}</span>
                  <span>•</span>
                  <span>Coût estimé : {proj.estimatedCost}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
