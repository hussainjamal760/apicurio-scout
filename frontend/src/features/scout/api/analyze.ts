import { AnalyzeRequest, AnalyzeResponse } from '../types';

export async function analyzeSimilarity(payload: AnalyzeRequest, apiKey?: string): Promise<AnalyzeResponse> {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['x-groq-api-key'] = apiKey;
  }

  const response = await fetch(`${backendUrl}/api/analyze`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    let parsedError: { error?: string; code?: string } | undefined;
    try {
      parsedError = JSON.parse(errorText);
    } catch {
      // ignore
    }
    const errObj: any = new Error(parsedError?.error || `Request failed: ${response.statusText}`);
    errObj.status = response.status;
    errObj.isRateLimit = response.status === 429 || parsedError?.code === 'RATE_LIMIT_EXCEEDED';
    throw errObj;
  }

  return response.json();
}
