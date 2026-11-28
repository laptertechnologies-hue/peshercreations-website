const express = require('express');
const compression = require('compression');
const fs = require('fs');
const path = require('path');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.join(__dirname, '..', 'dist');
const DATA_DIR = path.join(__dirname, '..', 'data');
const QUOTES_FILE = path.join(DATA_DIR, 'quotes.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

app.use(compression());
app.use(express.json({ limit: '64kb' }));

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

// Comprehensive HTTP security headers
app.use((_req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('Content-Security-Policy', CSP_POLICY);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()'
  );
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  next();
});

// Lightweight per-IP rate limiter for quote submissions (max 10 per 15 minutes)
const quoteRateMap = new Map();
function checkQuoteRateLimit(ip) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const recent = (quoteRateMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (recent.length >= 10) return false;
  recent.push(now);
  quoteRateMap.set(ip, recent);
  return true;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'peshercreations-website', timestamp: new Date().toISOString() });
});

// Save quote inquiries
app.post('/api/quotes', (req, res) => {
  try {
    const clientIp = req.ip || 'unknown';
    if (!checkQuoteRateLimit(clientIp)) {
      return res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
    }

    const { name, phone, email, service, details } = req.body || {};
    if (!name || !phone || !details) {
      return res.status(400).json({ error: 'Name, phone, and project details are required.' });
    }
    let list = [];
    if (fs.existsSync(QUOTES_FILE)) {
      list = JSON.parse(fs.readFileSync(QUOTES_FILE, 'utf8') || '[]');
    }
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: String(name).trim().slice(0, 120),
      phone: String(phone).trim().slice(0, 40),
      email: String(email || '').trim().slice(0, 160),
      service: String(service || 'General Inquiry').trim().slice(0, 120),
      details: String(details).trim().slice(0, 4000),
      createdAt: new Date().toISOString(),
    };
    list.unshift(entry);
    fs.writeFileSync(QUOTES_FILE, JSON.stringify(list, null, 2), 'utf8');
    return res.status(201).json({ success: true, id: entry.id });
  } catch (err) {
    console.error('Failed to store quote:', err);
    return res.status(500).json({ error: 'Unable to record quote right now.' });
  }
});

// SEO robots.txt & sitemap.xml
app.get('/robots.txt', (_req, res) => {
  res
    .type('text/plain')
    .send('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://peshercreations.com/sitemap.xml\n');
});

app.get('/sitemap.xml', (_req, res) => {
  const pages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/services', priority: '0.9', changefreq: 'weekly' },
    { path: '/projects', priority: '0.9', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
    { path: '/cookie-policy', priority: '0.4', changefreq: 'yearly' },
  ];
  const today = new Date().toISOString().split('T')[0];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map(
        (p) =>
          `  <url><loc>https://peshercreations.com${p.path}</loc><lastmod>${today}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`
      )
      .join('\n') +
    '\n</urlset>';
  res.type('application/xml').send(xml);
});

// Static files with caching
app.use(
  express.static(DIST_DIR, {
    index: false,
    maxAge: '7d',
  })
);

const ROUTE_SEO = {
  '/': {
    title: 'Pesher Creations — Building Excellence Across Uganda',
    description:
      'Architectural design, building construction, power systems and civil works across Uganda by Pesher Creations. Honest pricing, skilled crews.',
  },
  '/services': {
    title: 'Services — Pesher Creations',
    description:
      'Architectural design and 3D concepts, building construction, power and electro-mechanical, civil works, land surveying and consultancy.',
  },
  '/projects': {
    title: 'Projects — Pesher Creations',
    description:
      'Homes in Mukono and Kakiri, 3D concepts, box culverts, drainage and electro-mechanical installations by Pesher Creations.',
  },
  '/contact': {
    title: 'Contact & Quotes — Pesher Creations',
    description:
      'Request a clear, honest quotation from Pesher Creations for design, construction, power or civil works in Uganda.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Pesher Creations',
    description:
      'How Pesher Creations collects, uses, and protects your personal and project inquiry information.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy — Pesher Creations',
    description:
      'Details on the cookies and local storage used on peshercreations.com and how to manage your preferences.',
  },
};

const indexTemplatePath = path.join(DIST_DIR, 'index.html');
let cachedIndexHtml = '';
if (fs.existsSync(indexTemplatePath)) {
  cachedIndexHtml = fs.readFileSync(indexTemplatePath, 'utf8');
}

// SPA fallback with server-side route meta & canonical tags for search crawlers
app.get('*', (req, res) => {
  if (!cachedIndexHtml && fs.existsSync(indexTemplatePath)) {
    cachedIndexHtml = fs.readFileSync(indexTemplatePath, 'utf8');
  }
  const cleanPath = ROUTE_SEO[req.path] ? req.path : '/';
  const canonicalUrl = `https://peshercreations.com${cleanPath}`;
  const seo = ROUTE_SEO[req.path] || ROUTE_SEO['/'];

  const html = cachedIndexHtml
    .replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${seo.description}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${seo.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${seo.description}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );

  if (!ROUTE_SEO[req.path] && req.path !== '/') {
    res.status(404);
  }
  res.setHeader('Cache-Control', 'no-cache');
  res.type('html').send(html);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Pesher Creations website running on port ${PORT}`);
});
