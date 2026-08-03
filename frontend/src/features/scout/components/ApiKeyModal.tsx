'use client';

import React, { useState, useEffect } from 'react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSave: (key: string) => void;
  onClose?: () => void;
  currentKey: string;
  isForceInput: boolean;
}

export default function ApiKeyModal({ isOpen, onSave, onClose, currentKey, isForceInput }: ApiKeyModalProps) {
  const [keyInput, setKeyInput] = useState(currentKey);
  const [error, setError] = useState('');

  useEffect(() => {
    setKeyInput(currentKey);
    setError('');
  }, [currentKey, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setError('Groq API key cannot be empty.');
      return;
    }
    if (!keyInput.startsWith('gsk_')) {
      setError('Invalid Groq API key format. Typically starts with "gsk_".');
      return;
    }
    setError('');
    onSave(keyInput.trim());
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-6 relative">
        
        {/* Header */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-primary font-mono text-[11px] uppercase tracking-wider">
            <span className="material-symbols-outlined text-[16px]">key</span>
            Configure Groq API Key
          </div>
          <h3 className="font-semibold text-lg text-primary uppercase tracking-tight">
            API Key Required
          </h3>
          <p className="text-[12px] text-on-surface-variant leading-relaxed">
            Please enter your personal Groq API key to perform similarity analysis. This key is stored locally in your browser.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="modal-api-key" className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
              Groq API Key
            </label>
            <input
              id="modal-api-key"
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="gsk_..."
              required
              className="w-full bg-black border border-surface-variant text-primary font-mono text-[13px] px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none placeholder-surface-variant"
            />
            {error && (
              <p className="text-xs text-red-500 font-mono" role="alert">
                {error}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 mt-2 border-t border-surface-variant pt-4">
            {!isForceInput && onClose && (
              <button
                type="button"
                onClick={onClose}
                className="border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors rounded-none cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="bg-primary text-black hover:bg-neutral-200 px-6 py-2 text-xs font-mono uppercase tracking-widest font-bold transition-colors rounded-none cursor-pointer"
            >
              Save Key
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
