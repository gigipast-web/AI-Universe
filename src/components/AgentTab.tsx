import React, { useState, useEffect } from 'react';
import { Language, OrchestrationResult, WorkflowStep } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  Bot, 
  Sparkles, 
  Play, 
  CheckCircle2, 
  Copy, 
  Volume2, 
  Download, 
  ArrowRight, 
  Clock, 
  DollarSign, 
  Zap, 
  Cpu, 
  Film, 
  Music, 
  Code, 
  FileText, 
  Image as ImageIcon 
} from 'lucide-react';

interface AgentTabProps {
  currentLang: Language;
  initialPrompt?: string;
  onSaveProject: (project: OrchestrationResult) => void;
}

export const AgentTab: React.FC<AgentTabProps> = ({
  currentLang,
  initialPrompt = '',
  onSaveProject
}) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

  const [prompt, setPrompt] = useState(initialPrompt);
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [orchestrationData, setOrchestrationData] = useState<OrchestrationResult | null>(null);

  // Step Execution states
  const [executingStepIndex, setExecutingStepIndex] = useState<number | null>(null);
  const [isExecutingAll, setIsExecutingAll] = useState(false);
  const [stepOutputs, setStepOutputs] = useState<
    Record<number, { text?: string; audioBase64?: string; outputType?: string }>
  >({});

  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  useEffect(() => {
    if (initialPrompt && initialPrompt !== prompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  // Handle Orchestration Call
  const handleOrchestrate = async () => {
    if (!prompt.trim()) return;

    setIsOrchestrating(true);
    setOrchestrationData(null);
    setStepOutputs({});

    try {
      const response = await fetch('/api/agent/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: prompt, lang: currentLang })
      });

      const data = await response.json();
      if (data.orchestration) {
        setOrchestrationData(data.orchestration);
        onSaveProject(data.orchestration);
      }
    } catch (err) {
      console.error('Orchestration error:', err);
    } finally {
      setIsOrchestrating(false);
    }
  };

  // Execute a single step in the workflow
  const handleExecuteStep = async (step: WorkflowStep, idx: number) => {
    setExecutingStepIndex(idx);

    try {
      const response = await fetch('/api/agent/execute-step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stageType: step.stageType,
          promptTemplate: step.promptTemplate,
          aiName: step.aiName,
          lang: currentLang
        })
      });

      const result = await response.json();
      setStepOutputs((prev) => ({
        ...prev,
        [idx]: {
          text: result.text,
          audioBase64: result.audioBase64,
          outputType: result.outputType
        }
      }));
    } catch (err) {
      console.error('Execute step error:', err);
    } finally {
      setExecutingStepIndex(null);
    }
  };

  // Execute All Steps sequentially
  const handleExecuteAllSteps = async () => {
    if (!orchestrationData) return;
    setIsExecutingAll(true);

    for (let i = 0; i < orchestrationData.steps.length; i++) {
      const step = orchestrationData.steps[i];
      await handleExecuteStep(step, i);
    }

    setIsExecutingAll(false);
  };

  const handleCopyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(idx);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  // Get icon for stage type
  const getStageIcon = (type: string) => {
    switch (type) {
      case 'script':
      case 'text':
        return <FileText className="w-5 h-5 text-cyan-400" />;
      case 'image':
        return <ImageIcon className="w-5 h-5 text-indigo-400" />;
      case 'video':
        return <Film className="w-5 h-5 text-purple-400" />;
      case 'voice':
      case 'audio':
        return <Music className="w-5 h-5 text-rose-400" />;
      case 'code':
        return <Code className="w-5 h-5 text-emerald-400" />;
      default:
        return <Cpu className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-10 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="border-b border-slate-200 pb-6 text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold shadow-xs">
          <Bot className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span>Système d'Exploitation Multi-IA</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {t.agentTitle}
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          {t.agentSubtitle}
        </p>
      </div>

      {/* Goal Input Section */}
      <div className="max-w-3xl mx-auto p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          {t.agentPromptLabel}
        </label>

        <textarea
          rows={4}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={t.agentPromptPlaceholder}
          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 leading-relaxed resize-none"
        />

        <button
          onClick={handleOrchestrate}
          disabled={isOrchestrating || !prompt.trim()}
          className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xs transition-all disabled:opacity-50"
        >
          {isOrchestrating ? (
            <>
              <Bot className="w-5 h-5 animate-spin" />
              <span>{t.agentAnalyzingState}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <span>{t.agentAnalyzeButton}</span>
            </>
          )}
        </button>
      </div>

      {/* Orchestrated Pipeline Display */}
      {orchestrationData && (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          
          {/* Project Summary Banner */}
          <div className="p-6 bg-indigo-50 border border-indigo-200 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-700 bg-white px-2.5 py-1 rounded-full border border-indigo-200">
                Workflow Orchestré
              </span>
              <h2 className="text-2xl font-bold text-slate-900">{orchestrationData.projectName}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{orchestrationData.summary}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <div className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-indigo-100 space-y-1 shadow-xs">
                <div className="flex items-center gap-1.5 text-indigo-700 font-semibold">
                  <Clock className="w-3.5 h-3.5" /> {orchestrationData.estimatedTime}
                </div>
                <div className="flex items-center gap-1.5 text-amber-600 font-semibold">
                  <DollarSign className="w-3.5 h-3.5" /> {orchestrationData.estimatedCost}
                </div>
              </div>

              <button
                onClick={handleExecuteAllSteps}
                disabled={isExecutingAll}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
              >
                {isExecutingAll ? (
                  <>
                    <Zap className="w-4 h-4 animate-spin" />
                    <span>Exécution Globale...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Exécuter Tout le Pipeline</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sequential Pipeline Steps */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Séquence d'IA en 4 Étapes
            </h3>

            {orchestrationData.steps.map((step, idx) => {
              const output = stepOutputs[idx];
              const isStepRunning = executingStepIndex === idx;

              return (
                <div
                  key={idx}
                  className="relative p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 hover:border-slate-300 transition-colors"
                >
                  {/* Step Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                        {getStageIcon(step.stageType)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-indigo-600 uppercase">
                            Étape {step.stepNumber} • {step.stageType.toUpperCase()}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                      </div>
                    </div>

                    {/* Assigned AI Model Tag */}
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-amber-600 block">{step.aiName}</span>
                        <span className="text-[10px] text-slate-500">{step.aiDeveloper}</span>
                      </div>

                      <button
                        onClick={() => handleExecuteStep(step, idx)}
                        disabled={isStepRunning}
                        className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-50 shadow-xs"
                      >
                        {isStepRunning ? (
                          <>
                            <Zap className="w-3.5 h-3.5 animate-spin" />
                            <span>Génération...</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            <span>Générer</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Prompt Template */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase block">Prompt Injecté dans {step.aiName} :</span>
                    <p className="font-mono text-slate-800 leading-relaxed">{step.promptTemplate}</p>
                  </div>

                  {/* Output Display (If Executed) */}
                  {output && (
                    <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-3 animate-fade-in">
                      <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Résultat Généré avec Succès
                        </span>

                        {output.text && (
                          <button
                            onClick={() => handleCopyText(output.text!, idx)}
                            className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-emerald-200 rounded text-[10px] transition-colors"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{copiedStep === idx ? "Copié !" : "Copier"}</span>
                          </button>
                        )}
                      </div>

                      {/* Text output */}
                      {output.text && (
                        <div className="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap font-sans bg-white p-3 rounded-lg border border-emerald-100 shadow-xs">
                          {output.text}
                        </div>
                      )}

                      {/* Audio Output Player (Gemini TTS) */}
                      {output.audioBase64 && (
                        <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg space-y-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-indigo-800">
                            <Volume2 className="w-4 h-4 text-indigo-600 animate-pulse" />
                            <span>Lecteur Audio Synthétisé (Voix AI)</span>
                          </div>
                          <audio
                            controls
                            src={`data:audio/mp3;base64,${output.audioBase64}`}
                            className="w-full h-8"
                          />
                        </div>
                      )}
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
};
