'use client';

import React, { useState, FocusEvent } from 'react';
import { AnalyzeRequest } from '../types';

interface ContributionFormProps {
  onSubmit: (data: AnalyzeRequest) => void;
  isLoading: boolean;
}

export default function ContributionForm({ onSubmit, isLoading }: ContributionFormProps) {
  const [type, setType] = useState<'issue' | 'pull_request'>('issue');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (!value.trim()) {
      setErrors(prev => ({ ...prev, [name]: `${name.charAt(0).toUpperCase() + name.slice(1)} is required.` }));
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
    <form onSubmit={handleSubmit} className="w-full space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-xl sm:p-8">
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-3">Contribution Type</label>
        <div className="grid grid-cols-2 gap-4">
          <label className={`flex cursor-pointer items-center justify-center rounded-xl border p-4 text-sm font-medium transition-all ${
            type === 'issue'
              ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
              : 'border-zinc-800 bg-zinc-950/20 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
          }`}>
            <input
              type="radio"
              name="type"
              value="issue"
              checked={type === 'issue'}
              onChange={() => setType('issue')}
              className="sr-only"
            />
            <span>Issue</span>
          </label>
          <label className={`flex cursor-pointer items-center justify-center rounded-xl border p-4 text-sm font-medium transition-all ${
            type === 'pull_request'
              ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
              : 'border-zinc-800 bg-zinc-950/20 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
          }`}>
            <input
              type="radio"
              name="type"
              value="pull_request"
              checked={type === 'pull_request'}
              onChange={() => setType('pull_request')}
              className="sr-only"
            />
            <span>Pull Request</span>
          </label>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="title" className="block text-sm font-medium text-zinc-300">
          Proposed Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={e => handleInput('title', e.target.value)}
          onBlur={handleBlur}
          placeholder="e.g., Fix group ownership authorization"
          required
          disabled={isLoading}
          className={`w-full rounded-xl border bg-zinc-950 px-4 py-3 text-base text-zinc-100 placeholder-zinc-500 outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 ${
            errors.title ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-zinc-800'
          }`}
        />
        {errors.title && (
          <p className="text-xs text-red-500 mt-1" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="description" className="block text-sm font-medium text-zinc-300">
          Proposed Description / Work Scope
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          value={description}
          onChange={e => handleInput('description', e.target.value)}
          onBlur={handleBlur}
          placeholder="Provide a detailed description of what you plan to build, fix, or update..."
          required
          disabled={isLoading}
          className={`w-full rounded-xl border bg-zinc-950 px-4 py-3 text-base text-zinc-100 placeholder-zinc-500 outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-y ${
            errors.description ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-zinc-800'
          }`}
        />
        {errors.description && (
          <p className="text-xs text-red-500 mt-1" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Analyzing Apicurio Registry Work...
          </span>
        ) : (
          'Check for Duplicate Work'
        )}
      </button>
    </form>
  );
}
