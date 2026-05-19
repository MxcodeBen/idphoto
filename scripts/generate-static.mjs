import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.resolve(root, 'dist');

// Must match the base in vite.config.js (set via BASE_PATH env var during build)
const BASE_PATH = process.env.BASE_PATH || '/idphoto/';

const langs = ['en', 'fr', 'es', 'de', 'ja', 'zh'];

const langMeta = {
  en: { title: 'PassportMaker — AI Passport & ID Photo Generator', desc: 'Create compliant passport and ID photos online with AI-powered precision. Free preview, download in minutes.' },
  fr: { title: "PassportMaker — Générateur IA de photos d'identité", desc: 'Créez des photos de passeport et d\'identité conformes en ligne avec une précision IA. Aperçu gratuit.' },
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

// Step 1: Read the built SPA index.html as template
const spaIndexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(spaIndexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(spaIndexPath, 'utf-8');

// Step 2: Find the asset files
const assetsDir = path.join(distDir, 'assets');
const distFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const cssFile = distFiles.find((f) => f.endsWith('.css'));
const jsFiles = distFiles.filter((f) => f.endsWith('.js'));

console.log(`Found assets: css=${cssFile}, js=${jsFiles.join(', ')}`);

// Verify base path is in the built HTML
if (!template.includes(BASE_PATH)) {
  console.warn(`Warning: BASE_PATH "${BASE_PATH}" not found in built HTML. Asset paths may be incorrect.`);
}
console.log('');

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

    // Build the title
    const title = meta.title.replace('PassportMaker', 'PassportMaker' + route.titleKey);

    // The full route including base path (e.g., /idphoto/zh/features)
    const fullRoute = `${BASE_PATH}${lang}${route.path ? '/' + route.path : ''}`;

    // Generate the HTML by modifying the SPA template
    let html = template
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(
        /<meta name="description" content="[^"]*" \/>/,
        `<meta name="description" content="${meta.desc}" />`
      )
      .replace(
        '<div id="root"></div>',
        `<div id="root" data-language="${lang}" data-route="${fullRoute}"></div>`
      );

    // Add initialization script before </body>
    html = html.replace(
      '</body>',
      `<script>
  window.__PASSPORTMAKER__ = {
    lang: "${lang}",
    route: "${fullRoute}",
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

// Step 4: Remove the original SPA index.html
fs.unlinkSync(spaIndexPath);

// Step 5: Create root index.html that redirects based on browser language
// Uses the BASE_PATH so it correctly goes to /idphoto/{lang}/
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
      var base = '${BASE_PATH}';
      window.location.replace(base + lang + '/');
    })();
  </script>
  <noscript>
    <meta http-equiv="refresh" content="0;url=${BASE_PATH}en/" />
  </noscript>
</head>
<body>
  <p>Redirecting to <a href="${BASE_PATH}en/">PassportMaker</a>...</p>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, 'index.html'), rootIndex, 'utf-8');

// Step 6: Create 404.html for GitHub Pages SPA fallback
// When a URL doesn't match any static file, GitHub Pages serves 404.html.
// We store the attempted path in sessionStorage and redirect to the SPA root.
const notFoundPage = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PassportMaker</title>
  <script>
    (function() {
      var base = '${BASE_PATH}';
      var currentPath = window.location.pathname;

      // Store the attempted path so the SPA can restore it
      sessionStorage.setItem('redirect', currentPath);

      // Redirect to the root which will load the SPA
      window.location.replace(base);
    })();
  </script>
</head>
<body>
  <p>Loading PassportMaker...</p>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, '404.html'), notFoundPage, 'utf-8');

console.log(`Generated ${totalFiles} static HTML files (${langs.length} languages × ${routes.length} pages)`);
console.log('Root redirect index.html created');
console.log('404.html fallback created\n');

// Step 7: Verify the output
console.log('Output structure:');
for (const lang of langs) {
  console.log(`  ${lang}/`);
  for (const route of routes) {
    const p = route.path ? `${lang}/${route.path}/` : `${lang}/`;
    const f = route.path
      ? path.join(distDir, lang, route.path, 'index.html')
      : path.join(distDir, lang, 'index.html');
    if (fs.existsSync(f)) {
      // Quick check: verify the HTML contains the language attribute
      const content = fs.readFileSync(f, 'utf-8');
      const hasLang = content.includes(`lang="${lang}"`);
      const hasRoute = content.includes(BASE_PATH + lang);
      console.log(`    ${hasLang && hasRoute ? '✓' : '⚠'}  ${p}`);
    } else {
      console.log(`    ✗  ${p} MISSING`);
    }
  }
}

console.log('\nAll static pages generated successfully!');
console.log(`Deploy the dist/ folder to GitHub Pages at path: ${BASE_PATH}`);
