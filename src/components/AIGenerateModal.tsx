import React, { useState, useEffect } from 'react';
import { X, Sparkles, KeyRound, ShieldCheck, Wand2, Trash2, Loader2 } from 'lucide-react';
import type { PatternItem } from '../types';
import { synthesizeMotifFromPrompt } from '../engine/motifs';

interface AIGenerateModalProps {
  open: boolean;
  onClose: () => void;
  onPatternCreated: (pattern: PatternItem) => void;
}

type Provider = 'openai' | 'gemini';

const STORAGE_KEY_PROVIDER = 'akki_byok_provider';
const STORAGE_KEY_API = 'akki_byok_key';

const PRESET_PROMPTS = [
  'Banarasi bridal silk border with peacock motifs and antique zari gold filigree',
  'Modern minimalist terracotta Scandinavian geometric textile repeat on warm linen',
  'Emerald silk botanical lotus jaal with fine metallic brass vines, seamless tile',
  'Royal indigo & cyan Mughal geometric star block print with ivory stippled dots',
];

export const AIGenerateModal: React.FC<AIGenerateModalProps> = ({
  open,
  onClose,
  onPatternCreated,
}) => {
  const [prompt, setPrompt] = useState(PRESET_PROMPTS[0]);
  const [provider, setProvider] = useState<Provider>('openai');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedProv = localStorage.getItem(STORAGE_KEY_PROVIDER) as Provider | null;
    const savedKey = localStorage.getItem(STORAGE_KEY_API);
    if (savedProv === 'openai' || savedProv === 'gemini') setProvider(savedProv);
    if (savedKey) setApiKey(savedKey);
  }, [open]);

  if (!open) return null;

  const saveKey = (val: string, prov: Provider) => {
    setApiKey(val);
    setProvider(prov);
    if (val.trim()) {
      localStorage.setItem(STORAGE_KEY_API, val.trim());
      localStorage.setItem(STORAGE_KEY_PROVIDER, prov);
    }
  };

  const clearKey = () => {
    setApiKey('');
    localStorage.removeItem(STORAGE_KEY_API);
    setError(null);
  };

  const loadImageToPattern = (src: string, title: string, origin: 'ai-generated'): Promise<PatternItem> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 512;
        const ctx = c.getContext('2d')!;
        ctx.drawImage(img, 0, 0, 512, 512);
        resolve({
          id: 'ai-' + Date.now(),
          name: title.length > 28 ? title.slice(0, 28) + '…' : title,
          subtitle: `${provider === 'openai' ? 'OpenAI' : 'Gemini'} · Live AI Repeat`,
          origin,
          canvas: c,
          thumbnailUrl: c.toDataURL('image/png'),
          prompt: title,
        });
      };
      img.onerror = () => reject(new Error('Could not decode generated image.'));
      img.src = src;
    });

  const handleLiveGenerate = async () => {
    if (!apiKey.trim()) {
      setError('Add an OpenAI or Gemini API key above, or use "Synthesize Procedural Variant" for free right now.');
      return;
    }
    setLoading(true);
    setError(null);
    const fullPrompt = `Seamless flat top-down textile fabric pattern tile, no shadows, no folds, crisp print-ready surface design: ${prompt}`;

    try {
      if (provider === 'openai') {
        const res = await fetch('https://api.openai.com/v1/images/generations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey.trim()}`,
          },
          body: JSON.stringify({
            model: 'dall-e-3',
            prompt: fullPrompt,
            n: 1,
            size: '1024x1024',
            response_format: 'b64_json',
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message || 'OpenAI API request failed');
        const b64 = data?.data?.[0]?.b64_json;
        if (!b64) throw new Error('No image data returned by OpenAI');
        const pattern = await loadImageToPattern(`data:image/png;base64,${b64}`, prompt, 'ai-generated');
        onPatternCreated(pattern);
        onClose();
      } else {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(
            apiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              instances: [{ prompt: fullPrompt }],
              parameters: { sampleCount: 1, aspectRatio: '1:1' },
            }),
          }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message || 'Gemini Imagen API request failed');
        const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
        if (!b64) throw new Error('No image data returned by Gemini Imagen');
        const pattern = await loadImageToPattern(`data:image/png;base64,${b64}`, prompt, 'ai-generated');
        onPatternCreated(pattern);
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleProcedural = () => {
    const pattern = synthesizeMotifFromPrompt(prompt);
    onPatternCreated(pattern);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-[#13161F] border border-[#252A3D] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#252A3D] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#22D3EE]" />
            <div>
              <h2 className="text-base font-semibold text-[#F4F5F7]">Prompt-to-Pattern Studio (BYOK)</h2>
              <p className="text-xs text-[#94A3B8]">
                Generate live AI motifs with your own key, or synthesize a deterministic variant locally
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F4F5F7] hover:bg-[#1C2030] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Prompt Presets */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
              Textile Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="Describe the weave, motif, cultural craft, and palette..."
              className="w-full rounded-xl bg-[#0A0B0F] border border-[#252A3D] focus:border-[#D4AF37] focus:outline-none p-3 text-sm text-[#F4F5F7] placeholder-[#64748B]"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {PRESET_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(p)}
                  className="text-[11px] px-2.5 py-1 rounded-md bg-[#1C2030] hover:bg-[#252B40] text-[#94A3B8] hover:text-[#F4F5F7] border border-[#252A3D] transition-colors cursor-pointer text-left"
                >
                  Preset {idx + 1}: {p.slice(0, 34)}…
                </button>
              ))}
            </div>
          </div>

          {/* Optional BYOK Provider & Key */}
          <div className="rounded-xl bg-[#0A0B0F] border border-[#252A3D] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
                <KeyRound className="w-4 h-4 text-[#D4AF37]" />
                <span>Optional Bring-Your-Own API Key</span>
              </div>
              <div className="flex items-center gap-1 bg-[#13161F] p-0.5 rounded-lg border border-[#252A3D]">
                <button
                  onClick={() => saveKey(apiKey, 'openai')}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                    provider === 'openai' ? 'bg-[#1C2030] text-[#F4F5F7]' : 'text-[#94A3B8]'
                  }`}
                >
                  OpenAI
                </button>
                <button
                  onClick={() => saveKey(apiKey, 'gemini')}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                    provider === 'gemini' ? 'bg-[#1C2030] text-[#F4F5F7]' : 'text-[#94A3B8]'
                  }`}
                >
                  Gemini Imagen
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => saveKey(e.target.value, provider)}
                placeholder={provider === 'openai' ? 'sk-...' : 'AIza...'}
                className="flex-1 rounded-lg bg-[#13161F] border border-[#252A3D] focus:border-[#22D3EE] focus:outline-none px-3 py-2 text-xs font-mono text-[#F4F5F7]"
              />
              {apiKey && (
                <button
                  onClick={clearKey}
                  className="px-2.5 py-2 rounded-lg bg-[#1C2030] hover:bg-red-950/60 text-[#94A3B8] hover:text-red-300 border border-[#252A3D] text-xs flex items-center gap-1 cursor-pointer"
                  title="Clear saved key from browser"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-start gap-2 text-[11px] text-[#94A3B8]">
              <ShieldCheck className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
              <span>
                Zero-backend privacy: your key is stored strictly in your browser&apos;s{' '}
                <code className="font-mono text-[#F4F5F7]">localStorage</code> and sent only to the provider you choose.
                No key? Synthesize a bespoke seamless motif locally below.
              </span>
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-red-950/40 border border-red-500/40 px-3.5 py-2.5 text-xs text-red-200">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
            <button
              onClick={handleProcedural}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#1C2030] hover:bg-[#252B40] text-[#F4F5F7] border border-[#D4AF37]/40 transition-colors cursor-pointer"
            >
              <Wand2 className="w-4 h-4 text-[#D4AF37]" />
              Synthesize Procedural Variant (Free)
            </button>

            <button
              onClick={handleLiveGenerate}
              disabled={loading || !apiKey.trim()}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#22D3EE] hover:bg-[#38E0FA] disabled:opacity-45 disabled:cursor-not-allowed text-[#0A0B0F] transition-colors cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'Generating…' : `Generate via ${provider === 'openai' ? 'OpenAI' : 'Gemini'}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
