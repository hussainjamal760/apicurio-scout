'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ContributionForm from '../features/scout/components/ContributionForm';
import AnalysisReport from '../features/scout/components/AnalysisReport';
import ApiKeyModal from '../features/scout/components/ApiKeyModal';
import { analyzeSimilarity } from '../features/scout/api/analyze';
import { AnalyzeRequest, AnalyzeResponse } from '../features/scout/types';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [apiKey, setApiKey] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const stored = localStorage.getItem('groq_api_key') || '';
    setApiKey(stored);
  }, []);

  const handleSaveApiKey = (key: string) => {
    if (key) {
      localStorage.setItem('groq_api_key', key);
    } else {
      localStorage.removeItem('groq_api_key');
    }
    setApiKey(key);
    setIsModalOpen(false);
  };

  const handleAnalyze = async (payload: AnalyzeRequest) => {
    setIsLoading(true);
    setReport(null);
    setError(null);
    try {
      const data = await analyzeSimilarity(payload, apiKey);
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong while communicating with the analyzer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-sans">
      <Navbar onChangeApiKey={() => setIsModalOpen(true)} />

      <main className="pt-14 w-full bg-background min-h-screen flex flex-col">
        {/* Hero Banner Area */}
        <div className="px-8 pt-12 pb-8 border-b border-surface-variant flex flex-col gap-6 bg-black">
          <div className="flex items-center gap-4 text-on-surface-variant font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="material-symbols-outlined text-[16px]">radar</span>
            <span>Apicurio Intelligence</span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="font-semibold text-3xl text-primary uppercase tracking-tight">
              Check before you contribute
            </h1>
            <p className="text-[16px] text-on-surface-variant max-w-2xl leading-relaxed">
              Analyze your proposed issue or pull request against existing Apicurio work. Avoid duplicates, identify related context, and streamline the maintainer review process.
            </p>
          </div>
        </div>

        {/* Form and Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 flex-1 border-b border-surface-variant">
          <ContributionForm onSubmit={handleAnalyze} isLoading={isLoading} />

          {/* Right Column: Loading, Error, Results, or Empty state */}
          {isLoading ? (
            <div className="col-span-1 lg:col-span-7 flex flex-col bg-black min-h-[500px] items-center justify-center p-8 text-center relative border-b lg:border-b-0 border-surface-variant">
              <div className="flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-[48px] text-primary animate-spin">
                  sync
                </span>
                <div className="space-y-1">
                  <h3 className="font-mono text-[12px] text-primary uppercase tracking-wider">
                    Analyzing Contributions
                  </h3>
                  <p className="text-[12px] text-on-surface-variant max-w-xs leading-relaxed">
                    Checking titles, scoring keyword overlap sets, and querying semantic AI matches on Groq...
                  </p>
                </div>
              </div>
            </div>
          ) : error ? (
            <div className="col-span-1 lg:col-span-7 flex flex-col bg-black min-h-[500px] items-center justify-center p-8 text-center border-b lg:border-b-0 border-surface-variant">
              <div className="flex flex-col items-center gap-4 max-w-md bg-surface-container-low border border-outline-variant p-6 text-left">
                <div className="flex items-center gap-3 text-error font-mono text-[12px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[24px]">
                    error
                  </span>
                  <span>Analysis Error</span>
                </div>

                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  {error}
                </p>

                <div className="w-full bg-black/60 border border-primary/30 p-4 flex flex-col gap-2.5 mt-2">
                  <div className="flex items-center gap-2 text-primary font-mono text-[12px] uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[16px]">key</span>
                    <span>Generate Free Groq API Key</span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant leading-relaxed">
                    If default rate limit is reached, generate your free personal Groq API key in under 1 minute:
                  </p>
                  <a
                    href="https://console.groq.com/keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-mono text-[12px] break-all font-semibold"
                  >
                    https://console.groq.com/keys
                  </a>
                  <p className="text-[11px] text-on-surface-variant/70 italic">
                    API key generate krlo free wali, 1 mint se kam time lagyga!
                  </p>
                </div>

                <div className="flex items-center justify-end w-full pt-2">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary text-black hover:bg-neutral-200 px-5 py-2 text-xs font-mono uppercase tracking-widest font-bold transition-colors rounded-none cursor-pointer"
                  >
                    Enter API Key
                  </button>
                </div>
              </div>
            </div>
          ) : report ? (
            <AnalysisReport data={report} />
          ) : (
            <div className="col-span-1 lg:col-span-7 flex flex-col bg-black min-h-[500px] items-center justify-center p-8 text-center border-b lg:border-b-0 border-surface-variant">
              <div className="flex flex-col items-center gap-3 max-w-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-[36px] text-outline-variant">
                  terminal
                </span>
                <p className="font-mono text-[11px] uppercase tracking-wider">
                  Awaiting analysis
                </p>
                <p className="text-[12px] leading-relaxed">
                  Enter your contribution title and details on the left, then run the analyzer to see results.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="py-6 px-8 text-center text-[10px] text-on-surface-variant/40 bg-black">
          Scout matches are probabilistic. Always verify manually against the official GitHub issues list before making final decisions.
        </div>
      </main>

      {isClient && (
        <ApiKeyModal
          isOpen={isModalOpen}
          currentKey={apiKey}
          onSave={handleSaveApiKey}
          onClose={() => setIsModalOpen(false)}
          isForceInput={false}
        />
      )}
    </div>
  );
}
