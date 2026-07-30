import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { GoogleGenAI } from '@google/genai';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'gemini-api-server-proxy',
        configureServer(server) {
          server.middlewares.use('/api/gemini', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Method not allowed' }));
              return;
            }

            let bodyStr = '';
            req.on('data', (chunk) => {
              bodyStr += chunk;
            });

            req.on('end', async () => {
              res.setHeader('Content-Type', 'application/json');

              if (!apiKey) {
                // Graceful server response indicating missing API key (triggers UI DEMO mode)
                res.statusCode = 200;
                res.end(
                  JSON.stringify({
                    success: false,
                    mode: 'DEMO_MODE',
                    error: 'GEMINI_API_KEY is not configured in server environment (.env.local)',
                  })
                );
                return;
              }

              try {
                const payload = JSON.parse(bodyStr);
                const ai = new GoogleGenAI({ apiKey });
                const modelName = payload.model || 'gemini-2.5-flash';

                let response;
                if (payload.type === 'vision') {
                  response = await ai.models.generateContent({
                    model: modelName,
                    contents: [
                      {
                        role: 'user',
                        parts: [
                          { text: payload.prompt },
                          {
                            inlineData: {
                              mimeType: payload.mimeType || 'image/png',
                              data: payload.imageDataBase64,
                            },
                          },
                        ],
                      },
                    ],
                  });
                } else {
                  response = await ai.models.generateContent({
                    model: modelName,
                    contents: payload.prompt,
                    config: payload.systemInstruction
                      ? { systemInstruction: payload.systemInstruction }
                      : undefined,
                  });
                }

                const responseText = response.text || '';
                res.statusCode = 200;
                res.end(
                  JSON.stringify({
                    success: true,
                    mode: 'LIVE_AI',
                    text: responseText,
                  })
                );
              } catch (err: any) {
                console.error('[NexBuild Gemini Proxy Error]:', err?.message || err);
                res.statusCode = 200;
                res.end(
                  JSON.stringify({
                    success: false,
                    mode: 'FALLBACK_AI',
                    error: err?.message || 'Gemini server call encountered an error.',
                  })
                );
              }
            });
          });
        },
      },
    ],
  };
});
