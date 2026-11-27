// Vercel serverless function: proxies Gemini requests so the API key stays server-side.
// Set GEMINI_API_KEY (no VITE_ prefix) in Vercel > Project Settings > Environment Variables.
const MODEL = 'gemini-2.5-flash';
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

  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          ...(system && { systemInstruction: { parts: [{ text: system }] } })
        })
      }
    );

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: `Gemini API error: ${upstream.status}` });
    }

    const data = await upstream.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return res.status(502).json({ error: 'Empty response from Gemini.' });
    return res.status(200).json({ text });
  } catch (err) {
    return res.status(502).json({ error: 'Failed to reach Gemini.' });
  }
}
