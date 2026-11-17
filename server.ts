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
  '/about': {
    title: 'About Us | Exam Seat Finder',
    description:
      'Learn how Exam Seat Finder simplifies examination room and seat number lookup for university students using their admission number.',
  },
  '/how-it-works': {
    title: 'How It Works | Exam Seat Finder',
    description:
      'Step-by-step guide to finding your examination room, seat number, course code, and shift timing on Exam Seat Finder.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | Exam Seat Finder',
    description:
      'Answers to common student questions about admission number search, missing records, verifying exam details, and reporting issues.',
  },
  '/contact': {
    title: 'Contact Us | Exam Seat Finder',
    description:
      'Contact the Exam Seat Finder support team via email or submit feedback and seating issue reports.',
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
const PORT = 3000;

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
      const cleanPath = (req.path || '/').replace(/\/+$/, '') || '/';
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

      const injectedHtml = baseHtml
        .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(
          /<meta name="description" content="[^"]*"\s*\/>/,
          `<meta name="description" content="${description}" />`
        )
        .replace(
          /<link rel="canonical" href="[^"]*"\s*\/>/,
          `<link rel="canonical" href="${canonicalUrl}" />`
        )
        .replace(
          /<meta property="og:url" content="[^"]*"\s*\/>/,
          `<meta property="og:url" content="${canonicalUrl}" />`
        )
        .replace(
          /<meta property="og:title" content="[^"]*"\s*\/>/,
          `<meta property="og:title" content="${title}" />`
        )
        .replace(
          /<meta property="og:description" content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${description}" />`
        )
        .replace(
          /<meta name="twitter:title" content="[^"]*"\s*\/>/,
          `<meta name="twitter:title" content="${title}" />`
        )
        .replace(
          /<meta name="twitter:description" content="[^"]*"\s*\/>/,
          `<meta name="twitter:description" content="${description}" />`
        );

      return res.status(routeMeta ? 200 : 404).type('text/html').send(injectedHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

start();
