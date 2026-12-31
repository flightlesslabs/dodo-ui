import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const manifestPath = path.join(root, 'docs/ai/component-manifest.json');
const outPath = path.join(root, 'packages/dodo-ui/public/llms.txt');
const outFullPath = path.join(root, 'packages/dodo-ui/public/llms-full.txt');
const check = process.argv.includes('--check');

const raw = fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, '');
const manifest = JSON.parse(raw);

const lines = [];
const push = (s = '') => lines.push(s);

push(`# ${manifest.package}`);
push('');
push('> Svelte 5 component library. Token-driven. Bits UI wrapped internally (no Bits UI type leakage).');
push('');
push(`- Package: ${manifest.package}`);
push(`- Framework: ${manifest.framework}`);
push(`- Primary color: Radix Indigo`);
push('- Tokens: --dodo-ui-*');
push(`- Theme modes: ${manifest.theming.modes.join('|')}`);
push(`- Densities: ${manifest.theming.densities.join('|')}`);
push('- Source manifest: docs/ai/component-manifest.json');
push('');
push('## Setup');
push('');
push('```svelte');
push("<script lang=\"ts\">");
push("  import { DodoProvider } from '@flightlesslabs/dodo-ui';");
push('  let { children } = $props();');
push('</script>');
push('');
push('<DodoProvider global theme="auto" density="normal">');
push('  {@render children()}');
push('</DodoProvider>');
push('```');
push('');
push('## Components');
push('');

for (const c of manifest.components) {
  const meta = [c.category, c.status].filter(Boolean).join(' / ');
  push(`### ${c.name}${meta ? ` (${meta})` : ''}`);
  push(`Purpose: ${c.purpose}`);
  if (c.import) push(`Import: \`${c.import}\``);
  if (c.whenToUse?.length) {
    push('When to use:');
    for (const x of c.whenToUse) push(`- ${x}`);
  }
  if (c.props && Object.keys(c.props).length) {
    push('Props:');
    for (const [k, v] of Object.entries(c.props)) push(`- ${k}: ${v}`);
  }
  const notes = Array.isArray(c.notes) ? c.notes : c.notes ? [c.notes] : [];
  if (notes.length) {
    push('Notes:');
    for (const n of notes) push(`- ${n}`);
  }
  if (c.a11y?.length) {
    push('Accessibility:');
    for (const n of c.a11y) push(`- ${n}`);
  }
  if (c.examples?.length) {
    push('Examples:');
    for (const ex of c.examples) {
      push(`- ${ex.name}:`);
      push('```svelte');
      push(ex.code);
      push('```');
    }
  }
  if (c.related?.length) push(`Related: ${c.related.join(', ')}`);
  push('');
}

push('## Rules');
for (const r of manifest.rules) push(`- ${r}`);
push('');

const content = lines.join('\n');
const full = content + '\n## Machine Manifest (JSON)\n\n```json\n' + JSON.stringify(manifest, null, 2) + '\n```\n';

function writeOrCheck(file, next) {
  const rel = path.relative(root, file);
  const prev = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (check) {
    if (prev !== next) {
      console.error(`Out of date: ${rel} (run pnpm gen:ai-docs)`);
      return false;
    }
    console.log(`OK: ${rel}`);
    return true;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, next, 'utf8');
  console.log(`Generated ${rel} from docs/ai/component-manifest.json`);
  return true;
}

const ok1 = writeOrCheck(outPath, content);
const ok2 = writeOrCheck(outFullPath, full);
if (!ok1 || !ok2) process.exit(1);
