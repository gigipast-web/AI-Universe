import React, { useState, useEffect } from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Crown, Check, X, Zap, Shield, Sparkles, CreditCard, ExternalLink, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface MonetizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  user: UserProfile | null;
  onPlanUpgraded?: (newPlan: 'free' | 'premium' | 'business') => void;
}

export const MonetizationModal: React.FC<MonetizationModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  user,
  onPlanUpgraded
}) => {
  const [stripeConfig, setStripeConfig] = useState<{ configured: boolean; mode: string } | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<'premium' | 'business' | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/stripe/config')
        .then((res) => res.json())
        .then((data) => {
          setStripeConfig(data);
        })
        .catch(() => {
          setStripeConfig({ configured: false, mode: 'sandbox_simulation' });
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const handleSubscribe = async (plan: 'premium' | 'business') => {
    setLoadingPlan(plan);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan,
          userId: user?.id,
          returnUrl: window.location.origin
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Impossible d'initier le paiement Stripe.");
      }

      if (data.mode === 'stripe_hosted' && data.url) {
        // Redirect to Stripe checkout page
        window.location.href = data.url;
      } else {
        // Sandbox simulation
        setSuccessMessage(`Abonnement ${data.planName || plan.toUpperCase()} activé avec succès !`);
        if (onPlanUpgraded) {
          onPlanUpgraded(plan);
        }
        setTimeout(() => {
          onClose();
        }, 1500);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur lors du traitement Stripe.");
    } finally {
      setLoadingPlan(null);
    }
  };

  const currentPlan = user?.plan || 'free';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{t.pricingModalTitle}</h3>
              <p className="text-xs text-slate-500">Paiement sécurisé par Stripe Checkout & Webhooks</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stripe Gateway Status Banner */}
        <div className="bg-indigo-50/70 px-6 py-2 border-b border-indigo-100 flex items-center justify-between text-xs text-indigo-900 font-medium">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-indigo-600" />
            <span>
              Passerelle de paiement : <strong>Stripe Payments API</strong>
            </span>
          </div>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
            stripeConfig?.configured
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-indigo-100 text-indigo-800'
          }`}>
            {stripeConfig?.configured ? '● Mode Stripe Live/Test Prêt' : '● Mode Sandbox / Dev Actif'}
          </span>
        </div>

        {/* Feedback Alerts */}
        {errorMessage && (
          <div className="m-4 mb-0 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="m-4 mb-0 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Free Tier */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-slate-700 uppercase tracking-wider">{t.freeTier}</span>
                {currentPlan === 'free' && (
                  <span className="px-2.5 py-1 text-xs font-bold text-slate-600 bg-slate-200/80 rounded-full">Actuel</span>
                )}
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-slate-900">0 €</span>
                <span className="text-xs text-slate-500"> / pour toujours</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-600 mb-6">
                {t.planFreeFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors shadow-xs"
            >
              {currentPlan === 'free' ? 'Votre formule actuelle' : 'Plan Découverte'}
            </button>
          </div>

          {/* Premium Tier (Featured) */}
          <div className="relative bg-indigo-50/60 border-2 border-indigo-600 rounded-xl p-6 flex flex-col justify-between shadow-sm">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-full shadow-xs">
              Recommandé / Best Value
            </div>
            <div>
              <div className="flex items-center justify-between mb-4 mt-2">
                <span className="text-sm font-semibold text-indigo-800 uppercase tracking-wider">{t.premiumTier}</span>
                <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-slate-900">19 €</span>
                <span className="text-xs text-slate-500"> / mois</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700 mb-6">
                {t.planPremiumFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              disabled={loadingPlan !== null || currentPlan === 'premium'}
              onClick={() => handleSubscribe('premium')}
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loadingPlan === 'premium' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Traitement Stripe...</span>
                </>
              ) : currentPlan === 'premium' ? (
                <span>Plan Actif ✓</span>
              ) : (
                <>
                  <span>Passer au Premium (Stripe)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {/* Business Tier */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-amber-800 uppercase tracking-wider">{t.businessTier}</span>
                <Zap className="w-4 h-4 text-amber-600" />
              </div>
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-slate-900">49 €</span>
                <span className="text-xs text-slate-500"> / mois / équipe</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-600 mb-6">
                {t.planBusinessFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              disabled={loadingPlan !== null || currentPlan === 'business'}
              onClick={() => handleSubscribe('business')}
              className="w-full py-2.5 rounded-lg border border-amber-300 bg-white hover:bg-amber-50 text-amber-800 font-semibold text-xs transition-colors shadow-xs flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loadingPlan === 'business' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Traitement Stripe...</span>
                </>
              ) : currentPlan === 'business' ? (
                <span>Plan Équipe Actif ✓</span>
              ) : (
                <>
                  <span>Rejoindre Business (Stripe)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-emerald-600" />
          <span>Garantie de remboursement 14 jours. Facturation gérée en toute sécurité par Stripe.</span>
        </div>
      </div>
    </div>
  );
};
