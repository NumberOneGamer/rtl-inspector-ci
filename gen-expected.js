// Generates contract-shaped expected reports for the 13 fixtures.
const fs=require('fs'), path=require('path'), crypto=require('crypto');
const {loadEngine,RULE,SEV,ORDERING,codeMask,sec001,engineHash}=require('./core.js');
const E=loadEngine();
const dir=path.join(__dirname,'corpus','inputs'), outd=path.join(__dirname,'corpus','expected-v1');
fs.mkdirSync(outd,{recursive:true});
const tablesHash=engineHash();
const rows=[];
for (const f of fs.readdirSync(dir).sort()){
  const raw=fs.readFileSync(path.join(dir,f));
  const orig=raw.toString('utf8');
  const hasBOM=orig.charCodeAt(0)===0xFEFF;
  const body=hasBOM?orig.slice(1):orig;
  const norm=[], map=[];
  for(let i=0;i<body.length;i++){const c=body.codePointAt(i);const ch=String.fromCodePoint(c);
    if(ch==='\r'&&body[i+1]==='\n') continue;
    norm.push(ch); map.push(i); if(c>0xFFFF) i++;}
  const nt=norm.join('');
  const a=E.analyze(nt,'auto');
  const mask=codeMask(nt);
  const pos=(k)=>{let ln=1,col=1;for(let i=0;i<k;i++){if(norm[i]==='\n'){ln++;col=1;}else col++;}return{line:ln,column:col};};
  const byteOf=(k)=>Buffer.byteLength(body.slice(0,map[k]),'utf8')+(hasBOM?3:0);
  const mk=(rule,sev,st,en,why,sugg)=>{const p1=pos(st),p2=pos(en);
    return {rule, severity:sev, line:p1.line, column:p1.column, end_line:p2.line, end_column:p2.column,
      byte_offset:{start:byteOf(st), end:byteOf(en)+Buffer.byteLength(norm[en],'utf8')},
      code_point:{start:map[st]+(hasBOM?1:0), end:map[en]+(hasBOM?1:0)},
      why, paragraph_direction:null, suppressed:false};};
  const findings=[], diagnostics=[];
  for (const fl of E.detectFlags(a)){
    const rule=RULE[fl.title]||'RTL000';
    if (rule==='RTL006'){ const p=pos(fl.start);
      diagnostics.push({kind:'paragraph_direction', rule:'RTL006', line:p.line, column:p.column, level:a.paragraphs[a.paraOf[fl.start]].level,
        note:'Paragraph direction is resolved from its first strong character.'}); continue; }
    if (ORDERING.has(rule) && mask[fl.start]) continue;   // fence/inline-code exclusion, ordering rules only
    findings.push(mk(rule, SEV[fl.severity]||'note', fl.start, fl.end, fl.why||'', (fl.fix&&fl.fix.label)||null));
  }
  for (const s of sec001(nt)){
    findings.push(mk('SEC001','error',s.start,s.end,
      'Invisible bidi control U+'+s.cp.toString(16).toUpperCase().padStart(4,'0')+': can hide or reorder source text (Trojan Source, CVE-2021-42574).',
      'Remove the control.'));
  }
  findings.sort((x,y)=>x.code_point.start-y.code_point.start);
  const bySev={}, byRule={};
  findings.forEach(x=>{bySev[x.severity]=(bySev[x.severity]||0)+1; byRule[x.rule]=(byRule[x.rule]||0)+1;});
  const report={
    tool:'rtl-inspector', version:'1.0.0-spec', contract_version:'1.0.0', generated_at:null,
    engine:{name:'bidi-js', version:'1.1.0', tables_hash:tablesHash},
    config:{mode:'report', threshold:'error', ruleset:['RTL001','RTL002','RTL003','RTL004','RTL005','RTL006','SEC001'], baseline:null, suppressed_count:0},
    files:[{path:f, findings, diagnostics, summary:{total:findings.length, by_severity:bySev, by_rule:byRule}}],
    summary:{total:findings.length, by_severity:bySev, by_rule:byRule}
  };
  fs.writeFileSync(path.join(outd,f.replace(/\.[^.]+$/,'')+'.json'), JSON.stringify(report,null,2)+'\n');
  const d=findings.map(x=>x.rule+' '+x.severity+' '+x.line+':'+x.column+'-'+x.end_line+':'+x.end_column);
  rows.push(f.padEnd(30)+' findings='+String(findings.length).padEnd(2)+' diag='+String(diagnostics.length).padEnd(2)+' '+(d.join(', ')||'none'));
}
console.log(rows.join('\n'));
console.log('\ntables_hash:',tablesHash);
