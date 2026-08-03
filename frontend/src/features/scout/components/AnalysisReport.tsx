import React from 'react';
import { AnalyzeResponse } from '../types';
import MatchCard from './MatchCard';
import SearchScope from './SearchScope';

interface AnalysisReportProps {
  data: AnalyzeResponse;
}

export default function AnalysisReport({ data }: AnalysisReportProps) {
  const { report, matches, searchScope } = data;

  const getClassificationDetails = (classification: string) => {
    switch (classification) {
      case 'LIKELY_DUPLICATE':
        return {
          label: 'Likely Duplicate',
          colorClass: 'text-red-400 border-red-500/20 bg-red-500/10',
          dotClass: 'bg-red-400',
          description: 'A duplicate or extremely overlapping task has been identified.'
        };
      case 'STRONGLY_RELATED':
        return {
          label: 'Strongly Related',
          colorClass: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
          dotClass: 'bg-amber-400',
          description: 'Significant overlap in scope or implementation details.'
        };
      case 'POSSIBLY_RELATED':
        return {
          label: 'Possibly Related',
          colorClass: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/10',
          dotClass: 'bg-yellow-400',
          description: 'Some similarity. Manual verification is recommended.'
        };
      case 'NO_SIGNIFICANT_OVERLAP':
        return {
          label: 'No Significant Overlap',
          colorClass: 'text-green-400 border-green-500/20 bg-green-500/10',
          dotClass: 'bg-green-400',
          description: 'No similar work found. You are likely clear to proceed!'
        };
      default:
        return {
          label: 'Unknown',
          colorClass: 'text-zinc-400 border-zinc-500/20 bg-zinc-500/10',
          dotClass: 'bg-zinc-400',
          description: 'No classification could be made.'
        };
    }
  };

  const status = getClassificationDetails(report.classification);

  return (
    <div className="space-y-6">
      <SearchScope scope={searchScope} />

      {/* Main classification card */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-xl sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-850">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">AI Similarity Analysis</span>
            <div className="flex items-center gap-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.colorClass}`}>
                <span className={`h-2 w-2 rounded-full ${status.dotClass}`} />
                {status.label}
              </span>
              <span className="text-sm text-zinc-400">
                Confidence: <strong className="text-zinc-200">{report.confidence}%</strong>
              </span>
            </div>
          </div>
          <div className="text-xs text-zinc-500 max-w-xs sm:text-right">
            AI analysis suggests likely overlap. This is not a maintainer decision.
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Analysis Summary</h3>
          <p className="text-zinc-200 leading-relaxed">{report.summary}</p>
        </div>

        {/* Overlap and Differences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3 rounded-xl bg-zinc-950/20 p-5 border border-zinc-800/50">
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              Identified Overlaps
            </h4>
            {report.overlap.length > 0 ? (
              <ul className="space-y-2 text-sm text-zinc-300">
                {report.overlap.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-zinc-500 mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-zinc-500 italic">No specific overlaps flagged.</p>
            )}
          </div>

          <div className="space-y-3 rounded-xl bg-zinc-950/20 p-5 border border-zinc-800/50">
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
              Key Differences
            </h4>
            {report.differences.length > 0 ? (
              <ul className="space-y-2 text-sm text-zinc-300">
                {report.differences.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-zinc-500 mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-zinc-500 italic">No specific scope differences flagged.</p>
            )}
          </div>
        </div>

        {/* Recommendation */}
        <div className="rounded-xl border border-indigo-500/10 bg-indigo-500/5 p-5">
          <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">Recommendation</h4>
          <p className="text-sm text-indigo-200/90 leading-relaxed">{report.recommendation}</p>
        </div>
      </div>

      {/* Matching items listing */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">Matching Contributions</h3>
        {matches.length > 0 ? (
          <div className="space-y-3">
            {matches.map((match) => (
              <MatchCard key={match.number} match={match} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800/50 bg-zinc-950/20 p-8 text-center text-zinc-500 text-sm">
            No specific issues or pull requests matched the keyword filtering.
          </div>
        )}
      </div>
    </div>
  );
}
