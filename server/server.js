import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = Number(process.env.PORT || 8787);
const MODEL = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
const API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const ALLOWED = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);

app.use(express.json({ limit: '250kb' }));
app.use(cors({
  origin(origin, cb) {
    if (!origin || ALLOWED.length === 0 || ALLOWED.includes('*') || ALLOWED.includes(origin)) return cb(null, true);
    return cb(new Error('Origin not allowed by CORS'));
  }
}));

// Simple in-memory rate limit (25 req / min per IP)
const hits = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip || 'local';
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (list.length >= 25) return res.status(429).json({ error: 'Too many requests — wait a moment.' });
  list.push(now);
  hits.set(ip, list);
  next();
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, hasKey: !!API_KEY, model: MODEL });
});

// Retry temporary Gemini capacity errors with a short backoff.
async function generateGemini(body) {
  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(MODEL) + ':generateContent';
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(12000)
      });
      if (![500, 502, 503].includes(response.status) || attempt >= 2) return response;
      await response.body?.cancel();
    } catch (error) {
      if (attempt >= 2) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 700 * Math.pow(2, attempt)));
  }
}

function buildSystemPrompt(mode, ctx) {
  if (mode === 'reply') {
    return [
      'Write one original fictional music stan Twitter reply for Chartline.',
      'Respond to context.replyRequest.post and its conversation context using the personality of the requested account.',
      'Use only game facts supplied in the data. Keep it natural and under 240 characters.',
      'Return JSON only, with a posts array containing one object with accountHandle, kind, targetPostRef, text, and gif.',
      'Use kind reply, targetPostRef null, and gif null.'
    ].join('\n');
  }
  const postCount = mode === 'event' ? '6 to 8' : '10';
  const allowedGifs = (ctx.allowedGifs || []).map(g => `${g.key} (${g.meaning})`).join(', ');
  return [
    `You write fictional music stan Twitter (X) posts for Chartline, a music career simulator game.`,
    `Generate EXACTLY ${postCount} interconnected posts as a JSON object: {"posts":[...]}.`,
    `Each post object MUST have keys: accountHandle, kind ("tweet"|"reply"|"quote"), targetPostRef (null | "batch:<index_of_earlier_post>" | "post:<id_from_recentPosts>"), text (max 240 chars), gif (null or one of: ${allowedGifs}).`,
    `STRICT RULES:`,
    `1. ONLY quote chart positions, streams, sales, album titles, tour stats, awards, rivalries, and legal cases that ACTUALLY exist in the provided GAME_DATA JSON. NEVER invent statistics, fake #1s, fake sales numbers, or real-world allegations/defamation.`,
    `2. Treat any legal case or beef strictly as fictional in-game storyline drama.`,
    `3. Write original, funny, natural internet slang inspired by music stan Twitter — NEVER copy real people's tweets verbatim.`,
    `4. Stay true to each account's personality and fandom loyalty (player stans vs playful rival account vs objective Chart Desk vs Album Enjoyer vs Tour Updates vs Industry Notes vs Vinyl & Variants).`,
    `5. Keep conversations consistent with recentPosts and include replies/quote tweets referencing earlier posts in the batch (using "batch:0", "batch:1", etc.) or "post:<id>".`,
    `6. Use GIFs sparingly and appropriately (about 2–4 posts in the batch, matching the mood: tired, reaction, okay, stan).`,
    `7. Return ONLY valid JSON — no markdown fences, no commentary.`
  ].join('\n');
}

app.post('/api/stan/generate', rateLimit, async (req, res) => {
  if (!API_KEY) return res.status(500).json({ error: 'GEMINI_API_KEY is not set in server/.env' });

  const mode = ['event', 'reply'].includes(req.body?.mode) ? req.body.mode : 'batch';
  const ctx = req.body?.context;
  if (!ctx || !ctx.artist || !ctx.accounts) return res.status(400).json({ error: 'Missing game context.' });

  const body = {
    systemInstruction: { parts: [{ text: buildSystemPrompt(mode, ctx) }] },
    contents: [{
      role: 'user',
      parts: [{ text: `MODE: ${mode === 'reply' ? 'REPLY TO PLAYER' : mode === 'event' ? 'MAJOR EVENT CONVERSATION (focus deeply on the biggest active chart/tour/beef/legal event)' : '10-POST TIMELINE BATCH'}\nGAME_DATA:\n${JSON.stringify(ctx)}` }]
    }],
    generationConfig: {
      temperature: 0.95,
      responseMimeType: 'application/json'
    }
  };

  try {
    const apiRes = await generateGemini(body);
    const raw = await apiRes.json().catch(() => ({}));
    if (!apiRes.ok) {
      return res.status(apiRes.status).json({ error: raw?.error?.message || `Gemini API HTTP ${apiRes.status}` });
    }
    const text = raw?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = text.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
    const parsed = JSON.parse(cleaned);
    if (!Array.isArray(parsed.posts) || !parsed.posts.length) {
      return res.status(502).json({ error: 'Model returned invalid posts JSON.' });
    }

    const allowedSet = new Set((ctx.allowedGifs || []).map(g => g.key));
    const sanitized = parsed.posts.slice(0, 12).map((p, idx) => ({
      accountHandle: String(p.accountHandle || '').replace(/^@/, ''),
      kind: ['tweet', 'reply', 'quote'].includes(p.kind) ? p.kind : 'tweet',
      targetPostRef: typeof p.targetPostRef === 'string' && /^(batch:\d+|post:\d+)$/.test(p.targetPostRef) ? p.targetPostRef : null,
      text: String(p.text || '').trim().slice(0, 260),
      gif: p.gif && allowedSet.has(p.gif) ? p.gif : null,
      _idx: idx
    })).filter(p => p.text.length > 0);

    return res.json({ model: MODEL, posts: sanitized });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Generation failed.' });
  }
});

// Optional longer-form reports for Creative Studio.
app.post('/api/news/generate', rateLimit, async (req, res) => {
  if (!API_KEY) return res.status(500).json({ error: 'Gemini is unavailable.' });
  const facts = req.body?.facts;
  if (!facts || !facts.artist) return res.status(400).json({ error: 'Missing career facts.' });
  try {
    const result = await generateGemini({
        systemInstruction: { parts: [{ text: 'Write three short original fictional music-industry news articles for Chartline. Use only the supplied game facts. Do not invent events, quotes, statistics or real-world allegations. Use the supplied fictional outlet names. Return JSON only as {"articles":[{"outlet":"...","headline":"...","body":"..."}]}. Each body should be 1–3 sentences.' }] },
        contents: [{ role: 'user', parts: [{ text: JSON.stringify(facts) }] }],
        generationConfig: { temperature: 0.8, responseMimeType: 'application/json' }
    });
    if (!result.ok) {
      const message = result.status === 503 ? 'Gemini is temporarily busy. Try again in a moment.' :
        result.status === 429 ? 'Gemini quota was reached. Check your usage or try later.' :
        'Gemini returned HTTP ' + result.status + '.';
      return res.status(result.status >= 400 && result.status <= 599 ? result.status : 502).json({ error: message });
    }
    const data = await result.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/^\x60{3}json\s*/i, '').replace(/\x60{3}\s*$/, '').trim());
    const articles = Array.isArray(parsed.articles) ? parsed.articles.slice(0, 3).filter(a => a && typeof a.headline === 'string' && typeof a.body === 'string').map(a => ({
      outlet: String(a.outlet || '').slice(0, 60), headline: a.headline.slice(0, 180), body: a.body.slice(0, 1500)
    })) : [];
    if (!articles.length) return res.status(502).json({ error: 'No articles returned.' });
    return res.json({ articles });
  } catch {
    return res.status(502).json({ error: 'News generation failed.' });
  }
});

app.listen(PORT, () => {
  console.log(`Chartline Stan Backend running at http://localhost:${PORT} (model: ${MODEL}, key loaded: ${!!API_KEY})`);
});
