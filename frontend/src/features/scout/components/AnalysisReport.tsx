import React from 'react';
import { AnalyzeResponse } from '../types';
import MatchCard from './MatchCard';

interface AnalysisReportProps {
  data: AnalyzeResponse;
}

export default function AnalysisReport({ data }: AnalysisReportProps) {
  const { report, matches } = data;

  const getClassificationDetails = (classification: string) => {
    switch (classification) {
      case 'LIKELY_DUPLICATE':
        return {
          label: 'Likely Duplicate',
          colorClass: 'border-red-500/30 text-red-400 bg-red-500/10',
          dotClass: 'bg-red-400',
        };
      case 'STRONGLY_RELATED':
        return {
          label: 'Strongly Related',
          colorClass: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
          dotClass: 'bg-amber-400',
        };
      case 'POSSIBLY_RELATED':
        return {
          label: 'Possibly Related',
          colorClass: 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10',
          dotClass: 'bg-yellow-400',
        };
      case 'NO_SIGNIFICANT_OVERLAP':
        return {
          label: 'No Significant Overlap',
          colorClass: 'border-green-500/30 text-green-400 bg-green-500/10',
          dotClass: 'bg-green-400',
        };
      default:
        return {
          label: 'Unknown',
          colorClass: 'border-zinc-800 text-zinc-400 bg-zinc-900/10',
          dotClass: 'bg-zinc-500',
        };
    }
  };

  const status = getClassificationDetails(report.classification);

  return (
    <div className="col-span-1 lg:col-span-7 flex flex-col bg-black min-h-full">
      {/* Header bar showing classification and confidence */}
      <div className="px-8 py-6 border-b border-surface-variant bg-surface-container-lowest flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`border px-3 py-1 font-mono text-[11px] uppercase tracking-widest flex items-center gap-2 ${status.colorClass}`}>
            <span className={`w-2 h-2 rounded-full ${status.dotClass} animate-pulse`}></span>
            {status.label}
          </div>
          <span className="font-mono text-[12px] text-on-surface-variant">
            Confidence: <span className="text-primary font-bold">{report.confidence}%</span>
          </span>
        </div>
      </div>

      <div className="p-8 flex flex-col gap-8 flex-1">
        {/* Analysis Summary */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[18px] font-semibold text-primary">Analysis Summary</h3>
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            {report.summary}
          </p>
        </div>

        {/* Overlap Matrix */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-surface-variant pb-2">
            <h4 className="font-mono text-[11px] text-on-surface-variant uppercase tracking-widest">
              Overlap Matrix
            </h4>
            <span className="font-mono text-[11px] text-on-surface-variant">
              {report.overlap.length} overlap points found
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-surface-variant bg-surface-dim">
            {/* Proposed column */}
            <div className="p-4 border-r border-surface-variant flex flex-col gap-3">
              <div className="font-mono text-[11px] text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px]">edit_note</span> Proposed Features
              </div>
              {report.overlap.length > 0 ? (
                report.overlap.map((ov, idx) => (
                  <div key={idx} className="font-mono text-[11px] text-on-surface break-all bg-black border border-surface-variant p-2">
                    {ov}
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 italic">No direct feature overlap flagged.</p>
              )}
            </div>

            {/* Existing column */}
            <div className="p-4 flex flex-col gap-3">
              <div className="font-mono text-[11px] text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px]">commit</span> Repository Overlap
              </div>
              {report.differences.length > 0 ? (
                report.differences.map((diff, idx) => (
                  <div key={idx} className="font-mono text-[11px] text-error break-all bg-error-container/5 border border-error/30 p-2 relative pl-4">
                    {diff}
                    <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-[4px] h-[4px] bg-error rounded-full"></span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 italic">No key differences flagged.</p>
              )}
            </div>
          </div>
        </div>

        {/* Maintainer Recommendation */}
        <div className="border-l-2 border-primary pl-4 py-2 flex flex-col gap-2 mt-4 bg-gradient-to-r from-surface-container-low to-transparent">
          <span className="font-mono text-[11px] text-primary uppercase tracking-widest">
            Maintainer Recommendation
          </span>
          <p className="text-[13px] text-on-surface-variant leading-relaxed">
            {report.recommendation}
          </p>
        </div>
      </div>

      {/* Matching Contributions */}
      <div className="mt-auto border-t border-surface-variant">
        <div className="px-8 py-4 border-b border-surface-variant bg-surface-container flex items-center justify-between">
          <h4 className="font-mono text-[11px] text-primary uppercase tracking-widest">
            Matching Contributions
          </h4>
        </div>
        <div className="flex flex-col divide-y divide-surface-variant">
          {matches.map((match) => (
            <MatchCard key={match.number} match={match} />
          ))}
        </div>
      </div>
    </div>
  );
}
