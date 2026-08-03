import { fetchRecentWork, GitHubItem } from './githubService';
import { calculateKeywordScore } from '../utils/keywordMatcher';

export interface ScoredCandidate extends GitHubItem {
  score: number;
}

export async function getTopCandidates(
  proposed: { title: string; description: string }
): Promise<{ candidates: ScoredCandidate[]; totalChecked: number; totalIssues: number; totalPRs: number }> {
  const items = await fetchRecentWork();
  
  let totalIssues = 0;
  let totalPRs = 0;
  
  const scored: ScoredCandidate[] = items.map(item => {
    if (item.type === 'issue') {
      totalIssues++;
    } else {
      totalPRs++;
    }
    
    const score = calculateKeywordScore(proposed, {
      title: item.title,
      description: item.body
    });
    
    return { ...item, score };
  });

  // Sort by score descending
  const sorted = scored.sort((a, b) => b.score - a.score);
  
  // Take top 8
  const topCandidates = sorted.slice(0, 8);

  return {
    candidates: topCandidates,
    totalChecked: items.length,
    totalIssues,
    totalPRs
  };
}
