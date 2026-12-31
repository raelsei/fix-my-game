// Collects the `sees:` line of every topic in the four guides into index.md.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const guides = {
  'one-more-go': ['Why people keep playing: goals, rewards, difficulty, prices', 'mechanics', 'sections'],
  'walk-this-way': ['Maps, levels, enemies and characters', 'topics', 'guide'],
  'name-the-look': ['Light, materials, effects, animation, camera and speed', 'terms', 'guide'],
  'loud-and-clear': ['Sound, interface, text and accessibility', 'topics', 'guide'],
};
const git = (...args) => execFileSync('git', args, { stdio: ['ignore', 'pipe', 'pipe'] });
const field = (text, name) => text.match(new RegExp(`^${name}: *(.*)$`, 'm'))?.[1].replace(/^(['"])(.*)\1$/, '$2').replaceAll("''", "'") ?? '';
const list = dir => { try { return readdirSync(dir).filter(f => f.endsWith('.md')).sort((a, b) => parseInt(a) - parseInt(b)); } catch { return []; } };

const home = mkdtempSync(join(tmpdir(), 'guides-')), out = ['# What the player says, and the file that helps', '', 'Made by `build.mjs`. Do not edit. Each line: complaint (other words) → name → file.'];
try {
  for (const [repo, [about, ...folders]] of Object.entries(guides)) {
    const dir = join(home, repo);
    try { git('ls-remote', `https://github.com/raelsei/${repo}`); } catch { console.warn(`${repo}: not published yet, left out`); continue; }
    git('clone', '--depth', '1', '--filter=blob:none', '--sparse', `https://github.com/raelsei/${repo}`, dir);
    git('-C', dir, 'sparse-checkout', 'set', 'src/content');
    out.push('', `## ${repo}: ${about}`, '', `Files are in \`https://raw.githubusercontent.com/raelsei/${repo}/main/src/content/\``, '');
    for (const folder of folders) for (const file of list(join(dir, 'src/content', folder))) {
      const text = readFileSync(join(dir, 'src/content', folder, file), 'utf8'), sees = field(text, 'sees'), words = field(text, 'words');
      if (!sees && folder === folders[0]) throw new Error(`${repo}/${file} has no sees: line`);
      out.push(`- ${sees || 'Guide page'}${words && ` (${words})`} → ${field(text, 'name') || field(text, 'title')} → ${folder}/${file}`);
    }
  }
  writeFileSync('index.md', out.join('\n') + '\n');
  console.log(`${out.filter(l => l.startsWith('- ')).length} entries`);
} finally { rmSync(home, { recursive: true }); }
