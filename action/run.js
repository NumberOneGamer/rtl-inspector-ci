// Thin wrapper: runs the CLI, converts findings to annotations, writes a job summary.
const {spawnSync} = require('child_process');
const fs = require('fs'), path = require('path');
const CLI = path.join(__dirname, '..', 'cli.js');
const inp = (n, d) => (process.env['INPUT_' + n.toUpperCase()] || d || '').trim();
const paths = inp('paths', '.').split(/\s+/).filter(Boolean);
const mode = inp('mode', 'report'), severity = inp('severity', 'error'), baseline = inp('baseline', '');
const args = [CLI, 'check', ...paths, '--format', 'json', '--mode', mode, '--severity', severity];
if (baseline) args.push('--baseline', baseline);
const r = spawnSync(process.execPath, args, {encoding: 'utf8'});
if (r.stderr) process.stderr.write(r.stderr);
let rep;
try { rep = JSON.parse(r.stdout); }
catch (e) {
  process.stdout.write(r.stdout || '');
  process.stderr.write('rtl-inspector: could not parse report\n');
  process.exit(r.status || 3);
}
const esc = s => String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
let blocking = 0;
const RANK = {note: 1, warning: 2, error: 3};
for (const f of rep.files) {
  for (const x of f.findings) {
    const lvl = x.suppressed ? 'notice' : (RANK[x.severity] >= RANK[severity] && mode === 'enforce' ? 'error' : 'warning');
    if (lvl === 'error') blocking++;
    process.stdout.write('::' + lvl + ' file=' + esc(f.path) + ',line=' + x.line + ',col=' + x.column +
      ',endLine=' + x.end_line + ',endColumn=' + x.end_column + ',title=' + esc(x.rule + ' ' + x.severity) +
      '::' + esc(x.why) + '\n');
  }
}
const s = rep.summary, cfg = rep.config;
const out = process.env.GITHUB_OUTPUT;
if (out) fs.appendFileSync(out, `total=${s.total}\nsuppressed=${cfg.suppressed_count}\nblocking=${blocking}\n`);
const sum = process.env.GITHUB_STEP_SUMMARY;
if (sum) {
  const lines = ['### RTL Inspector CI', '', `mode \`${cfg.mode}\`, threshold \`${cfg.threshold}\``, '',
    `findings ${s.total}, suppressed ${cfg.suppressed_count}, blocking ${blocking}`, ''];
  if (s.total) { lines.push('| file | line | rule | severity | why |', '|---|---|---|---|---|');
    for (const f of rep.files) for (const x of f.findings) if (!x.suppressed)
      lines.push(`| ${f.path} | ${x.line}:${x.column} | ${x.rule} | ${x.severity} | ${String(x.why).replace(/\|/g, '\\|')} |`); }
  fs.appendFileSync(sum, lines.join('\n') + '\n');
}
process.exit(r.status || 0);
