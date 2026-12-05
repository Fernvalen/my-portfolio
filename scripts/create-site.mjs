import fs from 'node:fs';
import path from 'node:path';

const [, , rawSlug, rawName, rawFirebaseProject] = process.argv;

if (!rawSlug) {
  console.error('Usage: npm run create-site -- <site-slug> ["Display Name"] [firebase-project-id]');
  process.exit(1);
}

const slug = rawSlug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
const displayName = rawName || slug;
const firebaseProject = rawFirebaseProject || slug;

const rootDir = process.cwd();
const templateDir = path.join(rootDir, 'templates', 'site-starter');
const targetDir = path.join(rootDir, 'sites', slug);

if (fs.existsSync(targetDir)) {
  console.error(`Target site already exists: ${targetDir}`);
  process.exit(1);
}

fs.cpSync(templateDir, targetDir, { recursive: true });

const replaceInFile = (filePath) => {
  const ext = path.extname(filePath);
  if (!['.json', '.mjs', '.ts', '.astro', '.md'].includes(ext) && path.basename(filePath) !== '.firebaserc') {
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const updated = content
    .replaceAll('__SITE_SLUG__', slug)
    .replaceAll('__SITE_NAME__', displayName)
    .replaceAll('__FIREBASE_PROJECT__', firebaseProject);
  if (content !== updated) {
    fs.writeFileSync(filePath, updated, 'utf8');
  }
};

const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else {
      replaceInFile(fullPath);
    }
  }
};

walk(targetDir);
console.log(`Created new site at sites/${slug}`);
console.log(`Next steps:\n  npm install\n  npm run dev -w sites/${slug}`);
