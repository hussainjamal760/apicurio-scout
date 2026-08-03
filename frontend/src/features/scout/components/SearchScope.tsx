import React from 'react';

interface SearchScopeProps {
  scope: {
    repository: string;
    timeRange: string;
    totalChecked: number;
    issuesChecked: number;
    pullRequestsChecked: number;
  };
}

export default function SearchScope({ scope }: SearchScopeProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4 text-xs text-zinc-400">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <span className="font-semibold text-zinc-300">Search scope:</span>{' '}
          <span className="text-zinc-400">{scope.repository}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>Time Range: <strong className="text-zinc-300">{scope.timeRange}</strong></span>
          <span className="hidden sm:inline text-zinc-700">|</span>
          <span>Checked: <strong className="text-indigo-400">{scope.totalChecked} items</strong> ({scope.issuesChecked} issues, {scope.pullRequestsChecked} PRs)</span>
        </div>
      </div>
    </div>
  );
}
