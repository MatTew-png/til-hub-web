import fs from 'node:fs';
import path from 'node:path';

const VAULT_DIR = process.env.TIL_VAULT_DIR
  ? path.resolve(process.env.TIL_VAULT_DIR)
  : path.resolve(process.cwd(), '../til-knowledge-base');

const TARGET_DIR = path.resolve(process.cwd(), 'src/content/til');
const TRACK_DIRS = [
  '01-fullstack-saas',
  '02-ai-automation',
  '03-enterprise-ba',
  '04-gamedev-tools',
];

if (!fs.existsSync(VAULT_DIR)) {
  console.log(`[sync-til] Vault directory not found at ${VAULT_DIR} — skipping sync.`);
  process.exit(0);
}

fs.mkdirSync(TARGET_DIR, { recursive: true });

let copied = 0;
for (const trackDir of TRACK_DIRS) {
  const fullTrackDir = path.join(VAULT_DIR, trackDir);
  if (!fs.existsSync(fullTrackDir)) continue;

  for (const entry of fs.readdirSync(fullTrackDir)) {
    if (!entry.endsWith('.md') || entry.toLowerCase() === 'readme.md') continue;
    const srcPath = path.join(fullTrackDir, entry);
    const content = fs.readFileSync(srcPath, 'utf8');
    if (!content.startsWith('---')) continue;

    fs.writeFileSync(path.join(TARGET_DIR, entry), content, 'utf8');
    copied++;
  }
}

console.log(`[sync-til] Synced ${copied} TIL note(s) from ${VAULT_DIR} -> ${TARGET_DIR}`);
