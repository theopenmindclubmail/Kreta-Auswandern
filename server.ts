import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { generateChecklistPdfBuffer } from './server/pdfGenerator.ts';
import { DOCUMENT_META } from './src/data/checklistContent.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Dynamic PDF generation endpoint (supports custom CTA URL for Page 10)
  app.get('/api/pdf', async (req, res) => {
    try {
      const rawUrl = typeof req.query.ctaUrl === 'string' ? req.query.ctaUrl.trim() : '';
      const ctaUrl = rawUrl || DOCUMENT_META.defaultCtaUrl;
      const pdfBuffer = await generateChecklistPdfBuffer(ctaUrl);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${DOCUMENT_META.filename}"`
      );
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.send(pdfBuffer);
    } catch (error) {
      console.error('PDF generation failed:', error);
      res.status(500).json({ error: 'PDF-Erstellung fehlgeschlagen.' });
    }
  });

  // Direct static PDF download route
  app.get(`/${DOCUMENT_META.filename}`, async (_req, res) => {
    try {
      const staticPdfPath = path.join(__dirname, 'public', DOCUMENT_META.filename);
      if (fs.existsSync(staticPdfPath)) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader(
          'Content-Disposition',
          `attachment; filename="${DOCUMENT_META.filename}"`
        );
        return res.sendFile(staticPdfPath);
      }
      const pdfBuffer = await generateChecklistPdfBuffer(DOCUMENT_META.defaultCtaUrl);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${DOCUMENT_META.filename}"`
      );
      return res.send(pdfBuffer);
    } catch (error) {
      console.error('Static PDF route failed:', error);
      return res.status(500).json({ error: 'PDF-Datei konnte nicht geladen werden.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
