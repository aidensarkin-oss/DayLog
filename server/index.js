import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Anthropic from '@anthropic-ai/sdk';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync } from 'fs';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const isProd = existsSync(distDir);

const app = express();
app.use(cors());
app.use(express.json());

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `Parse this day journal entry. Return ONLY valid JSON, no markdown:
{
  "wakeTime": "string or null",
  "bedTime": "string or null",
  "sleep": "duration string or null",
  "meals": ["array of meal descriptions"],
  "workout": "string or null",
  "highlights": ["array of accomplishments"],
  "todos": ["array of next-day todos"],
  "mood": "one word",
  "productivity": 0-100,
  "goalActuals": { [each goal.id]: number_or_null }
}
Estimate numeric values from context. Use null if not mentioned.`;

app.post('/api/parse', async (req, res) => {
  try {
    const { raw, goals } = req.body;
    if (!raw) return res.status(400).json({ error: 'raw entry required' });

    const goalsContext = goals?.length
      ? `\n\nGoals to extract actuals for: ${goals.map(g => `${g.id} (${g.label}, ${g.unit})`).join(', ')}`
      : '';

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: raw + goalsContext }],
    });

    const text = message.content[0].text.trim();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return res.status(502).json({ error: 'No JSON in response' });

    const parsed = JSON.parse(jsonMatch[0]);
    res.json(parsed);
  } catch (err) {
    console.error(err);
    if (err instanceof SyntaxError) return res.status(502).json({ error: 'Failed to parse Claude response' });
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// Serve the React build in production
if (isProd) {
  app.use(express.static(distDir));
  app.get(/(.*)/, (_req, res) => res.sendFile(join(distDir, 'index.html')));
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`DayLog running on :${PORT} [${isProd ? 'production' : 'dev'}]`));
