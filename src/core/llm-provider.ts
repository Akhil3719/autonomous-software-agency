import * as https from 'https';
import * as dotenv from 'dotenv';
dotenv.config();

export class LLMProvider {
  private geminiKey?: string;
  private openAiKey?: string;

  constructor() {
    this.geminiKey = process.env.GEMINI_API_KEY;
    this.openAiKey = process.env.OPENAI_API_KEY;
  }

  hasApiKey(): boolean {
    return Boolean(this.geminiKey || this.openAiKey);
  }

  async prompt(systemPrompt: string, userPrompt: string): Promise<string | null> {
    if (this.geminiKey) {
      try {
        return await this.callGemini(systemPrompt, userPrompt);
      } catch (err) {
        console.warn('Gemini API call failed, falling back to local synthesis engine:', err);
      }
    }
    return null;
  }

  private callGemini(systemPrompt: string, userPrompt: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const postData = JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\nTask:\n${userPrompt}` }] }
        ]
      });

      const options = {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${this.geminiKey}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        }
      };

      const req = https.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            const data = JSON.parse(body);
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) resolve(text);
            else reject(new Error('No text returned from Gemini API'));
          } catch (e) {
            reject(e);
          }
        });
      });

      req.on('error', reject);
      req.write(postData);
      req.end();
    });
  }
}
