import React, { useState, useEffect } from 'react';
import { X, Sparkles, KeyRound, ShieldCheck, Wand2, Trash2, Loader2 } from 'lucide-react';
import type { PatternItem } from '../types';
import { createPatternFromUrl, synthesizeMotifFromPrompt } from '../engine/motifs';

interface AIGenerateModalProps {
  open: boolean;
  onClose: () => void;
  onPatternCreated: (pattern: PatternItem) => void;
}

type Provider = 'openai' | 'gemini';

const STORAGE_KEY_PROVIDER = 'akki_byok_provider';
const STORAGE_KEY_API = 'akki_byok_key';

const PRESET_PROMPTS = [
  'Banarasi bridal silk border with peacock motifs and antique zari gold filigree, flat seamless textile scan',
  'Modern minimalist terracotta geometric textile repeat on warm matte linen, edge-to-edge top-down scan',
  'Emerald silk botanical lotus jaal with fine metallic brass vines, seamless flat-lay fabric print',
  'Royal indigo Mughal geometric star block print with warm ivory stippled dots on handloom cotton',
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
    } else {
      localStorage.removeItem(STORAGE_KEY_API);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setError(null);
    setLoading(true);
    try {
      const key = apiKey.trim();
      if (!key) {
        const variant = await synthesizeMotifFromPrompt(prompt);
        onPatternCreated(variant);
        onClose();
        return;
      }

      if (provider === 'openai') {
        const resp = await fetch('https://api.openai.com/v1/images/generations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify({
            model: 'gpt-image-1',
            prompt: `Top-down seamless flat-lay textile surface pattern scan, no folds, uniform lighting: ${prompt}`,
            size: '1024x1024',
          }),
        });
        if (!resp.ok) throw new Error(`OpenAI API error (${resp.status})`);
        const json = await resp.json();
        const b64 = json.data?.[0]?.b64_json;
        const url = b64 ? `data:image/png;base64,${b64}` : json.data?.[0]?.url;
        if (!url) throw new Error('No image returned by OpenAI');
        const pat = await createPatternFromUrl(
          url,
          prompt.split(/\s+/).slice(0, 3).join(' '),
          'OpenAI · Generated Textile',
          'ai-generated',
          prompt
        );
        onPatternCreated(pat);
        onClose();
      } else {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              instances: [
                {
                  prompt: `Top-down seamless flat-lay textile surface pattern scan, no folds, uniform lighting: ${prompt}`,
                },
              ],
              parameters: { sampleCount: 1, aspectRatio: '1:1' },
            }),
          }
        );
        if (!resp.ok) throw new Error(`Gemini API error (${resp.status})`);
        const json = await resp.json();
        const b64 = json.predictions?.[0]?.bytesBase64Encoded;
        if (!b64) throw new Error('No image returned by Gemini');
        const pat = await createPatternFromUrl(
          `data:image/png;base64,${b64}`,
          prompt.split(/\s+/).slice(0, 3).join(' '),
          'Gemini · Generated Textile',
          'ai-generated',
          prompt
        );
        onPatternCreated(pat);
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06070A]/80 p-4 backdrop-blur-md">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0C0E13] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-medium text-[#F5F3EE]">
              AI Textile Generator
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#8E93A0] hover:bg-white/[0.06] hover:text-[#F5F3EE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div>
            <label className="font-mono text-[10px] tracking-[0.16em] text-[#8E93A0] uppercase">
              Motif Prompt
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#08090C] px-3.5 py-2.5 text-xs leading-relaxed text-[#F5F3EE] focus:border-[#D4AF37]/60 focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESET_PROMPTS.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPrompt(p)}
                  className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[10px] text-[#9EA3B0] hover:border-white/20 hover:text-[#F5F3EE]"
                >
                  Preset {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#08090C] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-[#E5E2DC]">
                <KeyRound className="h-3.5 w-3.5 text-[#D4AF37]" />
                Optional BYOK API Key
              </div>
              <div className="flex gap-1">
                {(['openai', 'gemini'] as Provider[]).map((prov) => (
                  <button
                    key={prov}
                    type="button"
                    onClick={() => saveKey(apiKey, prov)}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] uppercase ${
                      provider === prov
                        ? 'bg-[#D4AF37]/20 text-[#E8CF82]'
                        : 'text-[#7D8290] hover:text-[#F5F3EE]'
                    }`}
                  >
                    {prov}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2.5 flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => saveKey(e.target.value, provider)}
                placeholder="Leave blank for instant photographic colorway variant"
                className="flex-1 rounded-lg border border-white/[0.1] bg-[#0C0E13] px-3 py-2 font-mono text-[11px] text-[#F5F3EE] placeholder:text-[#5F6472] focus:border-[#D4AF37]/60 focus:outline-none"
              />
              {apiKey && (
                <button
                  type="button"
                  onClick={() => saveKey('', provider)}
                  className="rounded-lg border border-white/[0.1] px-2.5 text-[#8E93A0] hover:text-red-400"
                  title="Clear saved key"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <p className="mt-2 flex items-center gap-1.5 text-[10px] text-[#7D8290]">
              <ShieldCheck className="h-3 w-3 text-[#D4AF37]" />
              Stored locally in your browser only—never sent to any AKKI server.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
              {error}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.08] bg-[#08090C] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-xs text-[#8E93A0] hover:text-[#F5F3EE]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#08090C] transition-colors hover:bg-[#E4C257] disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Wand2 className="h-3.5 w-3.5" />
            )}
            {apiKey.trim() ? 'Generate with API' : 'Create Studio Variant'}
          </button>
        </div>
      </div>
    </div>
  );
};
