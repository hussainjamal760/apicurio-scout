import { Groq } from 'groq-sdk';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GROQ_API_KEY;

export interface GroqReport {
  classification: 'LIKELY_DUPLICATE' | 'STRONGLY_RELATED' | 'POSSIBLY_RELATED' | 'NO_SIGNIFICANT_OVERLAP';
  confidence: number;
  summary: string;
  overlap: string[];
  differences: string[];
  recommendation: string;
  matchedItems: {
    number: number;
    type: 'pull_request' | 'issue';
    relevance: 'high' | 'medium' | 'low';
  }[];
}

export async function analyzeSimilarity(
  proposed: { type: 'issue' | 'pull_request'; title: string; description: string },
  candidates: { number: number; type: 'issue' | 'pull_request'; title: string; body: string }[],
  customApiKey?: string
): Promise<GroqReport> {
  const activeKey = customApiKey || apiKey;
  if (!activeKey) {
    throw new Error('Groq API key is not configured. Please provide your Groq API key.');
  }

  // If there are no candidates, return NO_SIGNIFICANT_OVERLAP immediately without calling Groq
  if (candidates.length === 0) {
    return {
      classification: 'NO_SIGNIFICANT_OVERLAP',
      confidence: 100,
      summary: 'No active issues or pull requests were found updated in the last 30 days to compare against.',
      overlap: [],
      differences: [],
      recommendation: 'You are likely clear to start working on this contribution. No matching work found in the last 30 days.',
      matchedItems: []
    };
  }

  const prompt = `
You are a senior maintainer and contribution assistant for the Apicurio Registry project.
Your task is to analyze a proposed contribution and compare it against a list of potentially related recent issues and pull requests (candidates) from the repository.

Determine if there is a significant duplicate, strong overlap, or related work.

Proposed Contribution:
- Type: ${proposed.type}
- Title: ${proposed.title}
- Description: ${proposed.description}

Candidates to Compare Against:
${candidates.map((c, index) => `
Candidate #${index + 1}:
- Number: ${c.number}
- Type: ${c.type}
- Title: ${c.title}
- Description: ${c.body.substring(0, 1000)} (truncated)
`).join('\n')}

Respond ONLY with a strict JSON object with this format:
{
  "classification": "LIKELY_DUPLICATE" | "STRONGLY_RELATED" | "POSSIBLY_RELATED" | "NO_SIGNIFICANT_OVERLAP",
  "confidence": number (0 to 100),
  "summary": "Brief summary of similarity or overlap",
  "overlap": ["list of overlapping topics, features, or files"],
  "differences": ["list of differences in scope or approach"],
  "recommendation": "Recommendation for the contributor",
  "matchedItems": [
    {
      "number": number (matching the candidate number),
      "type": "pull_request" | "issue",
      "relevance": "high" | "medium" | "low"
    }
  ]
}
`;

  const groqClient = new Groq({ apiKey: activeKey });

  const chatCompletion = await groqClient.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: 'You are a precise technical analysis bot. You must respond with valid JSON matching the schema requested.'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    model: 'llama-3.1-8b-instant',
    response_format: { type: 'json_object' },
    temperature: 0.1
  });

  const content = chatCompletion.choices[0]?.message?.content;
  if (!content) {
    throw new Error('Groq returned an empty response.');
  }

  return JSON.parse(content) as GroqReport;
}
