import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const manifestPath = path.join(root, 'docs/ai/component-manifest.json');
const outPath = path.join(root, 'packages/dodo-ui/public/llms.txt');

const raw = fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, '');
const manifest = JSON.parse(raw);

const lines = [];
lines.push(`# ${manifest.package}`);
lines.push('');
lines.push(
  '> Svelte 5 component library. Token-driven. Bits UI wrapped internally (no Bits UI type leakage).',
);
lines.push('');
lines.push(`- Package: ${manifest.package}`);
lines.push(`- Framework: ${manifest.framework}`);
lines.push(`- Primary color: Radix Indigo`);
lines.push('- Tokens: --dodo-ui-*');
lines.push(`- Theme modes: ${manifest.theming.modes.join('|')}`);
lines.push(`- Densities: ${manifest.theming.densities.join('|')}`);
lines.push('- Source manifest: docs/ai/component-manifest.json');
lines.push('');
lines.push('## Setup');
lines.push('');
lines.push('```svelte');
lines.push('<script>');
lines.push("  import { DodoProvider } from '@flightlesslabs/dodo-ui';");
lines.push('  let { children } = $props();');
lines.push('</script>');
lines.push('');
lines.push('<DodoProvider global theme="light">');
lines.push('  {@render children()}');
lines.push('</DodoProvider>');
lines.push('```');
lines.push('');
lines.push('## Components');
lines.push('');

for (const c of manifest.components) {
  lines.push(`### ${c.name}`);
  lines.push(`Purpose: ${c.purpose}`);
  lines.push(`Import: \`${c.import}\``);
  if (c.props && Object.keys(c.props).length) {
    lines.push('Props:');
    for (const [k, v] of Object.entries(c.props)) lines.push(`- ${k}: ${v}`);
  }
  lines.push('');
}

lines.push('## Rules');
for (const r of manifest.rules) lines.push(`- ${r}`);
lines.push('');

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(`Generated ${path.relative(root, outPath)} from docs/ai/component-manifest.json`);
