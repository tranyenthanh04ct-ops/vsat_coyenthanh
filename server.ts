import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // API health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "V-SAT FPT Education Exam System" });
  });

  // AI endpoint: Parse or Generate 21-Question V-SAT Exam
  app.post("/api/ai/parse-exam", async (req, res) => {
    try {
      const { text, subject, examTitle, fileContent } = req.body;
      const ai = getAiClient();

      if (!ai) {
        return res.status(200).json({
          success: false,
          fallback: true,
          message: "GEMINI_API_KEY not configured or offline mode. Using intelligent built-in parser.",
        });
      }

      const prompt = `Bạn là chuyên gia khảo thí V-SAT của FPT Education. Hãy phân tích hoặc tạo đề thi V-SAT 21 câu chuẩn 150 điểm cho môn "${subject || 'Toán học'}" với tiêu đề "${examTitle || 'Đề thi V-SAT FPT'}".
Nội dung văn bản/tài liệu tham khảo:
"""
${(fileContent || text || '').slice(0, 8000)}
"""

YÊU CẦU CẤU TRÚC 21 CÂU CHUẨN V-SAT (TỔNG 150 ĐIỂM):
- Phần 1: 9 câu Đúng/Sai (Câu 1 đến Câu 9). Mỗi câu có 4 tiểu mục a, b, c, d. Mỗi tiểu mục có text và correctAnswer (true/false).
- Phần 2: 5 câu Ghép hợp (Câu 10 đến Câu 14). Mỗi câu có 4 vế trái (1, 2, 3, 4) và 4 vế phải (A, B, C, D) cùng bảng ghép đúng.
- Phần 3: 6 câu MCQ theo nhóm (Câu 15 đến Câu 20). Gồm 2 nhóm ngữ liệu (mỗi nhóm 3 câu hoặc 2-4 câu). Có contextData (đoạn văn, bảng số liệu hoặc tình huống) và các câu hỏi trắc nghiệm A, B, C, D.
- Phần 4: Câu 21 gồm 5 câu trả lời ngắn (Short Answer) hoặc bài tự luận (Essay) với thang điểm 30 điểm (6 điểm x 5 câu).

Trả về ĐÚNG định dạng JSON theo schema:
{
  "title": "${examTitle || 'Đề thi V-SAT Thử Nghiệm'}",
  "subject": "${subject || 'Toán học'}",
  "description": "Đề thi chuẩn hóa V-SAT FPT Education cấu trúc 21 câu 150 điểm.",
  "durationMinutes": 60,
  "questions": [
    // 21 questions structured appropriately
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);

      return res.json({
        success: true,
        data: parsedData,
      });
    } catch (error: any) {
      console.error("AI Exam Parsing error:", error);
      return res.status(200).json({
        success: false,
        error: error.message || "Failed to process with AI",
        fallback: true,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`V-SAT FPT Education Server running on http://localhost:${PORT}`);
  });
}

startServer();
