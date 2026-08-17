export type Language = 
  | 'fr' | 'en' | 'es' | 'de' | 'it' | 'pt' 
  | 'zh' | 'ja' | 'ko' | 'ar' | 'hi';

export type AICategory = 
  | 'chat'
  | 'image'
  | 'video'
  | 'audio'
  | 'code'
  | 'edu'
  | 'pro'
  | 'specialized';

export type PricingModel = 'free' | 'freemium' | 'paid' | 'open_source';

export interface AIModel {
  id: string;
  name: string;
  category: AICategory;
  tagline: Record<Language, string>;
  description: Record<Language, string>;
  developer: string;
  badge?: string;
  color: string;
  iconName: string;
  pricingModel: PricingModel;
  startingPrice: string;
  capabilities: string[];
  supportedLanguages: string[];
  rating: number;
  popularityScore: number;
  speedScore: number;
  accuracyScore: number;
  reasoningScore: number;
  creativityScore: number;
  contextWindow: string;
  hasApi: boolean;
  websiteUrl: string;
  pros: Record<Language, string[]>;
  cons: Record<Language, string[]>;
  bestFor: Record<Language, string>;
  isTrending?: boolean;
  isFeatured?: boolean;
  benchmarkScore?: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  stageType: 'script' | 'image' | 'video' | 'voice' | 'code' | 'translation';
  title: Record<Language, string>;
  description: Record<Language, string>;
  recommendedAiId: string;
  aiName: string;
  aiDeveloper: string;
  aiCategory: AICategory;
  promptTemplate: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  outputContent?: string;
  outputAudioBase64?: string;
  outputImageUrl?: string;
}

export interface OrchestrationResult {
  projectName: string;
  userGoal: string;
  summary: string;
  steps: WorkflowStep[];
  estimatedTime: string;
  estimatedCost: string;
  difficulty: string;
}

export interface SmartRecommendationResult {
  query: string;
  bestAiId: string;
  bestAiName: string;
  confidence: number;
  reasoning: string;
  suggestedWorkflow?: {
    title: string;
    steps: {
      category: AICategory;
      aiId: string;
      action: string;
    }[];
  };
  alternativeAiIds: string[];
}

export interface UserSubscription {
  name: string;
  price: number;
  active: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company?: string;
  role?: string;
  plan: 'free' | 'premium' | 'business';
  registeredAt: string;
  bookmarkedIds: string[];
  userSubscriptions: UserSubscription[];
  projectHistory: OrchestrationResult[];
}

export interface UserBookmark {
  aiId: string;
  addedAt: string;
  customNote?: string;
  tags?: string[];
}

export interface UserSubscriptionItem {
  id: string;
  aiId: string;
  planName: string;
  costMonthly: number;
  renewalDate: string;
  active: boolean;
}

export interface ComparisonFilter {
  selectedCategory?: AICategory;
  modelIds: string[];
}

export type TabType = 'home' | 'explore' | 'compare' | 'space' | 'agent';
