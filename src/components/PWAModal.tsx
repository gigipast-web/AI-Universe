import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Check, 
  X, 
  Download, 
  Code, 
  Layers, 
  AlertCircle,
  RefreshCw
} from 'lucide-react';

interface PWAModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAModal: React.FC<PWAModalProps> = ({ isOpen, onClose }) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [manifestData, setManifestData] = useState<string>('');
  const [status, setStatus] = useState<{
    manifest: boolean | null;
    sw: boolean | null;
    icon: boolean | null;
  }>({
    manifest: null,
    sw: null,
    icon: null
  });
  const [isChecking, setIsChecking] = useState(false);

  // App URLs
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const manifestUrl = `${currentOrigin}/manifest.json`;
  const pwaBuilderUrl = `https://www.pwabuilder.com?url=${encodeURIComponent(currentOrigin)}`;

  const checkPwaAssets = async () => {
    setIsChecking(true);
    try {
      // 1. Check Manifest
      const manifestRes = await fetch('/manifest.json');
      const isManifestOk = manifestRes.ok && manifestRes.headers.get('content-type')?.includes('json');
      if (manifestRes.ok) {
        const text = await manifestRes.text();
        setManifestData(text);
      }

      // 2. Check Service Worker
      const swRes = await fetch('/sw.js');
      const isSwOk = swRes.ok;

      // 3. Check PNG Icons (512x512 & 192x192)
      const [icon512Res, icon192Res] = await Promise.all([
        fetch('/icons/icon-512.png'),
        fetch('/icons/icon-192.png')
      ]);
      const isIconOk =
        icon512Res.ok &&
        icon192Res.ok &&
        Boolean(icon512Res.headers.get('content-type')?.includes('image/png')) &&
        Boolean(icon192Res.headers.get('content-type')?.includes('image/png'));

      setStatus({
        manifest: Boolean(isManifestOk),
        sw: Boolean(isSwOk),
        icon: Boolean(isIconOk)
      });
    } catch (err) {
      console.error("Error checking PWA assets:", err);
      setStatus({ manifest: false, sw: false, icon: false });
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      checkPwaAssets();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(manifestUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleCopyJson = () => {
    if (manifestData) {
      navigator.clipboard.writeText(manifestData);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Diagnostic &amp; Intégration PWA Builder</h3>
              <p className="text-xs text-slate-400">Web Manifest, Service Worker et installation App Store / Play Store</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">

          {/* Diagnostic Checks */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">État des fichiers PWA sur le serveur</h4>
              <button
                onClick={checkPwaAssets}
                disabled={isChecking}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${isChecking ? 'animate-spin' : ''}`} />
                <span>Tester à nouveau</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2.5">
                <CheckCircle2 className={`w-5 h-5 ${status.manifest ? 'text-emerald-500' : 'text-slate-300'}`} />
                <div>
                  <div className="text-xs font-bold text-slate-900">manifest.json</div>
                  <div className="text-[10px] text-slate-500">{status.manifest ? 'HTTP 200 (Actif)' : 'Vérification...'}</div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2.5">
                <CheckCircle2 className={`w-5 h-5 ${status.sw ? 'text-emerald-500' : 'text-slate-300'}`} />
                <div>
                  <div className="text-xs font-bold text-slate-900">sw.js (Service Worker)</div>
                  <div className="text-[10px] text-slate-500">{status.sw ? 'HTTP 200 (Actif)' : 'Vérification...'}</div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2.5">
                <CheckCircle2 className={`w-5 h-5 ${status.icon ? 'text-emerald-500' : 'text-slate-300'}`} />
                <div>
                  <div className="text-xs font-bold text-slate-900">Icônes PNG 512 &amp; 192</div>
                  <div className="text-[10px] text-slate-500">{status.icon ? 'image/png (Valide)' : 'Vérification...'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Direct PNG Icon Preview & Download (512x512 & 192x192) */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Télécharger les icônes PNG (Play Store &amp; PWA)
                </h4>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                Format PNG binaire valide
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/icons/icon-512.png"
                    alt="Icône AI Universe 512x512"
                    className="w-12 h-12 rounded-xl border border-slate-200 shadow-xs bg-slate-900"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">icon-512.png</div>
                    <div className="text-[11px] text-slate-500">512 × 512 px • Google Play</div>
                  </div>
                </div>
                <a
                  href="/icons/icon-512.png?download=1"
                  download="icon-512.png"
                  className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PNG</span>
                </a>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/icons/icon-192.png"
                    alt="Icône AI Universe 192x192"
                    className="w-12 h-12 rounded-xl border border-slate-200 shadow-xs bg-slate-900"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">icon-192.png</div>
                    <div className="text-[11px] text-slate-500">192 × 192 px • Manifest PWA</div>
                  </div>
                </div>
                <a
                  href="/icons/icon-192.png?download=1"
                  download="icon-192.png"
                  className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PNG</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="/icons/icon-512-maskable.png?download=1"
                download="icon-512-maskable.png"
                className="text-[11px] text-slate-600 hover:text-indigo-600 font-medium underline flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                <span>Télécharger 512×512 Maskable</span>
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="/icons/icon-192-maskable.png?download=1"
                download="icon-192-maskable.png"
                className="text-[11px] text-slate-600 hover:text-indigo-600 font-medium underline flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                <span>Télécharger 192×192 Maskable</span>
              </a>
            </div>
          </div>

          {/* Important Tip about PWABuilder with AI Studio URLs */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Pourquoi PWABuilder peut avoir du mal à voir l'URL de test interne ?</span>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              Les robots d'analyse externes de PWABuilder ne peuvent pas accéder aux liens privés protégés par session Google. 
              Pour une détection immédiate dans PWABuilder :
            </p>
            <ol className="list-decimal list-inside text-xs text-amber-900 space-y-1 font-medium pl-1">
              <li>Utilisez l'URL publique partagée ou déployée de l'application.</li>
              <li>Ou collez directement le <strong>JSON du Manifest</strong> ci-dessous dans l'éditeur de PWABuilder.</li>
            </ol>
          </div>

          {/* Google Play Package Name Information */}
          <div className="p-3.5 bg-indigo-50/80 border border-indigo-200 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
              <span>Nom de package Google Play (Package ID)</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-200/70 text-indigo-800 font-semibold">Requis par votre Play Console</span>
            </div>
            <div className="flex items-center justify-between gap-2 p-2 bg-white rounded-lg border border-indigo-100 font-mono text-xs text-indigo-900">
              <span className="font-bold">plateforme.universelle.d.ia</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText("plateforme.universelle.d.ia");
                }}
                className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-semibold text-xs shrink-0 transition-colors"
              >
                Copier
              </button>
            </div>
          </div>

          {/* Direct Copy Actions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Liens &amp; Contenu pour PWABuilder</h4>
            
            <div className="p-3.5 bg-slate-900 rounded-xl flex items-center justify-between gap-2 text-slate-200 text-xs font-mono overflow-hidden">
              <span className="truncate">{manifestUrl}</span>
              <button
                onClick={handleCopyUrl}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? 'Copié !' : 'Copier Lien'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyJson}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                {copiedJson ? <Check className="w-4 h-4 text-emerald-600" /> : <Code className="w-4 h-4 text-indigo-600" />}
                <span>{copiedJson ? 'JSON du Manifest copié dans le presse-papier !' : 'Copier tout le code Manifest JSON'}</span>
              </button>
              <a
                href="/manifest.json"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-slate-600" />
                <span>Ouvrir</span>
              </a>
            </div>

            {/* Privacy Policy Box for Google Play Console */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>URL Règles de Confidentialité (Google Play Console)</span>
                <a
                  href="/privacy"
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Consulter</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center justify-between gap-2 p-2 bg-white rounded-lg border border-slate-200 font-mono text-[11px] text-slate-700">
                <span className="truncate">{`${currentOrigin}/privacy`}</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`${currentOrigin}/privacy`);
                  }}
                  className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-sans font-semibold text-[11px] shrink-0"
                >
                  Copier
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Conforme aux normes W3C Web Manifest &amp; PWA Service Worker.
          </div>
          <a
            href={pwaBuilderUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-[1.02]"
          >
            <span>Ouvrir sur PWABuilder.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
};
