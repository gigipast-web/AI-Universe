import React, { useState, useEffect, useCallback } from 'react';
import { TabType, Language, AIModel, AICategory, OrchestrationResult, UserProfile, UserSubscription } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeTab } from './components/HomeTab';
import { ExploreTab } from './components/ExploreTab';
import { CompareTab } from './components/CompareTab';
import { SpaceTab } from './components/SpaceTab';
import { AgentTab } from './components/AgentTab';
import { AIDetailModal } from './components/AIDetailModal';
import { MonetizationModal } from './components/MonetizationModal';
import { AuthModal } from './components/AuthModal';
import { PWAModal } from './components/PWAModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [currentLang, setLanguage] = useState<Language>('fr');

  // User & Server Persistence state
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Comparison list
  const [comparedIds, setComparedIds] = useState<string[]>(['chatgpt', 'claude']);

  // Bookmarks list
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['chatgpt', 'claude', 'flux', 'elevenlabs']);

  // Subscription calculator state
  const [userSubscriptions, setUserSubscriptions] = useState<UserSubscription[]>([
    { name: 'ChatGPT Plus (GPT-4o)', price: 20, active: true },
    { name: 'Claude Pro (Claude 3.7)', price: 20, active: true },
    { name: 'Midjourney Standard', price: 30, active: true },
    { name: 'ElevenLabs Creator', price: 22, active: false },
    { name: 'Cursor Pro', price: 20, active: false }
  ]);

  // Project history
  const [projectHistory, setProjectHistory] = useState<OrchestrationResult[]>([]);

  // Modals state
  const [selectedDetailModel, setSelectedDetailModel] = useState<AIModel | null>(null);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  // Agent prompt transfer
  const [agentInitialPrompt, setAgentInitialPrompt] = useState('');

  // Category filter transfer
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<AICategory | undefined>(undefined);

  // Load existing session on mount & check for Stripe payment return params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentSuccess = params.get('payment_success');
    const upgradedPlan = params.get('plan') as 'premium' | 'business' | null;

    const savedUserId = localStorage.getItem('ai_universe_user_id');
    if (savedUserId) {
      fetch(`/api/user/me?userId=${savedUserId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.user) {
            let updatedUser = data.user;
            if (paymentSuccess === 'true' && upgradedPlan) {
              updatedUser = { ...updatedUser, plan: upgradedPlan };
              // Sync updated plan to server
              fetch('/api/user/sync', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: updatedUser.id, plan: upgradedPlan })
              }).catch(() => {});
            }
            setUser(updatedUser);
            if (data.user.bookmarkedIds) setBookmarkedIds(data.user.bookmarkedIds);
            if (data.user.userSubscriptions) setUserSubscriptions(data.user.userSubscriptions);
            if (data.user.projectHistory) setProjectHistory(data.user.projectHistory);
          }
        })
        .catch((err) => console.warn("Failed to load user session from server:", err));
    }

    // Clean URL params after processing
    if (paymentSuccess) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handlePlanUpgraded = (newPlan: 'free' | 'premium' | 'business') => {
    if (user) {
      setUser({ ...user, plan: newPlan });
      syncWithServer();
    }
  };

  // Sync state with server whenever user changes bookmarks, subscriptions, or projects
  const syncWithServer = useCallback(async () => {
    if (!user) return;
    setIsSyncing(true);
    try {
      await fetch('/api/user/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          bookmarkedIds,
          userSubscriptions,
          projectHistory,
          plan: user.plan
        })
      });
    } catch (err) {
      console.error("Server sync failed:", err);
    } finally {
      setIsSyncing(false);
    }
  }, [user, bookmarkedIds, userSubscriptions, projectHistory]);

  const handleAuthSuccess = (loggedUser: UserProfile) => {
    setUser(loggedUser);
    localStorage.setItem('ai_universe_user_id', loggedUser.id);
    if (loggedUser.bookmarkedIds) setBookmarkedIds(loggedUser.bookmarkedIds);
    if (loggedUser.userSubscriptions) setUserSubscriptions(loggedUser.userSubscriptions);
    if (loggedUser.projectHistory) setProjectHistory(loggedUser.projectHistory);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ai_universe_user_id');
    setActiveTab('home');
  };

  // Toggle comparison
  const handleAddToCompare = (modelId: string) => {
    if (comparedIds.includes(modelId)) {
      setComparedIds(comparedIds.filter((id) => id !== modelId));
    } else {
      if (comparedIds.length >= 4) {
        alert("Le comparateur est limité à 4 modèles simultanés.");
        return;
      }
      setComparedIds([...comparedIds, modelId]);
    }
  };

  const handleRemoveFromCompare = (modelId: string) => {
    setComparedIds(comparedIds.filter((id) => id !== modelId));
  };

  const handleClearCompare = () => {
    setComparedIds([]);
  };

  // Toggle bookmark
  const handleToggleBookmark = (modelId: string) => {
    setBookmarkedIds((prev) => {
      const updated = prev.includes(modelId)
        ? prev.filter((id) => id !== modelId)
        : [...prev, modelId];
      return updated;
    });
  };

  // Open Category from Home
  const handleSelectCategoryFromHome = (category: AICategory) => {
    setSelectedCategoryFilter(category);
    setActiveTab('explore');
  };

  // Open Agent with prompt
  const handleOpenAgentWithPrompt = (prompt: string) => {
    setAgentInitialPrompt(prompt);
    setActiveTab('agent');
  };

  // Save project history
  const handleSaveProject = (project: OrchestrationResult) => {
    setProjectHistory((prev) => [project, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
        setLanguage={setLanguage}
        openPricingModal={() => setIsPricingModalOpen(true)}
        compareCount={comparedIds.length}
        bookmarkCount={bookmarkedIds.length}
        user={user}
        openAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeTab
            currentLang={currentLang}
            onSelectCategory={handleSelectCategoryFromHome}
            onSelectModel={(model) => setSelectedDetailModel(model)}
            onOpenAgentWithPrompt={handleOpenAgentWithPrompt}
            onAddToCompare={handleAddToCompare}
            comparedIds={comparedIds}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreTab
            currentLang={currentLang}
            selectedCategoryFilter={selectedCategoryFilter}
            onSelectModel={(model) => setSelectedDetailModel(model)}
            onAddToCompare={handleAddToCompare}
            onToggleBookmark={handleToggleBookmark}
            comparedIds={comparedIds}
            bookmarkedIds={bookmarkedIds}
          />
        )}

        {activeTab === 'compare' && (
          <CompareTab
            currentLang={currentLang}
            comparedIds={comparedIds}
            onRemoveFromCompare={handleRemoveFromCompare}
            onClearCompare={handleClearCompare}
            onSelectModel={(model) => setSelectedDetailModel(model)}
            onOpenExplore={() => setActiveTab('explore')}
          />
        )}

        {activeTab === 'space' && (
          <SpaceTab
            currentLang={currentLang}
            user={user}
            bookmarkedIds={bookmarkedIds}
            projectHistory={projectHistory}
            onToggleBookmark={handleToggleBookmark}
            onSelectModel={(model) => setSelectedDetailModel(model)}
            onOpenExplore={() => setActiveTab('explore')}
            openPricingModal={() => setIsPricingModalOpen(true)}
            openAuthModal={() => setIsAuthModalOpen(true)}
            onOpenPwaModal={() => setIsPwaModalOpen(true)}
            onLogout={handleLogout}
            onSyncServer={syncWithServer}
            userSubscriptions={userSubscriptions}
            setUserSubscriptions={setUserSubscriptions}
            isSyncing={isSyncing}
          />
        )}

        {activeTab === 'agent' && (
          <AgentTab
            currentLang={currentLang}
            initialPrompt={agentInitialPrompt}
            onSaveProject={handleSaveProject}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        onOpenPwaModal={() => setIsPwaModalOpen(true)}
      />

      {/* Model Detail Modal */}
      <AIDetailModal
        model={selectedDetailModel}
        onClose={() => setSelectedDetailModel(null)}
        currentLang={currentLang}
        onAddToCompare={handleAddToCompare}
        onToggleBookmark={handleToggleBookmark}
        isCompared={selectedDetailModel ? comparedIds.includes(selectedDetailModel.id) : false}
        isBookmarked={selectedDetailModel ? bookmarkedIds.includes(selectedDetailModel.id) : false}
      />

      {/* Pricing / Monetization Modal */}
      <MonetizationModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        currentLang={currentLang}
        user={user}
        onPlanUpgraded={handlePlanUpgraded}
      />

      {/* Registration / Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        currentLang={currentLang}
      />

      {/* PWA Builder & Manifest Diagnostic Modal */}
      <PWAModal
        isOpen={isPwaModalOpen}
        onClose={() => setIsPwaModalOpen(false)}
      />

    </div>
  );
}

