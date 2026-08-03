'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ContributionForm from '../features/scout/components/ContributionForm';
import AnalysisReport from '../features/scout/components/AnalysisReport';
import { analyzeSimilarity } from '../features/scout/api/analyze';
import { AnalyzeRequest, AnalyzeResponse } from '../features/scout/types';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (payload: AnalyzeRequest) => {
    setIsLoading(true);
    setReport(null);
    setError(null);
    try {
      const data = await analyzeSimilarity(payload);
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong while communicating with the analyzer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Navbar />

      {/* Decorative background grid/gradients */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15]" />
      <div className="absolute top-0 left-1/4 right-1/4 h-[300px] bg-indigo-500/10 blur-[120px] -z-10 rounded-full" />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-100 via-zinc-200 to-indigo-300 bg-clip-text text-transparent sm:leading-tight">
            Apicurio Contribution Scout
          </h1>
          <p className="text-base text-zinc-400 max-w-lg mx-auto leading-relaxed">
            Check for duplicate or overlapping pull requests and issues on the Apicurio Registry repository before writing code.
          </p>
        </div>

        {/* Input Form */}
        <div className="max-w-2xl mx-auto w-full">
          <ContributionForm onSubmit={handleAnalyze} isLoading={isLoading} />
        </div>

        {/* Error state */}
        {error && (
          <div className="max-w-2xl mx-auto w-full rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400 flex items-start gap-3">
            <svg className="h-5 w-5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="space-y-1">
              <span className="font-semibold">Analysis Failed</span>
              <p className="text-red-300/80 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {/* Loading state message (custom placeholder) */}
        {isLoading && (
          <div className="max-w-2xl mx-auto w-full py-12 flex flex-col items-center justify-center gap-4 text-center">
            <div className="relative flex h-16 w-16">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-16 w-16 bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-xl shadow-indigo-500/30 flex items-center justify-center font-bold text-lg text-white">
                AS
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-zinc-200">Analyzing Apicurio Repositories</h3>
              <p className="text-xs text-zinc-400 max-w-xs">
                Scanning the last 30 days of issues and PRs, filtering relevance, and conducting semantic AI matching...
              </p>
            </div>
          </div>
        )}

        {/* Results Report */}
        {report && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-zinc-800" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-zinc-950 px-3 text-xs font-semibold text-zinc-500 uppercase tracking-widest">
                  Analysis Complete
                </span>
              </div>
            </div>
            <AnalysisReport data={report} />
          </div>
        )}

        {/* Disclaimer */}
        <div className="text-center text-[10px] text-zinc-600 max-w-md mx-auto pt-8 border-t border-zinc-900/60">
          Scout matches are probabilistic. Always verify manually against the official GitHub issues list before making final design decisions.
        </div>
      </main>
    </div>
  );
}
