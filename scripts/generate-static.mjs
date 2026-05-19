import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.resolve(root, 'dist');

const langs = ['en', 'fr', 'es', 'de', 'ja', 'zh'];

const langMeta = {
  en: { title: 'PassportMaker — AI Passport & ID Photo Generator', desc: 'Create compliant passport and ID photos online with AI-powered precision. Free preview, download in minutes.' },
  fr: { title: 'PassportMaker — Générateur IA de photos d\'identité', desc: 'Créez des photos de passeport et d\'identité conformes en ligne avec une précision IA. Aperçu gratuit.' },
  es: { title: 'PassportMaker — Generador IA de fotos para pasaporte', desc: 'Cree fotos de pasaporte e identificación conformes en línea con precisión de IA. Vista previa gratuita.' },
  de: { title: 'PassportMaker — KI-Passbild-Generator', desc: 'Erstellen Sie konforme Pass- und Ausweisfotos online mit KI-Präzision. Kostenlose Vorschau.' },
  ja: { title: 'PassportMaker — AIパスポート写真ジェネレーター', desc: 'AIの精度で準拠したパスポート・ID写真をオンラインで作成。無料プレビュー。' },
  zh: { title: 'PassportMaker — AI证件照与护照照片生成器', desc: '使用AI精度在线创建合规的护照和证件照片。免费预览，几分钟内下载。' },
};

const routes = [
  { path: '', page: 'home', titleKey: '' },
  { path: 'features', page: 'features', titleKey: ' — Features' },
  { path: 'pricing', page: 'pricing', titleKey: ' — Pricing' },
  { path: 'editor', page: 'editor', titleKey: ' — Photo Editor' },
  { path: 'faq', page: 'faq', titleKey: ' — FAQ' },
  { path: 'privacy', page: 'privacy', titleKey: ' — Privacy Policy' },
];

// Step 1: Move the SPA index.html aside (we'll use it as template)
const spaIndexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(spaIndexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(spaIndexPath, 'utf-8');

// Step 2: Find the asset paths by reading the dist directory
const distFiles = fs.readdirSync(path.join(distDir, 'assets'));
const cssFile = distFiles.find((f) => f.endsWith('.css'));
const jsFiles = distFiles.filter((f) => f.endsWith('.js'));

console.log(`Found assets: css=${cssFile}, js=${jsFiles.join(', ')}\n`);

// Step 3: Generate static HTML files for each language + route
let totalFiles = 0;

for (const lang of langs) {
  const meta = langMeta[lang];

  for (const route of routes) {
    // Determine output directory
    const outputDir = route.path
      ? path.join(distDir, lang, route.path)
      : path.join(distDir, lang);

    fs.mkdirSync(outputDir, { recursive: true });

    // Calculate relative path from output dir back to dist root (for assets)
    const depth = route.path ? route.path.split('/').length + 1 : 1;
    const assetPrefix = depth === 1 ? '' : '../'.repeat(depth);

    // Build the title
    const title = meta.title.replace('PassportMaker', 'PassportMaker' + route.titleKey);

    // Generate the HTML by modifying the SPA template
    let html = template
      // Set lang attribute
      .replace('<html lang="en">', `<html lang="${lang}">`)
      // Set title
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      // Set meta description
      .replace(
        /<meta name="description" content="[^"]*" \/>/,
        `<meta name="description" content="${meta.desc}" />`
      )
      // Add data attributes to root div
      .replace(
        '<div id="root"></div>',
        `<div id="root" data-language="${lang}" data-route="/${lang}${route.path ? '/' + route.path : ''}"></div>`
      );

    // Fix asset paths to be relative from the output directory
    // Vite puts assets in /assets/..., we need to prefix with relative path
    html = html.replace(
      /src="\/assets\//g,
      `src="${assetPrefix}assets/`
    );
    html = html.replace(
      /href="\/assets\//g,
      `href="${assetPrefix}assets/`
    );

    // Add initialization script before </body>
    html = html.replace(
      '</body>',
      `<script>
  window.__PASSPORTMAKER__ = {
    lang: "${lang}",
    route: "/${lang}${route.path ? '/' + route.path : ''}",
    page: "${route.page}"
  };
</script>
</body>`
    );

    // Write the output file
    const outputPath = path.join(outputDir, 'index.html');
    fs.writeFileSync(outputPath, html, 'utf-8');
    totalFiles++;
  }
}

// Step 4: Remove the original SPA index.html (we now have language-specific ones)
fs.unlinkSync(spaIndexPath);

// Step 5: Create a root index.html that redirects based on browser language
const rootIndex = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PassportMaker — Redirecting...</title>
  <script>
    (function() {
      var supportedLangs = ['en', 'fr', 'es', 'de', 'ja', 'zh'];
      var browserLang = (navigator.language || 'en').split('-')[0];
      var lang = supportedLangs.includes(browserLang) ? browserLang : 'en';
      window.location.replace('/' + lang + '/');
    })();
  </script>
  <noscript>
    <meta http-equiv="refresh" content="0;url=/en/" />
  </noscript>
</head>
<body>
  <p>Redirecting to <a href="/en/">PassportMaker</a>...</p>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, 'index.html'), rootIndex, 'utf-8');

console.log(`Generated ${totalFiles} static HTML files (${langs.length} languages × ${routes.length} pages)`);
console.log('Root redirect index.html created\n');

// Step 6: Verify the output
console.log('Output structure:');
for (const lang of langs) {
  console.log(`  /${lang}/`);
  for (const route of routes) {
    const p = route.path ? `/${lang}/${route.path}/` : `/${lang}/`;
    const f = route.path
      ? path.join(distDir, lang, route.path, 'index.html')
      : path.join(distDir, lang, 'index.html');
    if (fs.existsSync(f)) {
      console.log(`    ✓ ${p}`);
    } else {
      console.log(`    ✗ ${p} MISSING`);
    }
  }
}

console.log('\nAll static pages generated successfully!');
