#!/usr/bin/env node
// Stamps template/ into a new sibling repo and seeds its Claude memory:
//   node bin/new-game.mjs <slug> "<Display Name>" [--brief briefs/<slug>.md] [--dry-run] [--no-verify]
// The game is a copy. Nothing in it points back here.
import { execFileSync } from 'node:child_process';
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const FACTORY = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE = join(FACTORY, 'template');
const MEMORIES = join(FACTORY, 'memories');

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const positional = args.filter(
  (a, i) => !a.startsWith('--') && args[i - 1] !== '--brief' && args[i - 1] !== '--dir',
);
const [slug, name] = positional;
const dryRun = flag('--dry-run');
const verify = !flag('--no-verify');
const brief = option('--brief');

function fail(message) {
  console.error(`new-game: ${message}`);
  process.exit(1);
}

if (!slug || !name) {
  fail('usage: node bin/new-game.mjs <slug> "<Display Name>" [--brief <file>] [--dry-run] [--no-verify]');
}
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug)) {
  fail(`slug "${slug}" must be lowercase letters, digits and single hyphens, starting with a letter`);
}
if (name.length > 30) fail(`display name "${name}" is over the stores' 30-character limit`);
if (!existsSync(join(TEMPLATE, 'package.json'))) fail('template/ has no package.json');
if (brief && !existsSync(resolve(FACTORY, brief))) fail(`brief ${brief} not found`);

// Games are siblings of the factory (~/git/<slug>); --dir overrides for tests.
const dest = resolve(option('--dir') ?? join(FACTORY, '..', slug));
// Claude Code names a project's directory after its path, with separators as hyphens.
const memoryDir = join(homedir(), '.claude', 'projects', dest.replace(/[/.]/g, '-'), 'memory');
if (existsSync(dest)) fail(`${dest} already exists`);

const compact = slug.replaceAll('-', '');
const pascal = slug
  .split('-')
  .map((p) => p[0].toUpperCase() + p.slice(1))
  .join('');
// The publisher's private values stay out of this repo: they are read from a gitignored file.
const PUBLISHER = join(FACTORY, 'publisher.local.json');
if (!existsSync(PUBLISHER)) {
  fail('publisher.local.json is missing: copy publisher.example.json and fill it in');
}
const publisher = JSON.parse(readFileSync(PUBLISHER, 'utf8'));
for (const key of ['appleTeamId', 'contactEmail']) {
  if (typeof publisher[key] !== 'string' || publisher[key] === '') {
    fail(`publisher.local.json needs "${key}"`);
  }
}

/** Longest and most specific first, so one token's replacement can't feed another. */
const TOKENS = [
  ['TEAMID0000', publisher.appleTeamId],
  ['contact@example.com', publisher.contactEmail],
  ['com.comedy302.gametemplate', `com.comedy302.${compact}`],
  ['GAME TEMPLATE', name.toUpperCase()],
  ['Game Template', name],
  ['GameTemplate', pascal],
  ['game-template', slug],
  ['game_template', slug.replaceAll('-', '_')],
  ['gametemplate', compact],
];
const LEFTOVER = /game[-_ ]?template|TEAMID0000|contact@example\.com/i;
const stamp = (text) => TOKENS.reduce((t, [from, to]) => t.replaceAll(from, to), text);

const SKIP = new Set(['node_modules', 'dist', 'test-results', 'playwright-report', '.git', 'TOKENS.md']);
const SKIP_PATHS = new Set(['store/ads', 'store/screenshots', 'ios', 'android']);
/** The lockfile names the package twice and is otherwise left alone; binaries are never rewritten. */
const isText = (buf) => !buf.subarray(0, 8000).includes(0);

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

console.log(`${name} (${slug})`);
console.log(`  repo    ${dest}`);
console.log(`  bundle  com.comedy302.${compact}`);
console.log(`  memory  ${memoryDir}`);
if (dryRun) {
  console.log('dry run: nothing written');
  process.exit(0);
}

cpSync(TEMPLATE, dest, {
  recursive: true,
  filter: (src) => {
    const rel = relative(TEMPLATE, src);
    return !rel.split('/').some((part) => SKIP.has(part)) && !SKIP_PATHS.has(rel);
  },
});

// File and directory names first (deepest first, so parents are still where walk found them).
for (const path of walk(dest).sort((a, b) => b.length - a.length)) {
  const renamed = join(dirname(path), stamp(path.slice(dirname(path).length + 1)));
  if (renamed !== path) renameSync(path, renamed);
}
let touched = 0;
const leftovers = [];
for (const path of walk(dest)) {
  const buf = readFileSync(path);
  if (!isText(buf)) continue;
  const text = buf.toString('utf8');
  const next = stamp(text);
  if (next !== text) {
    writeFileSync(path, next);
    touched++;
  }
  if (LEFTOVER.test(next)) leftovers.push(relative(dest, path));
}
if (leftovers.length > 0) {
  fail(`identity tokens survived stamping in:\n  ${leftovers.join('\n  ')}\nFix the template (see template/TOKENS.md), delete ${dest}, and run again.`);
}
console.log(`  stamped ${touched} files`);

if (brief) {
  mkdirSync(join(dest, 'docs'), { recursive: true });
  cpSync(resolve(FACTORY, brief), join(dest, 'docs', 'brief.md'));
}

// Memories are copied, so the game's sessions start with them and can edit them freely.
if (existsSync(memoryDir) && readdirSync(memoryDir).length > 0) {
  console.log('  memory directory already has files: left alone');
} else {
  mkdirSync(memoryDir, { recursive: true });
  for (const file of readdirSync(MEMORIES)) {
    if (!file.endsWith('.md')) continue;
    writeFileSync(join(memoryDir, file), stamp(readFileSync(join(MEMORIES, file), 'utf8')));
  }
  console.log(`  seeded ${readdirSync(memoryDir).length} memory files`);
}

// The team id stays out of tracked files: game repos are public. tools/release/ios.sh reads it here.
writeFileSync(join(dest, '.env.local'), `APPLE_TEAM_ID=${publisher.appleTeamId}\n`);

const run = (cmd, cmdArgs) => execFileSync(cmd, cmdArgs, { cwd: dest, stdio: 'inherit' });
run('git', ['init', '-q', '-b', 'main']);
run('npm', ['ci', '--no-audit', '--no-fund']);
// Stamped values differ in length from the stand-ins, which can change how Prettier wraps a line.
run('npm', ['run', 'format', '--silent']);
if (verify) {
  for (const script of ['build', 'test', 'lint']) run('npm', ['run', script]);
}
run('git', ['add', '-A']);
run('git', ['commit', '-q', '-m', `Scaffold ${name} from game-factory`]);

const today = new Date().toISOString().slice(0, 10);
appendFileSync(
  join(FACTORY, 'games.md'),
  `| ${name} | \`../${slug}\` | not yet | not yet | 2 (stamped ${today}) |\n`,
);
console.log(`done: ${dest}`);
