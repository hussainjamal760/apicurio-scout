import { Router, Request, Response } from 'express';
import { getTopCandidates } from '../services/candidateService';
import { analyzeSimilarity } from '../services/groqService';

const router = Router();

router.post('/analyze', async (req: Request, res: Response) => {
  try {
    const { type, title, description } = req.body;

    if (!type || !title || !description) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: type, title, and description are required.'
      });
    }

    if (type !== 'issue' && type !== 'pull_request') {
      return res.status(400).json({
        success: false,
        error: 'Invalid type. Must be "issue" or "pull_request".'
      });
    }

    const proposed = { type, title, description };

    // 1. Fetch and rank candidates
    const { candidates, totalChecked, totalIssues, totalPRs } = await getTopCandidates(proposed);

    // 2. Perform AI similarity search
    const customApiKey = req.headers['x-groq-api-key'] as string | undefined;
    const report = await analyzeSimilarity(proposed, candidates, customApiKey);

    // 3. Match full metadata for the final UI report
    const matches = candidates.map(c => {
      const matchDetails = report.matchedItems.find(mi => mi.number === c.number);
      return {
        number: c.number,
        type: c.type,
        title: c.title,
        url: c.html_url,
        score: c.score,
        relevance: matchDetails ? matchDetails.relevance : 'none',
        state: c.state
      };
    }).filter(c => c.relevance !== 'none' || c.score > 5); // Keep if Groq matched it or if it has keywords overlap

    return res.json({
      success: true,
      searchScope: {
        repository: 'Apicurio/apicurio-registry',
        timeRange: 'Last 30 days',
        totalChecked,
        issuesChecked: totalIssues,
        pullRequestsChecked: totalPRs
      },
      report,
      matches
    });
  } catch (error: any) {
    console.error('Error in /api/analyze:', error);
    const status = error.status || error.statusCode || 500;
    const errorMessage = error.message || '';
    const isRateLimit =
      status === 429 ||
      errorMessage.toLowerCase().includes('rate limit') ||
      errorMessage.toLowerCase().includes('quota') ||
      errorMessage.includes('429');

    if (isRateLimit) {
      return res.status(429).json({
        success: false,
        code: 'RATE_LIMIT_EXCEEDED',
        error: 'Groq API rate limit or quota exceeded. Please provide your personal Groq API key to continue.'
      });
    }

    return res.status(status >= 400 && status < 600 ? status : 500).json({
      success: false,
      error: errorMessage || 'Internal Server Error'
    });
  }
});

export default router;
