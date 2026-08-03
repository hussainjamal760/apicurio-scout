import dotenv from 'dotenv';
dotenv.config();

export interface GitHubItem {
  number: number;
  title: string;
  body: string;
  html_url: string;
  type: 'issue' | 'pull_request';
  updated_at: string;
  state: 'open' | 'closed';
}

export async function fetchRecentWork(): Promise<GitHubItem[]> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const dateStr = thirtyDaysAgo.toISOString().split('T')[0];

  const query = `repo:Apicurio/apicurio-registry updated:>=${dateStr}`;
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=100`;

  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'Apicurio-Scout-MVP'
  };

  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(url, { headers });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`GitHub API error: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const data = (await response.json()) as any;
  const items = data.items || [];

  return items.map((item: any) => ({
    number: item.number,
    title: item.title || '',
    body: item.body || '',
    html_url: item.html_url,
    type: item.pull_request ? 'pull_request' : 'issue',
    updated_at: item.updated_at,
    state: item.state === 'open' ? 'open' : 'closed'
  }));
}
