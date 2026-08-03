import React from 'react';
import { MatchedItem } from '../types';

interface MatchCardProps {
  match: MatchedItem;
}

export default function MatchCard({ match }: MatchCardProps) {
  const getRelevanceStyles = (relevance: string) => {
    switch (relevance) {
      case 'high':
        return 'bg-red-500/10 border-red-500/20 text-red-400';
      case 'medium':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
      case 'low':
        return 'bg-yellow-500/5 border-yellow-500/10 text-yellow-500';
      default:
        return 'bg-zinc-800/30 border-zinc-700/30 text-zinc-400';
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950/20 p-4 transition-all hover:border-zinc-700 hover:bg-zinc-900/30">
      <div className="space-y-1.5 flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono text-zinc-500">#{match.number}</span>
          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${
            match.type === 'pull_request' 
              ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' 
              : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
          }`}>
            {match.type === 'pull_request' ? 'PR' : 'Issue'}
          </span>
          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${
            match.state === 'open'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-450'
              : 'bg-zinc-950/40 border-zinc-800 text-zinc-500'
          }`}>
            {match.state}
          </span>
          {match.relevance !== 'none' && (
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${getRelevanceStyles(match.relevance)}`}>
              {match.relevance} match
            </span>
          )}
        </div>
        <h4 className="font-medium text-zinc-200 text-sm truncate">{match.title}</h4>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Similarity Score</div>
          <div className="text-sm font-semibold text-zinc-300">{match.score}</div>
        </div>
        <a
          href={match.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
