import express = require('express');
import path = require('path');
import fs = require('fs');

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const repoRoot = path.resolve(__dirname, '../../');
const frontendDist = path.join(repoRoot, 'frontend', 'dist');

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Serve built frontend if available (production)
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.use((_req, res) => res.sendFile(path.join(frontendDist, 'index.html')));
} else {
  // During development serve repository root so existing HTML/media still work
  app.use(express.static(repoRoot));
  app.get('/', (_req, res) => res.sendFile(path.join(repoRoot, 'index.html')));
}

// Expose media and public assets under /assets
app.use('/assets', express.static(repoRoot));

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${port}`);
});
