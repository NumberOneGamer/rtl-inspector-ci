#!/usr/bin/env node
// rtl-inspector CLI (v1 contract). Scratch build: no packaging yet.
const fs=require('fs'), path=require('path'), crypto=require('crypto');
const {checkBuffer, loadEngine, engineHash}=require('./core.js');
const VERSION='1.0.0-spec', CONTRACT='1.0.0';
const RULES=[['RTL001','note'],['RTL002','warning'],['RTL003','warning'],['RTL004','warning'],['RTL005','warning'],['RTL006','diagnostic'],['SEC001','error']];
const RANK={note:1,warning:2,error:3};
const TEXT_EXT=new Set(['.txt','.md','.markdown','.text']);

function usage(msg){ if(msg) process.stderr.write(msg+'\n'); process.exit(2); }

function parseArgs(argv){
  const o={_:[], format:'text', severity:'error', mode:'report', dir:'auto', baseline:null};
  for(let i=0;i<argv.length;i++){
    const a=argv[i];
    const need=(name)=>{ const v=argv[++i]; if(v===undefined) usage('missing value for '+name); return v; };
    if(a==='--format') o.format=need('--format');
    else if(a==='--severity') o.severity=need('--severity');
    else if(a==='--mode') o.mode=need('--mode');
    else if(a==='--dir') o.dir=need('--dir');
    else if(a==='--baseline') o.baseline=need('--baseline');
    else if(a.startsWith('--')) usage('unknown flag '+a);
    else o._.push(a);
  }
  if(!['json','text'].includes(o.format)) usage('bad --format');
  if(!['note','warning','error'].includes(o.severity)) usage('bad --severity');
  if(!['report','enforce'].includes(o.mode)) usage('bad --mode');
  if(!['auto','rtl','ltr'].includes(o.dir)) usage('bad --dir');
  return o;
}

function collect(p, acc){
  const st=fs.statSync(p);
  if(st.isDirectory()){ for(const e of fs.readdirSync(p).sort()) collect(path.join(p,e), acc); }
  else if(TEXT_EXT.has(path.extname(p).toLowerCase())) acc.push(p);
  return acc;
}

function loadBaseline(file){
  if(!file) return [];
  const b=JSON.parse(fs.readFileSync(file,'utf8'));
  if(!b || !Array.isArray(b.entries)) throw new Error('baseline: entries[] missing');
  return b.entries;
}

function suppressedBy(f, file, entries){
  return entries.some(e => e.rule===f.rule && e.byte_offset===f.byte_offset.start &&
    (e.file===file || path.basename(e.file)===path.basename(file)));
}

function main(){
  const argv=process.argv.slice(2);
  if(argv[0]==='--version'||argv[0]==='version'){
    const j=argv.includes('--json');
    if(j) process.stdout.write(JSON.stringify({tool:'rtl-inspector',version:VERSION,contract_version:CONTRACT,rules:RULES.map(([r,s])=>({rule:r,severity:s}))},null,2)+'\n');
    else process.stdout.write(['rtl-inspector '+VERSION,'contract '+CONTRACT,'rules:'].concat(RULES.map(([r,s])=>'  '+r+'  '+s)).join('\n')+'\n');
    return 0;
  }
  if(argv[0]!=='check') usage('usage: rtl-inspector check <paths...> [--format json|text] [--severity note|warning|error] [--mode report|enforce] [--dir auto|rtl|ltr] [--baseline file]');
  const o=parseArgs(argv.slice(1));
  if(!o._.length) usage('no paths given');
  let entries=[]; try{ entries=loadBaseline(o.baseline); }catch(e){ process.stderr.write('baseline error: '+e.message+'\n'); return 3; }
  const files=[];
  for(const p of o._){ if(!fs.existsSync(p)){ process.stderr.write('no such path: '+p+'\n'); return 3; } collect(p, files); }
  const engine=loadEngine();
  const out=[]; let suppressed=0, blocking=0;
  const bySev={}, byRule={};
  for(const f of files){
    let raw; try{ raw=fs.readFileSync(f); }catch(e){ process.stderr.write('cannot read '+f+': '+e.message+'\n'); return 3; }
    let r; try{ r=checkBuffer(raw,{dir:o.dir, engine}); }catch(e){ process.stderr.write('internal error on '+f+': '+e.message+'\n'); return 3; }
    r.findings.forEach(x=>{ if(suppressedBy(x,f,entries)){ x.suppressed=true; suppressed++; } });
    const live=r.findings.filter(x=>!x.suppressed);
    live.forEach(x=>{ bySev[x.severity]=(bySev[x.severity]||0)+1; byRule[x.rule]=(byRule[x.rule]||0)+1;
      if(RANK[x.severity]>=RANK[o.severity]) blocking++; });
    out.push({path:f, findings:r.findings, diagnostics:r.diagnostics,
      summary:{total:live.length, by_severity:countBy(live,'severity'), by_rule:countBy(live,'rule')}});
  }
  const tablesHash=engineHash();
  const report={tool:'rtl-inspector', version:VERSION, contract_version:CONTRACT, generated_at:new Date().toISOString(),
    engine:{name:'bidi-js', version:'1.1.0', tables_hash:tablesHash},
    config:{mode:o.mode, threshold:o.severity, dir:o.dir, baseline:o.baseline, suppressed_count:suppressed},
    files:out, summary:{total:out.reduce((n,f)=>n+f.summary.total,0), by_severity:bySev, by_rule:byRule}};
  if(o.format==='json') process.stdout.write(JSON.stringify(report,null,2)+'\n');
  else {
    const lines=[];
    for(const f of out){ for(const x of f.findings){
      lines.push(f.path+':'+x.line+':'+x.column+'  '+x.severity+'  '+x.rule+(x.suppressed?'  (suppressed)':'')+'  '+x.why); } }
    lines.push('total '+report.summary.total+'  suppressed '+suppressed+'  mode '+o.mode+'  threshold '+o.severity);
    process.stdout.write(lines.join('\n')+'\n');
  }
  if(o.mode==='enforce' && blocking>0) return 1;
  return 0;
}
function countBy(arr,k){ const m={}; arr.forEach(x=>{m[x[k]]=(m[x[k]]||0)+1;}); return m; }
process.exit(main());
