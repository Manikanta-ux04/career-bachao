import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/gemini', async (req, res) => {
    try {
      const { prompt, systemInstruction, responseSchema } = req.body ?? {};

      if (typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'A non-empty prompt string is required.' });
        return;
      }

      if (prompt.length > 20000) {
        res.status(400).json({ error: 'Prompt exceeds maximum allowed length.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const config: Record<string, unknown> = {};
      if (typeof systemInstruction === 'string' && systemInstruction.trim()) {
        config.systemInstruction = systemInstruction;
      }
      if (responseSchema && typeof responseSchema === 'object') {
        config.responseMimeType = 'application/json';
        config.responseSchema = responseSchema;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config,
      });

      const text = response.text;
      if (!text) {
        res.status(502).json({ error: 'Empty response from Gemini.' });
        return;
      }

      res.json({ text });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Gemini request failed.';
      res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Career Bachao server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
