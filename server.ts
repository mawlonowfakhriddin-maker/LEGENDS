import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = path.join(distDir, 'index.html');

app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true });
});

if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      maxAge: '1y',
      immutable: true,
      index: false,
    }),
  );

  app.use((_req, res) => {
    res.sendFile(indexHtml);
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Futbol Atlasi server listening on http://0.0.0.0:${PORT}`);
});
