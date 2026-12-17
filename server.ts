import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const parsedPort = Number.parseInt(process.env.PORT ?? '', 10);
const PORT = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3000;
const isProduction =
  process.env.NODE_ENV === 'production' || process.argv.includes('--production');

app.set('trust proxy', true);
app.use(express.json({ limit: '100kb' }));

// Sliding-window IP rate limiter for enquiry validation
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 1000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recentForKey = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (recentForKey.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recentForKey);
      }
    }
  }
  const timestamps = rateLimitStore.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

const SITE_ROUTES = [
  '/',
  '/about',
  '/applications',
  '/services/software-development',
  '/services/mobile-app-development',
  '/services/website-development',
  '/services/ai-automation',
  '/services/healthcare-solutions',
  '/services/erp-business-management',
  '/creative-studio',
  '/creative-studio/ai-video-creation',
  '/creative-studio/ai-advertising',
  '/creative-studio/film-production',
  '/creative-studio/3d-animation',
  '/services/digital-marketing',
  '/services/seo-services',
  '/services/google-ads',
  '/services/meta-ads',
  '/services/social-media-management',
  '/services/graphic-design-branding',
  '/portfolio',
  '/insights',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && envUrl !== 'MY_APP_URL' && envUrl.startsWith('http')) {
    return envUrl.replace(/\/+$/, '');
  }
  const host = req.get('host');
  if (host) {
    return `${req.protocol}://${host}`;
  }
  return 'https://pranazakti.com';
}

app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /api/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n'),
  );
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const lastmod = new Date().toISOString().split('T')[0];
  const urls = SITE_ROUTES.map((route) => {
    const priority = route === '/' ? '1.0' : route.startsWith('/services/') || route.startsWith('/creative-studio') ? '0.9' : '0.8';
    return `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');

  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
  );
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'pranazakti-technology' });
});

interface EnquiryValidationBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  message?: unknown;
  sourcePage?: unknown;
  website?: unknown; // Honeypot field
}

app.post('/api/enquiries/validate', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      ok: false,
      error: 'Too many enquiry requests from this connection. Please wait a few minutes and try again.',
    });
    return;
  }

  const body = (req.body ?? {}) as EnquiryValidationBody;

  // Honeypot anti-spam trap: bots often populate hidden "website" fields
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(400).json({
      ok: false,
      error: 'Automated submission detected and blocked.',
    });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const sourcePage = typeof body.sourcePage === 'string' ? body.sourcePage.trim() : '/contact';

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ ok: false, error: 'Please enter your full name (2 to 120 characters).' });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email) || email.length > 160) {
    res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
    return;
  }

  if (phone.length > 30) {
    res.status(400).json({ ok: false, error: 'Phone number cannot exceed 30 characters.' });
    return;
  }

  if (company.length > 120) {
    res.status(400).json({ ok: false, error: 'Company name cannot exceed 120 characters.' });
    return;
  }

  if (service.length < 2 || service.length > 100) {
    res.status(400).json({ ok: false, error: 'Please select a service or solution area.' });
    return;
  }

  if (budget.length > 60) {
    res.status(400).json({ ok: false, error: 'Budget range cannot exceed 60 characters.' });
    return;
  }

  if (message.length < 10 || message.length > 3000) {
    res.status(400).json({ ok: false, error: 'Please provide project details between 10 and 3,000 characters.' });
    return;
  }

  const sanitized = {
    name,
    email,
    phone,
    company,
    service,
    budget,
    message,
    sourcePage: sourcePage.slice(0, 120) || '/contact',
  };

  // Optional outbound notification webhook if configured in environment
  const rawWebhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (rawWebhookUrl) {
    try {
      const parsedWebhook = new URL(rawWebhookUrl);
      if (parsedWebhook.protocol === 'https:' || parsedWebhook.protocol === 'http:') {
        await fetch(parsedWebhook.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(5000),
          body: JSON.stringify({
            event: 'pranazakti.enquiry.validated',
            submittedAt: new Date().toISOString(),
            enquiry: sanitized,
          }),
        });
      }
    } catch (err) {
      console.error('Optional enquiry webhook notification failed:', err);
    }
  }

  res.json({ ok: true, sanitized });
});

app.all('/api/*', (_req, res) => {
  res.status(404).json({ ok: false, error: 'API route not found.' });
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
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    if (!fs.existsSync(indexHtmlPath)) {
      throw new Error(
        `Production build not found at ${indexHtmlPath}. Run "npm run build" before starting in production.`,
      );
    }
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(indexHtmlPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Pranazakti Technology server (${isProduction ? 'production' : 'development'}) listening on http://0.0.0.0:${PORT}`,
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
