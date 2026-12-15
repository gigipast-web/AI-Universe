import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Sparkles, Globe, Shield, Zap, Heart, Smartphone } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  onOpenPwaModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onOpenPwaModal }) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-xl text-white">AI Universe</span>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            {t.appTagline}. Référence, compare et orchestre automatiquement les modèles d'intelligence artificielle les plus performants au monde.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-400" /> API Sécurisées
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-indigo-400" /> 11 Langues
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> Gemini 3.6 Powered
            </span>
            {onOpenPwaModal && (
              <button
                onClick={onOpenPwaModal}
                className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" /> PWA Builder
              </button>
            )}
          </div>
        </div>

        {/* Categories Column */}
        <div>
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">
            Catégories
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>IA Conversationnelles (ChatGPT, Claude, Gemini)</li>
            <li>IA Image & Graphisme (Midjourney, Flux)</li>
            <li>IA Vidéo & Animation (Veo, Runway)</li>
            <li>IA Audio & Voix (Suno, ElevenLabs)</li>
            <li>IA Programmation (Cursor, Copilot)</li>
          </ul>
        </div>

        {/* Platform Info */}
        <div>
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">
            Plateforme OS
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>Annuaire Universel</li>
            <li>Comparateur d'IA Côte à Côte</li>
            <li>Orchestrateur Multi-IA Agent</li>
            <li>Calculateur de Budget Subscriptions</li>
            <li>Moteur de Recommandation Gemini</li>
            {onOpenPwaModal && (
              <li>
                <button
                  onClick={onOpenPwaModal}
                  className="text-indigo-400 hover:underline"
                >
                  PWA &amp; Web Manifest
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <div>
          © 2026 AI Universe Platform. All rights reserved.
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href="/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 hover:text-indigo-400 transition-colors underline"
          >
            Politique de Confidentialité
          </a>
          <span className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" /> for AI Innovators worldwide.
          </span>
        </div>
      </div>
    </footer>
  );
};
