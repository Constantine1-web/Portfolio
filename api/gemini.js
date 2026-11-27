// Vercel serverless function: proxies Gemini requests so the API key stays server-side.
// Set GEMINI_API_KEY (no VITE_ prefix) in Vercel > Project Settings > Environment Variables.
// 'gemini-flash-latest' is an alias that tracks the current Flash model. Override with GEMINI_MODEL.
const MODELS = [process.env.GEMINI_MODEL, 'gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.1-flash-lite'].filter(Boolean);
const MAX_PROMPT = 8000;
const MAX_SYSTEM = 2000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server is missing GEMINI_API_KEY.' });
  }

  const { prompt, systemInstruction } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > MAX_PROMPT) {
    return res.status(400).json({ error: 'Invalid prompt.' });
  }
  const system = typeof systemInstruction === 'string' ? systemInstruction.slice(0, MAX_SYSTEM) : '';

  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    ...(system && { systemInstruction: { parts: [{ text: system }] } })
  });

  let lastStatus = 502;
  // Try each model in turn; move on if one is retired (404), rate limited (429) or busy (5xx).
  for (const model of MODELS) {
    try {
      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body }
      );

      if (upstream.ok) {
        const data = await upstream.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return res.status(200).json({ text });
        lastStatus = 502;
        continue;
      }

      lastStatus = upstream.status;
      if (![404, 429, 500, 502, 503, 504].includes(upstream.status)) break; // e.g. 400/401/403: retrying won't help
    } catch {
      lastStatus = 502;
    }
  }

  return res.status(lastStatus === 404 ? 502 : lastStatus).json({ error: `Gemini API error: ${lastStatus}` });
}
