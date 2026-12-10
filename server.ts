import fs from 'fs';
import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

// Ensure DISABLE_HMR is set to 'true' in development mode to honor AI Studio constraints and avoid proxy WebSocket errors
if (process.env.DISABLE_HMR === undefined) {
  process.env.DISABLE_HMR = 'true';
}

const SITE_BASE_URL = 'https://www.examseatfinder.online';
const PRODUCTION_ROUTES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Exam Seat Finder | University Examination Portal',
    description:
      'Find your examination room number, seat number, and exam schedule instantly using your admission number only.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Exam Seat Finder',
    description:
      'Read how Exam Seat Finder processes admission number lookups, feedback submissions, cookies, and Google AdSense disclosures.',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Exam Seat Finder',
    description:
      'Review the terms of use, student responsibilities, seating accuracy disclaimers, and permitted usage guidelines for Exam Seat Finder.',
  },
};

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const app = express();
const PORT = Number(process.env.PORT) || 3000;

async function start() {
  if (process.env.NODE_ENV !== 'production') {
    app.use(express.static('public'));
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    const distIndexPath = path.resolve(process.cwd(), 'dist', 'index.html');
    const baseHtml = fs.existsSync(distIndexPath)
      ? fs.readFileSync(distIndexPath, 'utf-8')
      : '';

    app.get('*', (req, res) => {
      const cleanPath = ((req.path || '/').replace(/\/+$/, '') || '/').toLowerCase();
      const lastSegment = cleanPath.split('/').pop() || '';
      const looksLikeStaticAsset =
        cleanPath.startsWith('/assets/') ||
        cleanPath.startsWith('/api/') ||
        lastSegment.includes('.');

      if (looksLikeStaticAsset) {
        return res.status(404).type('text/plain').send('Not Found');
      }

      const routeMeta = PRODUCTION_ROUTES[cleanPath];
      if (!baseHtml) {
        return res.status(routeMeta ? 200 : 404).send('Not Found');
      }

      const canonicalUrl =
        cleanPath === '/' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${cleanPath}`;
      const title = escapeHtmlAttr(routeMeta?.title || 'Page Not Found | Exam Seat Finder');
      const description = escapeHtmlAttr(
        routeMeta?.description || PRODUCTION_ROUTES['/'].description
      );

      let injectedHtml = baseHtml
        .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${description}" />`
        )
        .replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${canonicalUrl}" />`
        )
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="${canonicalUrl}" />`
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="${title}" />`
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="${description}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
          `<meta name="twitter:title" content="${title}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="twitter:description" content="${description}" />`
        );

      if (!routeMeta) {
        injectedHtml = injectedHtml.replace(
          '</head>',
          '    <meta name="robots" content="noindex, nofollow" />\n  </head>'
        );
      }

      return res.status(routeMeta ? 200 : 404).type('text/html').send(injectedHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

start();
