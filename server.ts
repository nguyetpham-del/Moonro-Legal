import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '128kb' }));

// Basic per-IP sliding window limiter for AI endpoints
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(req: Request, maxRequests = 25, windowMs = 60_000): boolean {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getSafeString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'moonrolegal' });
});

// Server-side Legal Lookup powered by Gemini (structured JSON citations & enterprise impact)
app.post('/api/legal/lookup', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, 20, 60_000)) {
    res.status(429).json({ error: 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.' });
    return;
  }

  const queryText = getSafeString(req.body?.query, 500);
  const category = getSafeString(req.body?.category, 80);

  if (queryText.length < 3) {
    res.status(400).json({ error: 'Vui lòng nhập từ khóa hoặc câu hỏi pháp lý tối thiểu 3 ký tự.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Dịch vụ tra cứu AI chưa được cấu hình khóa API trên máy chủ. Bạn vẫn có thể tra cứu kho văn bản chuẩn bên dưới.',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'Bạn là chuyên gia pháp lý doanh nghiệp tại Moonro Legal (Việt Nam). Hãy tra cứu và phân tích quy định pháp luật Việt Nam liên quan đến câu hỏi của người dùng. Trả về đúng JSON theo schema. Chỉ trích dẫn các văn bản pháp luật Việt Nam có thật (ví dụ Luật Doanh nghiệp 59/2020/QH14, Bộ luật Lao động 45/2019/QH14, Luật Đầu tư 61/2020/QH14, Luật Thương mại 36/2005/QH11, Bộ luật Dân sự 91/2015/QH13, Nghị định 13/2023/NĐ-CP). Lưu ý nếu quy định có thể đã sửa đổi thì khuyến nghị xác minh với luật sư Moonro Legal.',
      input: `Lĩnh vực ưu tiên: ${category || 'Tất cả'}.\nYêu cầu tra cứu: ${queryText}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: { type: 'string', description: 'Tóm tắt ngắn gọn kết quả tra cứu pháp lý bằng tiếng Việt.' },
            citations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  documentNumber: { type: 'string' },
                  title: { type: 'string' },
                  article: { type: 'string' },
                  keyPoint: { type: 'string' },
                },
                required: ['documentNumber', 'title', 'article', 'keyPoint'],
              },
            },
            enterpriseActions: {
              type: 'array',
              items: { type: 'string' },
            },
            riskNotice: { type: 'string' },
          },
          required: ['summary', 'citations', 'enterpriseActions', 'riskNotice'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Không nhận được kết quả từ hệ thống tra cứu. Vui lòng thử lại.' });
      return;
    }
    const parsed = JSON.parse(raw);
    res.json({ result: parsed });
  } catch (err) {
    console.error('[legal/lookup] error:', err instanceof Error ? err.message : err);
    res.status(502).json({ error: 'Không thể kết nối dịch vụ tra cứu AI lúc này. Vui lòng thử lại sau.' });
  }
});

// Server-side 24/7 Confidential Corporate Legal Consultation (stateless store: false for strict privacy)
app.post('/api/legal/consult', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, 30, 60_000)) {
    res.status(429).json({ error: 'Quá giới hạn tin nhắn trong phút. Vui lòng chờ trong giây lát.' });
    return;
  }

  const domain = getSafeString(req.body?.domain, 80) || 'Pháp lý doanh nghiệp';
  const messagesInput = Array.isArray(req.body?.messages) ? req.body.messages.slice(-10) : [];

  const sanitizedMessages: { role: 'user' | 'assistant'; content: string }[] = messagesInput
    .map((m: unknown) => {
      if (!m || typeof m !== 'object') return null;
      const role: 'user' | 'assistant' =
        (m as { role?: unknown }).role === 'assistant' ? 'assistant' : 'user';
      const content = getSafeString((m as { content?: unknown }).content, 1800);
      if (!content) return null;
      return { role, content };
    })
    .filter((m: { role: 'user' | 'assistant'; content: string } | null): m is { role: 'user' | 'assistant'; content: string } => m !== null);

  if (sanitizedMessages.length === 0) {
    res.status(400).json({ error: 'Vui lòng nhập nội dung câu hỏi tư vấn.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Trợ lý tư vấn AI 24/7 hiện chưa khả dụng. Bạn vẫn có thể gửi phiếu tư vấn bảo mật để luật sư Moonro Legal phản hồi trực tiếp.',
    });
    return;
  }

  try {
    const transcript = sanitizedMessages
      .map((m: { role: 'user' | 'assistant'; content: string }) => `${m.role === 'user' ? 'Khách hàng' : 'Chuyên gia Moonro Legal'}: ${m.content}`)
      .join('\n\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: `Bạn là Cố vấn Pháp lý Doanh nghiệp 24/7 tại Moonro Legal (moonrolegal.com), chuyên sâu lĩnh vực: ${domain}. Trả lời bằng tiếng Việt chuẩn mực, súc tích, bảo mật, đi thẳng vào rủi ro pháp lý, căn cứ pháp luật Việt Nam có thật, và các bước hành động cụ thể cho doanh nghiệp. Cuối mỗi phản hồi ngắn gọn gợi ý nếu vụ việc phức tạp khách hàng nên gửi hồ sơ ký NDA để luật sư thành viên thẩm định trực tiếp. Không sử dụng markdown quá dày đặc, trình bày mạch lạc dễ đọc.`,
      input: `Dưới đây là lịch sử trao đổi bảo mật:\n\n${transcript}\n\nHãy phản hồi lượt hỏi cuối của Khách hàng.`,
      store: false,
      generation_config: { thinking_level: 'low' },
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'Hệ thống tư vấn không tạo được phản hồi. Vui lòng thử lại.' });
      return;
    }

    res.json({ reply });
  } catch (err) {
    console.error('[legal/consult] error:', err instanceof Error ? err.message : err);
    res.status(502).json({ error: 'Kết nối tư vấn tạm gián đoạn. Vui lòng thử lại hoặc đặt lịch luật sư trực tiếp.' });
  }
});

// Server-side Blog Draft Assistant for Moonro Legal Editorial Studio
app.post('/api/legal/draft-blog', async (req: Request, res: Response) => {
  if (!checkRateLimit(req, 12, 60_000)) {
    res.status(429).json({ error: 'Bạn đã tạo nhiều bản nháp liên tiếp. Vui lòng chờ 1 phút.' });
    return;
  }

  const topic = getSafeString(req.body?.topic, 260);
  const categoryLabel = getSafeString(req.body?.categoryLabel, 80) || 'Pháp lý doanh nghiệp';

  if (topic.length < 5) {
    res.status(400).json({ error: 'Vui lòng nhập chủ đề bài viết ít nhất 5 ký tự.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Chưa cấu hình khóa API để hỗ trợ soạn thảo AI. Bạn vẫn có thể tự soạn thảo và đăng bài bình thường.',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'Bạn là Trưởng ban Biên tập Nội dung Pháp lý tại Moonro Legal. Viết bài blog chuyên sâu cho lãnh đạo doanh nghiệp, CEO, CFO và pháp chế nội bộ tại Việt Nam. Văn phong điềm đạm, sắc bén, thực tiễn. Nội dung dùng Markdown sạch (## cho đề mục, gạch đầu dòng, > cho trích dẫn lưu ý pháp lý). Trả về đúng JSON.',
      input: `Chuyên mục: ${categoryLabel}\nChủ đề bài viết: ${topic}\nHãy tạo tiêu đề, tóm tắt (excerpt), nội dung đầy đủ (400-650 từ), và 3-4 từ khóa ngắn.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            excerpt: { type: 'string' },
            content: { type: 'string' },
            tags: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: ['title', 'excerpt', 'content', 'tags'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Không tạo được bản nháp. Vui lòng thử lại.' });
      return;
    }
    const parsed = JSON.parse(raw);
    res.json({ draft: parsed });
  } catch (err) {
    console.error('[legal/draft-blog] error:', err instanceof Error ? err.message : err);
    res.status(502).json({ error: 'Không thể hỗ trợ soạn thảo AI lúc này. Vui lòng thử lại sau.' });
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Moonro Legal server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
