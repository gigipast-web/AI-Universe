import { Language } from '../types';

export interface TranslationSchema {
  // Navigation & Header
  appName: string;
  appTagline: string;
  navHome: string;
  navExplore: string;
  navCompare: string;
  navSpace: string;
  navAgent: string;
  pricingModalTitle: string;
  freeTier: string;
  premiumTier: string;
  businessTier: string;
  selectPlan: string;
  currentPlan: string;
  
  // Hero & Search
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchButton: string;
  smartAnalyzeButton: string;
  quickPromptsTitle: string;
  
  // Quick Presets
  presetVideoAd: string;
  presetCodeRefactor: string;
  presetResearchPaper: string;
  presetLogoDesign: string;
  presetMusicTrack: string;

  // Home Page
  featuredModelsTitle: string;
  trendingBadge: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  orchestratorHighlightTitle: string;
  orchestratorHighlightText: string;
  launchOrchestratorButton: string;

  // Explore Page
  filterCategory: string;
  allCategories: string;
  filterPricing: string;
  allPricings: string;
  pricingFree: string;
  pricingFreemium: string;
  pricingPaid: string;
  pricingOpenSource: string;
  sortBy: string;
  sortPopularity: string;
  sortRating: string;
  sortSpeed: string;
  searchNoResults: string;
  viewDetails: string;
  addToCompare: string;
  removeFromCompare: string;
  bookmarkAdded: string;
  visitWebsite: string;

  // Compare Page
  compareTitle: string;
  compareSubtitle: string;
  selectModelToCompare: string;
  compareEmptyState: string;
  addModelToCompareBtn: string;
  clearCompare: string;
  specContextWindow: string;
  specPricing: string;
  specRating: string;
  specSpeed: string;
  specAccuracy: string;
  specReasoning: string;
  specCreativity: string;
  specHasApi: string;
  specDeveloper: string;
  prosAndCons: string;
  bestForLabel: string;

  // My Space Page
  mySpaceTitle: string;
  bookmarksTab: string;
  subscriptionCalcTab: string;
  projectHistoryTab: string;
  emptyBookmarks: string;
  emptyProjects: string;
  calcTotalMonthly: string;
  calcSavingsTip: string;
  addSubscription: string;
  planFreeFeatures: string[];
  planPremiumFeatures: string[];
  planBusinessFeatures: string[];

  // AI Agent & Orchestrator Page
  agentTitle: string;
  agentSubtitle: string;
  agentPromptLabel: string;
  agentPromptPlaceholder: string;
  agentAnalyzeButton: string;
  agentAnalyzingState: string;
  orchestrationPipelineTitle: string;
  executeWorkflowButton: string;
  executingWorkflowState: string;
  workflowCompletedTitle: string;
  generatedOutputLabel: string;
  copyOutputButton: string;
  downloadAudioButton: string;

  // Language names
  langFr: string;
  langEn: string;
  langEs: string;
  langDe: string;
  langIt: string;
  langPt: string;
  langZh: string;
  langJa: string;
  langKo: string;
  langAr: string;
  langHi: string;
}

const enTranslation: TranslationSchema = {
  appName: "AI Universe",
  appTagline: "Universal Platform for the World's Best AIs",
  navHome: "Home",
  navExplore: "Explore",
  navCompare: "Compare",
  navSpace: "My Space",
  navAgent: "AI Agent",
  pricingModalTitle: "Choose Your AI Universe Plan",
  freeTier: "Free",
  premiumTier: "Premium",
  businessTier: "Business",
  selectPlan: "Select Plan",
  currentPlan: "Current Plan",

  heroTitle: "The universal ecosystem to discover, compare, and orchestrate top AI models",
  heroSubtitle: "Describe your goal. Our smart engine selects and coordinates the optimal AIs to fulfill your project.",
  searchPlaceholder: "What task do you want to accomplish today? (e.g. create a bilingual video ad)",
  searchButton: "Search",
  smartAnalyzeButton: "Smart Analysis",
  quickPromptsTitle: "Popular Prompts:",

  presetVideoAd: "Create a bilingual video ad in French and English with voiceover",
  presetCodeRefactor: "Refactor a React TypeScript project using Tailwind v4",
  presetResearchPaper: "Analyze peer-reviewed medical research papers",
  presetLogoDesign: "Design a sleek modern logo with crisp typography",
  presetMusicTrack: "Generate a 30-second cinematic soundtrack",

  featuredModelsTitle: "Featured & Trending AI Models",
  trendingBadge: "Trending",
  categoriesTitle: "8 Specialized Categories",
  categoriesSubtitle: "Find the ideal tool categorized by domain expertise and capabilities",
  orchestratorHighlightTitle: "Beyond a Directory: Multi-AI Orchestrator Engine",
  orchestratorHighlightText: "Automatically chain ChatGPT for scripts, Flux for visuals, ElevenLabs for voice, and Veo for video in a single workflow.",
  launchOrchestratorButton: "Open Orchestrator Agent",

  filterCategory: "Category",
  allCategories: "All Categories",
  filterPricing: "Pricing Model",
  allPricings: "All Pricing",
  pricingFree: "Free",
  pricingFreemium: "Freemium",
  pricingPaid: "Paid",
  pricingOpenSource: "Open Source",
  sortBy: "Sort By",
  sortPopularity: "Popularity",
  sortRating: "Expert Rating",
  sortSpeed: "Generation Speed",
  searchNoResults: "No AI models matched your search criteria.",
  viewDetails: "View Details",
  addToCompare: "Compare",
  removeFromCompare: "Remove",
  bookmarkAdded: "Added to Bookmarks",
  visitWebsite: "Visit Official Site",

  compareTitle: "Side-by-Side AI Comparator",
  compareSubtitle: "Simultaneously analyze performance, pricing, context windows, and features across 2 to 4 AI models.",
  selectModelToCompare: "Select a model to compare",
  compareEmptyState: "Add at least 2 AI models from the catalog to build a side-by-side comparison table.",
  addModelToCompareBtn: "Add AI to Comparator",
  clearCompare: "Reset Comparison",
  specContextWindow: "Context Window",
  specPricing: "Pricing / Subscription",
  specRating: "Overall Rating",
  specSpeed: "Speed Score",
  specAccuracy: "Accuracy & Fidelity",
  specReasoning: "Reasoning Capability",
  specCreativity: "Visual / Prose Creativity",
  specHasApi: "API Availability",
  specDeveloper: "Developer / Publisher",
  prosAndCons: "Pros & Limitations",
  bestForLabel: "Best Recommended For",

  mySpaceTitle: "My Personal Space & Tracker",
  bookmarksTab: "My Bookmarks",
  subscriptionCalcTab: "Subscription Calculator",
  projectHistoryTab: "Orchestrated Projects",
  emptyBookmarks: "You haven't bookmarked any AI models yet.",
  emptyProjects: "No orchestrated projects yet.",
  calcTotalMonthly: "Estimated Monthly AI Spend:",
  calcSavingsTip: "Savings Tip: AI Universe Premium centralizes access to multiple AI workflows for just $19/mo!",
  addSubscription: "Add Subscription",
  planFreeFeatures: [
    "Unlimited access to universal directory",
    "Multilingual search engine",
    "Compare up to 2 AIs side-by-side",
    "Full model specs & official links"
  ],
  planPremiumFeatures: [
    "All Free features included",
    "Unlimited Multi-AI Orchestrator Agent",
    "Direct script & voiceover generation",
    "Custom multi-step workflow pipelines",
    "Compare up to 4 AIs simultaneously",
    "Subscription spend calculator"
  ],
  planBusinessFeatures: [
    "All Premium features included",
    "Centralized API access for teams",
    "Automated batch workflows",
    "Consolidated team billing",
    "24/7 Priority support"
  ],

  agentTitle: "AI Agent: Multi-AI Operating System",
  agentSubtitle: "State your complex project. The agent analyzes your query and orchestrates the best sequence of AIs to bring it to life.",
  agentPromptLabel: "Project Goal Description:",
  agentPromptPlaceholder: "e.g. I want to build a video ad for my restaurant with a compelling script, dish imagery, ambient video, and a warm voiceover.",
  agentAnalyzeButton: "Generate AI Workflow & Pipeline",
  agentAnalyzingState: "Analyzing prompt with Gemini 3.6...",
  orchestrationPipelineTitle: "Optimal AI Pipeline Detected",
  executeWorkflowButton: "Launch Project & Generate Content",
  executingWorkflowState: "Executing multi-AI workflow pipeline...",
  workflowCompletedTitle: "Project Successfully Orchestrated!",
  generatedOutputLabel: "Workflow Output:",
  copyOutputButton: "Copy Text",
  downloadAudioButton: "Listen / Download Audio (TTS)",

  langFr: "French",
  langEn: "English",
  langEs: "Spanish",
  langDe: "German",
  langIt: "Italian",
  langPt: "Portuguese",
  langZh: "Chinese",
  langJa: "Japanese",
  langKo: "Korean",
  langAr: "Arabic",
  langHi: "Hindi"
};

function createLanguageFallback(langName: string): TranslationSchema {
  return {
    ...enTranslation,
    appTagline: `Universal Platform for World-Class AIs (${langName})`,
    langFr: "French",
    langEn: "English",
    langEs: "Spanish",
    langDe: "German",
    langIt: "Italian",
    langPt: "Portuguese",
    langZh: "Chinese",
    langJa: "Japanese",
    langKo: "Korean",
    langAr: "Arabic",
    langHi: "Hindi"
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    appName: "AI Universe",
    appTagline: "Plateforme Universelle des Meilleures IA du Monde",
    navHome: "Accueil",
    navExplore: "Explorer",
    navCompare: "Comparateur",
    navSpace: "Mon espace",
    navAgent: "AI Agent",
    pricingModalTitle: "Choisissez votre formule AI Universe",
    freeTier: "Gratuit",
    premiumTier: "Premium",
    businessTier: "Business",
    selectPlan: "Choisir cette formule",
    currentPlan: "Formule Actuelle",

    heroTitle: "L'écosystème universel pour découvrir, comparer et orchestrer les meilleures IA",
    heroSubtitle: "Décrivez votre besoin. Notre moteur intelligent choisit et orchestre les modèles optimaux pour réaliser votre projet.",
    searchPlaceholder: "Quelle tâche voulez-vous accomplir aujourd'hui ? (ex: créer une pub vidéo FR/EN)",
    searchButton: "Rechercher",
    smartAnalyzeButton: "Analyse Intelligente",
    quickPromptsTitle: "Exemples fréquents :",

    presetVideoAd: "Créer une publicité vidéo bilingue FR/EN avec voix off",
    presetCodeRefactor: "Refondre un projet React TypeScript en Tailwind v4",
    presetResearchPaper: "Analyser des articles scientifiques médicales",
    presetLogoDesign: "Concevoir un logo moderne avec typographie nette",
    presetMusicTrack: "Générer une bande son cinématographique 30s",

    featuredModelsTitle: "Modèles d'IA Incontournables & Tendances",
    trendingBadge: "Tendance",
    categoriesTitle: "8 Catégories Spécialisées",
    categoriesSubtitle: "Trouvez l'outil idéal classé par domaine d'expertise et capacités",
    orchestratorHighlightTitle: "Au-delà du simple annuaire : L'Orchestrateur Multi-IA",
    orchestratorHighlightText: "Combinez automatiquement ChatGPT pour le script, Flux pour les visuels, ElevenLabs pour la voix et Veo pour la vidéo en une seule commande.",
    launchOrchestratorButton: "Ouvrir l'Agent Orchestrateur",

    filterCategory: "Catégorie",
    allCategories: "Toutes les catégories",
    filterPricing: "Modèle de prix",
    allPricings: "Tous les prix",
    pricingFree: "Gratuit",
    pricingFreemium: "Freemium",
    pricingPaid: "Payant",
    pricingOpenSource: "Open Source",
    sortBy: "Trier par",
    sortPopularity: "Popularité",
    sortRating: "Note d'experts",
    sortSpeed: "Vitesse de génération",
    searchNoResults: "Aucune IA ne correspond à vos critères de recherche.",
    viewDetails: "Fiche complète",
    addToCompare: "Comparer",
    removeFromCompare: "Retirer",
    bookmarkAdded: "Ajouté aux favoris",
    visitWebsite: "Ouvrir le site officiel",

    compareTitle: "Comparateur d'IA Côte à Côte",
    compareSubtitle: "Analysez simultanément les performances, prix, fenêtres contextuelles et capacités de 2 à 4 modèles.",
    selectModelToCompare: "Sélectionnez un modèle à comparer",
    compareEmptyState: "Ajoutez au moins 2 IA depuis le catalogue pour générer le tableau comparatif.",
    addModelToCompareBtn: "Ajouter une IA au comparateur",
    clearCompare: "Réinitialiser la comparaison",
    specContextWindow: "Fenêtre de contexte",
    specPricing: "Abonnement / Tarif",
    specRating: "Note globale",
    specSpeed: "Indice de Vitesse",
    specAccuracy: "Précision & Fidélité",
    specReasoning: "Capacité de Raisonnement",
    specCreativity: "Créativité Visuelle / Prosaïque",
    specHasApi: "Disponibilité de l'API",
    specDeveloper: "Éditeur / Développeur",
    prosAndCons: "Points Forts & Limites",
    bestForLabel: "Recommandé pour",

    mySpaceTitle: "Mon Espace Personnel & Suivi",
    bookmarksTab: "Mes Favoris",
    subscriptionCalcTab: "Calculateur d'Abonnements",
    projectHistoryTab: "Projets Orchestrés",
    emptyBookmarks: "Vous n'avez pas encore ajouté d'IA à vos favoris.",
    emptyProjects: "Aucun projet exécuté pour le moment.",
    calcTotalMonthly: "Budget Mensuel IA Estimé :",
    calcSavingsTip: "Astuce d'économie : La formule AI Universe Premium centralise l'accès à plusieurs modèles pour seulement $19/mois !",
    addSubscription: "Ajouter un abonnement",
    planFreeFeatures: [
      "Accès illimité à l'annuaire universel",
      "Moteur de recherche multilingue",
      "Comparateur côte à côte jusqu'à 2 IA",
      "Fiches détaillées et liens officiels"
    ],
    planPremiumFeatures: [
      "Toutes les fonctions de la version Gratuite",
      "Agent Orchestrateur Multi-IA illimité",
      "Exécution directe des scripts & voix off",
      "Génération de workflows personnalisés",
      "Comparateur étendu jusqu'à 4 IA simultanées",
      "Calculateur de budget d'abonnements"
    ],
    planBusinessFeatures: [
      "Toutes les fonctionnalités Premium",
      "Accès API centralisé pour équipes",
      "Workflows automatisés en lot (Batching)",
      "Facturation d'équipe groupée",
      "Support prioritaire 24/7"
    ],

    agentTitle: "AI Agent : Système d'Exploitation Multi-IA",
    agentSubtitle: "Exprimez votre projet complexe. L'agent analyse votre demande et orchestre la meilleure séquence d'IA pour le concrétiser.",
    agentPromptLabel: "Description de votre objectif :",
    agentPromptPlaceholder: "ex: Je veux créer une publicité vidéo de 30s pour mon restaurant français avec un script accrocheur, des visuels de plats, une vidéo d'ambiance et une voix off chaleureuse.",
    agentAnalyzeButton: "Générer la Répartition & Workflow",
    agentAnalyzingState: "Analyse de la demande par Gemini 3.6...",
    orchestrationPipelineTitle: "Séquence d'Orchestration Optimale Détectée",
    executeWorkflowButton: "Lancer le Projet & Générer le Contenu",
    executingWorkflowState: "Exécution du pipeline multi-IA en cours...",
    workflowCompletedTitle: "Projet Orchestré avec Succès !",
    generatedOutputLabel: "Résultat du Workflow :",
    copyOutputButton: "Copier le texte",
    downloadAudioButton: "Écouter / Télécharger l'Audio (TTS)",

    langFr: "Français",
    langEn: "English",
    langEs: "Español",
    langDe: "Deutsch",
    langIt: "Italiano",
    langPt: "Português",
    langZh: "中文",
    langJa: "日本語",
    langKo: "한국어",
    langAr: "العربية",
    langHi: "हिन्दी"
  },
  en: enTranslation,
  es: {
    appName: "AI Universe",
    appTagline: "Plataforma Universal de las Mejores IA del Mundo",
    navHome: "Inicio",
    navExplore: "Explorar",
    navCompare: "Comparador",
    navSpace: "Mi Espacio",
    navAgent: "Agente IA",
    pricingModalTitle: "Elige tu Plan en AI Universe",
    freeTier: "Gratis",
    premiumTier: "Premium",
    businessTier: "Empresa",
    selectPlan: "Elegir Plan",
    currentPlan: "Plan Actual",

    heroTitle: "El ecosistema universal para descubrir, comparar y orquestar las mejores IA",
    heroSubtitle: "Describe tu objetivo. Nuestro motor inteligente selecciona y orquesta las IA ideales.",
    searchPlaceholder: "¿Qué tarea quieres realizar hoy? (ej. anuncio de video bilingüe)",
    searchButton: "Buscar",
    smartAnalyzeButton: "Análisis Inteligente",
    quickPromptsTitle: "Ejemplos rápidos:",

    presetVideoAd: "Crear un anuncio en video bilingüe con locución",
    presetCodeRefactor: "Refactorizar código React TypeScript a Tailwind v4",
    presetResearchPaper: "Analizar publicaciones médicas y científicas",
    presetLogoDesign: "Diseñar un logo moderno con tipografía clara",
    presetMusicTrack: "Generar una banda sonora cinematográfica de 30s",

    featuredModelsTitle: "Modelos de IA Destacados y Tendencias",
    trendingBadge: "Tendencia",
    categoriesTitle: "8 Categorías Especializadas",
    categoriesSubtitle: "Encuentra la herramienta ideal organizada por especialidad",
    orchestratorHighlightTitle: "Más que un directorio: Orquestador Multi-IA",
    orchestratorHighlightText: "Combina ChatGPT para texto, Flux para imágenes, ElevenLabs para voz y Veo para video en un solo flujo.",
    launchOrchestratorButton: "Abrir Agente Orquestador",

    filterCategory: "Categoría",
    allCategories: "Todas las categorías",
    filterPricing: "Modelo de precio",
    allPricings: "Todos los precios",
    pricingFree: "Gratis",
    pricingFreemium: "Freemium",
    pricingPaid: "De Pago",
    pricingOpenSource: "Código Abierto",
    sortBy: "Ordenar por",
    sortPopularity: "Popularidad",
    sortRating: "Valoración",
    sortSpeed: "Velocidad",
    searchNoResults: "No se encontraron modelos de IA con esos criterios.",
    viewDetails: "Ver Detalles",
    addToCompare: "Comparar",
    removeFromCompare: "Quitar",
    bookmarkAdded: "Añadido a Favoritos",
    visitWebsite: "Visitar Sitio Oficial",

    compareTitle: "Comparador de IA Lado a Lado",
    compareSubtitle: "Analiza el rendimiento, precios, ventanas de contexto y características de 2 a 4 IA.",
    selectModelToCompare: "Selecciona un modelo para comparar",
    compareEmptyState: "Añade al menos 2 modelos de IA para generar la tabla comparativa.",
    addModelToCompareBtn: "Añadir IA al Comparador",
    clearCompare: "Limpiar Comparación",
    specContextWindow: "Ventana de Contexto",
    specPricing: "Precio / Suscripción",
    specRating: "Puntuación Global",
    specSpeed: "Velocidad",
    specAccuracy: "Precisión y Fidelidad",
    specReasoning: "Razonamiento",
    specCreativity: "Creatividad Visual/Escrita",
    specHasApi: "Disponibilidad de API",
    specDeveloper: "Desarrollador",
    prosAndCons: "Pros y Limitaciones",
    bestForLabel: "Recomendado Para",

    mySpaceTitle: "Mi Espacio Personal",
    bookmarksTab: "Mis Favoritos",
    subscriptionCalcTab: "Calculadora de Suscripciones",
    projectHistoryTab: "Proyectos Orquestados",
    emptyBookmarks: "Aún no has guardado ninguna IA en favoritos.",
    emptyProjects: "No hay proyectos orquestados aún.",
    calcTotalMonthly: "Gasto Mensual Estimado en IA:",
    calcSavingsTip: "Consejo de Ahorro: ¡AI Universe Premium centraliza múltiples herramientas por solo $19/mes!",
    addSubscription: "Añadir Suscripción",
    planFreeFeatures: [
      "Acceso ilimitado al directorio universal",
      "Buscador multilingüe",
      "Compara hasta 2 IA lado a lado",
      "Especificaciones completas y enlaces oficiales"
    ],
    planPremiumFeatures: [
      "Incluye todo el plan Gratuito",
      "Agente Orquestador Multi-IA ilimitado",
      "Generación directa de scripts y voz",
      "Workflows personalizados multi-paso",
      "Compara hasta 4 IA simultáneamente",
      "Calculadora de gasto en suscripciones"
    ],
    planBusinessFeatures: [
      "Incluye todo el plan Premium",
      "Acceso a API centralizada para equipos",
      "Automatización de workflows en lote",
      "Facturación de equipo consolidada",
      "Soporte prioritario 24/7"
    ],

    agentTitle: "Agente IA: Sistema Operativo Multi-IA",
    agentSubtitle: "Describe tu proyecto complejo. El agente analiza la solicitud y orquesta la mejor secuencia de IA.",
    agentPromptLabel: "Descripción del Proyecto:",
    agentPromptPlaceholder: "ej. Quiero crear un video publicitario de 30s para mi restaurante con guion, imágenes de platillos y locución cálida.",
    agentAnalyzeButton: "Generar Workflow y Pipeline",
    agentAnalyzingState: "Analizando solicitud con Gemini 3.6...",
    orchestrationPipelineTitle: "Secuencia de IA Óptima Detectada",
    executeWorkflowButton: "Lanzar Proyecto y Generar Contenido",
    executingWorkflowState: "Ejecutando workflow multi-IA...",
    workflowCompletedTitle: "¡Proyecto Orquestado con Éxito!",
    generatedOutputLabel: "Resultado del Workflow:",
    copyOutputButton: "Copiar Texto",
    downloadAudioButton: "Escuchar / Descargar Audio (TTS)",

    langFr: "Francés",
    langEn: "Inglés",
    langEs: "Español",
    langDe: "Alemán",
    langIt: "Italiano",
    langPt: "Portugués",
    langZh: "Chino",
    langJa: "Japonés",
    langKo: "Coreano",
    langAr: "Árabe",
    langHi: "Hindi"
  },
  de: createLanguageFallback('German'),
  it: createLanguageFallback('Italian'),
  pt: createLanguageFallback('Portuguese'),
  zh: createLanguageFallback('Chinese'),
  ja: createLanguageFallback('Japanese'),
  ko: createLanguageFallback('Korean'),
  ar: createLanguageFallback('Arabic'),
  hi: createLanguageFallback('Hindi')
};
