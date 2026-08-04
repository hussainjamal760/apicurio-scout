'use client';

import React, { useState, useEffect } from 'react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSave: (key: string) => void;
  onClose?: () => void;
  currentKey: string;
  isForceInput: boolean;
}

export default function ApiKeyModal({ isOpen, onSave, onClose, currentKey }: ApiKeyModalProps) {
  const [keyInput, setKeyInput] = useState(currentKey);
  const [error, setError] = useState('');

  useEffect(() => {
    setKeyInput(currentKey);
    setError('');
  }, [currentKey, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    if (trimmed && !trimmed.startsWith('gsk_')) {
      setError('Invalid Groq API key format. Typically starts with "gsk_".');
      return;
    }
    setError('');
    onSave(trimmed);
  };

  const handleClearKey = () => {
    setKeyInput('');
    setError('');
    onSave('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-6 relative">
        
        {/* Header */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-primary font-mono text-[11px] uppercase tracking-wider">
            <span className="material-symbols-outlined text-[16px]">key</span>
            Groq API Key Settings
          </div>
          <h3 className="font-semibold text-lg text-primary uppercase tracking-tight">
            Configure API Key
          </h3>
          <p className="text-[12px] text-on-surface-variant leading-relaxed">
            Optionally provide your personal Groq API key for similarity analysis. If left empty, Apicurio Scout will use the default server key.
          </p>
        </div>

        {/* Link Callout */}
        <div className="bg-black/60 border border-primary/20 p-3 flex flex-col gap-1 rounded-none">
          <span className="text-[11px] font-mono text-primary font-medium flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            Need a key? (Free, 1 min setup)
          </span>
          <p className="text-[12px] text-on-surface-variant">
            Generate a free Groq API key in under 1 minute at{' '}
            <a
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-mono break-all"
            >
              https://console.groq.com/keys
            </a>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="modal-api-key" className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
              Groq API Key (Optional)
            </label>
            <input
              id="modal-api-key"
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="gsk_... (leave blank to use default server key)"
              className="w-full bg-black border border-surface-variant text-primary font-mono text-[13px] px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none placeholder-surface-variant/60"
            />
            {error && (
              <p className="text-xs text-red-500 font-mono" role="alert">
                {error}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-2 border-t border-surface-variant pt-4">
            {currentKey ? (
              <button
                type="button"
                onClick={handleClearKey}
                className="text-red-400 hover:text-red-300 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear Key (Use Default)
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors rounded-none cursor-pointer"
                >
                  Close
                </button>
              )}
              <button
                type="submit"
                className="bg-primary text-black hover:bg-neutral-200 px-5 py-2 text-xs font-mono uppercase tracking-widest font-bold transition-colors rounded-none cursor-pointer"
              >
                Save Key
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
