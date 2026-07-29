import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side Gemini API endpoint for AI Tafakur
  app.post("/api/tafakur", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const clientApiKey = (req.headers["x-gemini-api-key"] as string) || req.body?.apiKey;
      const apiKey = (clientApiKey && clientApiKey.trim()) || process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: "API Key Gemini belum diisi.",
          requiresApiKey: true,
          message: "API Key Gemini belum diisi. Silakan masukkan API Key Gemini Anda di menu 'Pengaturan API Key' aplikasi, atau atur environment variable GEMINI_API_KEY pada hosting."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
      let lastError: any = null;
      let text = "";

      const contents = `Kamu adalah asisten spiritual Islami untuk program "JURNAL SYUKUR DAN MUHASABAH terhadap 1000 NIKMAT ALLAH".
User menuliskan curhatan atau keadaannya: "${prompt}".

Buatkan respons JSON dengan format:
{
  "title": "Judul renungan syukur singkat (maksimal 6 kata)",
  "reflection": "Refleksi mendalam dan menenteramkan hati 2-3 kalimat yang mengaitkan dengan nikmat Allah",
  "doa": "Doa singkat berbahasa Arab dan terjemahannya yang cocok untuk situasi ini",
  "recommendedChapterId": nomor bab yang cocok dari 1 sampai 50,
  "tags": ["Tag1", "Tag2", "Tag3"]
}`;

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              responseMimeType: "application/json",
            },
          });
          text = response.text || "";
          if (text) break;
        } catch (err: any) {
          console.warn(`Attempt with model ${modelName} failed:`, err?.message || err);
          lastError = err;
        }
      }

      if (!text && lastError) {
        throw lastError;
      }

      let parsedData;
      try {
        parsedData = JSON.parse(text);
      } catch (err) {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Failed to parse response JSON");
        }
      }

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error in /api/tafakur endpoint:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI response" });
    }
  });

  // Server-side Gemini API endpoint for AI Refine Text (Edit Kalimat dengan AI)
  app.post("/api/refine-text", async (req, res) => {
    try {
      const { text, context, fields } = req.body;

      const clientApiKey = (req.headers["x-gemini-api-key"] as string) || req.body?.apiKey;
      const apiKey = (clientApiKey && clientApiKey.trim()) || process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: "API Key Gemini belum diisi.",
          requiresApiKey: true,
          message: "API Key Gemini belum diisi. Silakan masukkan API Key Gemini Anda di menu 'Pengaturan API Key' aplikasi, atau atur environment variable GEMINI_API_KEY pada hosting."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
      let lastError: any = null;
      let rawResponse = "";

      let contents = "";
      if (fields && typeof fields === "object") {
        contents = `Kamu adalah editor bahasa dan penyunting teks Islami profesional untuk buku "1000 Nikmat Allah - Jurnal dan Muhasabah".
Tugasmu adalah memperbaiki kalimat-kalimat pengisian pengguna di bawah ini agar tertata dengan sangat baik, santun, indah, serta memenuhi tata bahasa dan kaidah bahasa Indonesia yang baik dan benar (PUEBI/EYD).
Jangan mengubah makna inti, niat asli, atau fakta yang ditulis pengguna.

Data Isian Pengguna:
${JSON.stringify(fields, null, 2)}

Kembalikan respons JSON dengan kunci yang persis sama seperti objek masukan, dimana nilai dari setiap kunci adalah kalimat yang telah disempurnakan. Jika suatu kolom kosong atau hanya berupa tanda titik, biarkan tetap string kosong ("").
Format respons JSON:
{
  "nikmat1": "kalimat perbaikan...",
  "nikmat2": "kalimat perbaikan...",
  "nikmat3": "kalimat perbaikan...",
  "muhasabahA1": "kalimat perbaikan...",
  "muhasabahA2": "kalimat perbaikan...",
  "muhasabahA3": "kalimat perbaikan...",
  "ibadah": "kalimat perbaikan...",
  "akhlak": "kalimat perbaikan...",
  "kebaikan": "kalimat perbaikan...",
  "doa": "kalimat perbaikan..."
}`;
      } else {
        if (!text || typeof text !== "string") {
          return res.status(400).json({ error: "Text or fields object is required" });
        }

        contents = `Kamu adalah editor bahasa dan penyunting teks Islami profesional untuk buku "1000 Nikmat Allah - Jurnal dan Muhasabah".
Tugasmu adalah memperbaiki dan menyempurnakan kalimat masukan pengguna berikut agar tertata dengan sangat baik, santun, indah, serta memenuhi tata bahasa dan kaidah bahasa Indonesia yang baik dan benar (PUEBI/EYD).
Pertahankan maksud, niat, dan esensi asli pengguna. Jangan mengubah makna atau fakta asli, perbaiki tata bahasa, diksi, dan alurnya.

Konteks Kolom: ${context || 'Pengisian Jurnal Syukur'}
Teks Asli Pengguna: "${text}"

Buatkan respons JSON dengan format:
{
  "originalText": "${text.replace(/"/g, '\\"')}",
  "refinedText": "Kalimat perbaikan yang telah disempurnakan secara santun dan sesuai kaidah bahasa Indonesia yang baik dan benar",
  "explanation": "Penjelasan singkat perubahan (1 kalimat)"
}`;
      }

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              responseMimeType: "application/json",
            },
          });
          rawResponse = response.text || "";
          if (rawResponse) break;
        } catch (err: any) {
          console.warn(`Attempt with model ${modelName} failed:`, err?.message || err);
          lastError = err;
        }
      }

      if (!rawResponse && lastError) {
        throw lastError;
      }

      let parsedData;
      try {
        parsedData = JSON.parse(rawResponse);
      } catch (err) {
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Failed to parse response JSON from AI");
        }
      }

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error in /api/refine-text endpoint:", error);
      res.status(500).json({ error: error.message || "Failed to refine text with AI" });
    }
  });

  // Server-side Gemini API endpoint for AI Generate Worksheet (Isi Otomatis Sesuai Tema Bab)
  app.post("/api/generate-worksheet", async (req, res) => {
    try {
      const { chapterId, chapterTitle, subtitle, q1, q2, q3, doaPrompt } = req.body;

      const clientApiKey = (req.headers["x-gemini-api-key"] as string) || req.body?.apiKey;
      const apiKey = (clientApiKey && clientApiKey.trim()) || process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: "API Key Gemini belum diisi.",
          requiresApiKey: true,
          message: "API Key Gemini belum diisi. Silakan masukkan API Key Gemini Anda di menu 'Pengaturan API Key' aplikasi, atau atur environment variable GEMINI_API_KEY pada hosting."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
      let lastError: any = null;
      let rawResponse = "";

      const contents = `Kamu adalah asisten spiritual Islami dan mentor muhasabah untuk buku "1000 Nikmat Allah - Jurnal dan Muhasabah".
Tugasmu adalah membuatkan contoh isian jurnal syukur yang sangat mendalam, realistis, menyentuh hati, santun, dan sesuai kaidah bahasa Indonesia untuk Bab #${chapterId}: "${chapterTitle}".
Tema bab ini adalah: "${subtitle || chapterTitle}".
Banyak pengguna yang ingin mengisi lembar kerja ini namun tidak kepikiran apa yang harus ditulis. Buatkan inspirasi isian yang nyata dan tulus agar dapat menjadi titik tolak refleksi mereka.

Pertanyaan Muhasabah untuk Bab Ini:
1. "${q1 || 'Evaluasi syukur terhadap nikmat bab ini'}"
2. "${q2 || 'Evaluasi ibadah dan ketaatan'}"
3. "${q3 || 'Evaluasi akhlak dan perilaku'}"
Inspirasi Doa: "${doaPrompt || 'Mohon kebaikan dan syukur'}"

Kembalikan respons JSON dengan format berikut:
{
  "nikmat1": "Satu nikmat konkret dan mendalam yang rasanya benar-benar dialami terkait bab ini (1-2 kalimat)",
  "nikmat2": "Nikmat kedua yang berkaitan dengan tema bab ini dalam kehidupan sehari-hari (1-2 kalimat)",
  "nikmat3": "Nikmat ketiga yang sering dilupakan orang namun sangat berharga pada bab ini (1-2 kalimat)",
  "muhasabahA1": "Jawaban jujur, kerendahan hati, dan evaluasi diri atas pertanyaan 1 (1-2 kalimat)",
  "muhasabahA2": "Jawaban jujur dan evaluasi diri atas pertanyaan 2 (1-2 kalimat)",
  "muhasabahA3": "Jawaban jujur dan evaluasi diri atas pertanyaan 3 (1-2 kalimat)",
  "ibadah": "Komitmen tindakan ibadah nyata yang akan ditingkatkan terkait bab ini",
  "akhlak": "Komitmen perbaikan sikap atau akhlak nyata sehari-hari terkait bab ini",
  "kebaikan": "Aksi kebaikan nyata kepada sesama, keluarga, atau lingkungan terkait bab ini",
  "doa": "Doa pribadi yang hangat, tulus, dan mendalam selaras dengan inspirasi doa bab ini"
}`;

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              responseMimeType: "application/json",
            },
          });
          rawResponse = response.text || "";
          if (rawResponse) break;
        } catch (err: any) {
          console.warn(`Attempt with model ${modelName} failed in generate-worksheet:`, err?.message || err);
          lastError = err;
        }
      }

      if (!rawResponse && lastError) {
        throw lastError;
      }

      let parsedData;
      try {
        parsedData = JSON.parse(rawResponse);
      } catch (err) {
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Failed to parse response JSON from AI");
        }
      }

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error in /api/generate-worksheet endpoint:", error);
      res.status(500).json({ error: error.message || "Failed to generate worksheet with AI" });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
