'use client';

import React, { useState, FocusEvent } from 'react';
import { AnalyzeRequest } from '../types';

interface ContributionFormProps {
  onSubmit: (data: AnalyzeRequest) => void;
  isLoading: boolean;
  totalChecked?: number;
}

export default function ContributionForm({ onSubmit, isLoading, totalChecked = 12450 }: ContributionFormProps) {
  const [type, setType] = useState<'issue' | 'pull_request'>('issue');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const handleBlur = (name: 'title' | 'description', value: string) => {
    if (!value.trim()) {
      setErrors(prev => ({
        ...prev,
        [name]: `${name.charAt(0).toUpperCase() + name.slice(1)} is required.`
      }));
    }
  };

  const handleInput = (name: 'title' | 'description', value: string) => {
    if (name === 'title') setTitle(value);
    if (name === 'description') setDescription(value);
    
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const newErrors: { title?: string; description?: string } = {};
    if (!title.trim()) newErrors.title = 'Title is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({ type, title: title.trim(), description: description.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="col-span-1 lg:col-span-5 border-r border-surface-variant flex flex-col h-full bg-surface-dim relative">
      {/* Type Toggle Tabs */}
      <div className="flex border-b border-surface-variant font-mono text-[11px] font-semibold">
        <button
          type="button"
          onClick={() => setType('issue')}
          className={`flex-1 py-4 px-6 transition-colors text-center uppercase tracking-wider ${
            type === 'issue'
              ? 'border-b-2 border-primary text-primary bg-surface-container-low'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
          }`}
        >
          New Issue
        </button>
        <button
          type="button"
          onClick={() => setType('pull_request')}
          className={`flex-1 py-4 px-6 transition-colors text-center uppercase tracking-wider ${
            type === 'pull_request'
              ? 'border-b-2 border-primary text-primary bg-surface-container-low'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
          }`}
        >
          Pull Request
        </button>
      </div>

      {/* Inputs */}
      <div className="p-6 flex flex-col gap-6 flex-1">
        {/* Title Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-mono text-[12px] text-on-surface-variant uppercase tracking-wider">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={e => handleInput('title', e.target.value)}
            onBlur={() => handleBlur('title', title)}
            placeholder={type === 'issue' ? "e.g., Fix NPE in artifact retrieval" : "e.g., Implement Kafka Storage Backend"}
            disabled={isLoading}
            required
            className={`w-full bg-black border text-primary font-mono text-[14px] px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none placeholder-surface-variant ${
              errors.title ? 'border-red-500' : 'border-surface-variant'
            }`}
          />
          {errors.title && <p className="text-xs text-red-500 font-mono">{errors.title}</p>}
        </div>

        {/* Description Textarea with Line Numbers */}
        <div className="flex flex-col gap-2 flex-1">
          <label htmlFor="description" className="font-mono text-[12px] text-on-surface-variant uppercase tracking-wider">
            Technical Details / Description
          </label>
          <div className="relative flex-1 min-h-[300px]">
            {/* Mock Line Numbers */}
            <div className="absolute inset-y-0 left-0 w-10 bg-surface-container-highest border-r border-surface-variant flex flex-col items-center py-3 text-on-surface-variant font-mono text-[10px] gap-[6.5px] select-none pointer-events-none z-10">
              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span>
            </div>
            <textarea
              id="description"
              value={description}
              onChange={e => handleInput('description', e.target.value)}
              onBlur={() => handleBlur('description', description)}
              placeholder="Describe the proposed changes, API modifications, or architecture updates..."
              disabled={isLoading}
              required
              rows={12}
              className={`w-full h-full min-h-[300px] bg-black border text-primary font-mono text-[12px] px-4 pl-14 py-3 focus:outline-none focus:border-primary transition-colors rounded-none resize-y leading-relaxed ${
                errors.description ? 'border-red-500' : 'border-surface-variant'
              }`}
            />
          </div>
          {errors.description && <p className="text-xs text-red-500 font-mono">{errors.description}</p>}
        </div>
      </div>

      {/* Footer Submit & Status */}
      <div className="p-6 border-t border-surface-variant bg-surface-container-lowest flex items-center justify-between">
        <div className="flex items-center gap-3 text-on-surface-variant font-mono text-[12px]">
          <span className={`material-symbols-outlined text-[16px] ${isLoading ? 'animate-spin' : ''}`}>
            {isLoading ? 'sync' : 'database'}
          </span>
          <span>
            {isLoading ? 'Scanning repository...' : `Checking against Apicurio registry`}
          </span>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="bg-primary text-black font-mono text-[11px] uppercase tracking-widest px-8 py-4 hover:bg-neutral-200 transition-colors rounded-none flex items-center gap-2 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{isLoading ? 'Analyzing...' : 'Run Analysis'}</span>
          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </button>
      </div>
    </form>
  );
}
