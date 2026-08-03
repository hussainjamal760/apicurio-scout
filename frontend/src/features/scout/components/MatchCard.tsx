import React from 'react';
import { MatchedItem } from '../types';

interface MatchCardProps {
  match: MatchedItem;
}

export default function MatchCard({ match }: MatchCardProps) {
  const isPr = match.type === 'pull_request';
  
  const getStateColor = (state: string) => {
    return state === 'open' 
      ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5' 
      : 'border-outline-variant text-on-surface-variant bg-zinc-950/40';
  };

  const getRelevanceColor = (relevance: string) => {
    switch (relevance) {
      case 'high':
        return 'text-red-400';
      case 'medium':
        return 'text-amber-400';
      case 'low':
        return 'text-yellow-500';
      default:
        return 'text-zinc-400';
    }
  };

  return (
    <a 
      href={match.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 px-8 py-4 hover:bg-surface-container-lowest transition-colors group cursor-pointer border-b border-surface-variant last:border-b-0"
    >
      {/* Left Block Badge */}
      <div className="w-12 h-12 flex-shrink-0 flex flex-col items-center justify-center border border-surface-variant bg-surface-dim font-mono text-[11px] text-on-surface-variant group-hover:border-primary transition-colors">
        <span className="text-[9px] uppercase tracking-wider">{isPr ? 'PR' : 'ISSUE'}</span>
        <span className="text-primary font-bold">#{match.number}</span>
      </div>

      {/* Middle Text Info */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className={`border text-[9px] uppercase px-1.5 py-0.5 font-mono ${getStateColor(match.state)}`}>
            {match.state}
          </span>
          <h5 className="font-semibold text-[15px] text-primary truncate">
            {match.title}
          </h5>
        </div>
        <div className="font-mono text-[11px] text-on-surface-variant truncate">
          Matched via Scout AI • Relevance: <span className={`${getRelevanceColor(match.relevance)} font-bold`}>{match.relevance}</span>
        </div>
      </div>

      {/* Right Score Block */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <div className="font-mono text-[12px] text-primary">Score: {match.score}</div>
        <span className="opacity-0 group-hover:opacity-100 font-mono text-[10px] text-primary border-b border-primary uppercase tracking-widest transition-all">
          View on GitHub
        </span>
      </div>
    </a>
  );
}
