export interface AnalyzeRequest {
  type: 'issue' | 'pull_request';
  title: string;
  description: string;
}

export interface MatchedItem {
  number: number;
  type: 'issue' | 'pull_request';
  title: string;
  url: string;
  score: number;
  relevance: 'high' | 'medium' | 'low' | 'none';
  state: 'open' | 'closed';
}

export interface GroqReport {
  classification: 'LIKELY_DUPLICATE' | 'STRONGLY_RELATED' | 'POSSIBLY_RELATED' | 'NO_SIGNIFICANT_OVERLAP';
  confidence: number;
  summary: string;
  overlap: string[];
  differences: string[];
  recommendation: string;
}

export interface AnalyzeResponse {
  success: boolean;
  searchScope: {
    repository: string;
    timeRange: string;
    totalChecked: number;
    issuesChecked: number;
    pullRequestsChecked: number;
  };
  report: GroqReport;
  matches: MatchedItem[];
}
