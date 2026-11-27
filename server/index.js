const express = require('express');
const compression = require('compression');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.join(__dirname, '..', 'dist');
const DATA_DIR = path.join(__dirname, '..', 'data');
const QUOTES_FILE = path.join(DATA_DIR, 'quotes.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

app.use(compression());
app.use(express.json({ limit: '1mb' }));

// Security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'peshercreations-website', timestamp: new Date().toISOString() });
});

// Save quote inquiries
app.post('/api/quotes', (req, res) => {
  try {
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
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: String(email || '').trim(),
      service: String(service || 'General Inquiry').trim(),
      details: String(details).trim(),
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
  res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: https://peshercreations.com/sitemap.xml\n');
});

app.get('/sitemap.xml', (_req, res) => {
  const urls = ['/', '/services', '/projects', '/contact'];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        (u) =>
          `  <url><loc>https://peshercreations.com${u}</loc><changefreq>weekly</changefreq><priority>${
            u === '/' ? '1.0' : '0.8'
          }</priority></url>`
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
    title: 'Pesher Constructions — Building Excellence Across Uganda',
    description:
      'Architectural design, building construction, power systems and civil works across Uganda. Honest pricing, skilled crews.',
  },
  '/services': {
    title: 'Services — Pesher Constructions',
    description:
      'Architectural design and 3D concepts, building construction, power and electro-mechanical, civil works, land surveying and consultancy.',
  },
  '/projects': {
    title: 'Projects — Pesher Constructions',
    description:
      'Homes in Mukono and Kakiri, 3D concepts, box culverts, drainage and electro-mechanical installations by Pesher.',
  },
  '/contact': {
    title: 'Contact & Quotes — Pesher Constructions',
    description:
      'Request a clear, honest quotation for design, construction, power or civil works in Uganda.',
  },
};

const indexTemplatePath = path.join(DIST_DIR, 'index.html');
let cachedIndexHtml = '';
if (fs.existsSync(indexTemplatePath)) {
  cachedIndexHtml = fs.readFileSync(indexTemplatePath, 'utf8');
}

// SPA fallback with server-side route meta tags for social/search crawlers
app.get('*', (req, res) => {
  if (!cachedIndexHtml && fs.existsSync(indexTemplatePath)) {
    cachedIndexHtml = fs.readFileSync(indexTemplatePath, 'utf8');
  }
  const seo = ROUTE_SEO[req.path] || ROUTE_SEO['/'];
  const html = cachedIndexHtml
    .replace(
      /<title>.*?<\/title>/,
      `<title>${seo.title}</title>`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${seo.description}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${seo.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${seo.description}" />`
    );

  res.setHeader('Cache-Control', 'no-cache');
  res.type('html').send(html);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Pesher Creations website running on port ${PORT}`);
});
