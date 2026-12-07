// Scratch core: shipped engine + SEC001 + code-fence masking. No CLI, no packaging.
const fs = require('fs');

let _engine = null;
function loadEngine(){
  if (_engine) return _engine;
  function mkEl(){const t={style:{},classList:{add(){},remove(){},toggle(){}},dataset:{},value:'',textContent:'',innerHTML:'',addEventListener(){},removeEventListener(){},appendChild(){},setAttribute(){},getAttribute(){return null},closest(){return null},querySelector(){return mkEl()},querySelectorAll(){return []},focus(){},select(){},getBoundingClientRect(){return{top:0,left:0,width:0,height:0}},scrollIntoView(){},insertBefore(){},remove(){},get firstChild(){return mkEl()},children:[],childNodes:[],offsetWidth:0,offsetHeight:0,clientWidth:0,clientHeight:0};return new Proxy(t,{get:(o,p)=>(p in o?o[p]:mkEl()),set:(o,p,v)=>{o[p]=v;return true}});}
  const doc=new Proxy({readyState:'complete',createElement:()=>mkEl(),getElementById:()=>mkEl(),querySelector:()=>mkEl(),querySelectorAll:()=>[],addEventListener(){},body:mkEl(),execCommand(){return true},createRange(){return{selectNodeContents(){},setEnd(){}}}},{get:(o,p)=>(p in o?o[p]:mkEl()),set:(o,p,v)=>{o[p]=v;return true}});
  globalThis.document=doc; globalThis.window=globalThis;
  globalThis.navigator={clipboard:{writeText:async()=>{}}};
  globalThis.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
  new Function('document','window','navigator','localStorage', fs.readFileSync(__dirname+'/engine-shipped.js','utf8'))(doc,globalThis,globalThis.navigator,globalThis.localStorage);
  _engine = globalThis.__engine;
  return _engine;
}

const RULE={'أرقام داخل سياق عربي (RTL)':'RTL001','ترقيم على حدّ الاتجاه':'RTL002','PDI بلا عزل مطابق':'RTL003','عزل غير مغلق (PDI ناقص)':'RTL004','أقواس باتجاه مختلط':'RTL005','اتجاه الفقرة مأخوذ من أول محرف':'RTL006'};
const SEV={'warn':'warning','note':'note','risky':'warning'};
const ORDERING = new Set(['RTL001','RTL002','RTL003','RTL004','RTL005','RTL006']);
// SEC001 covers embedding/override characters only. Isolates (U+2066-U+2069) are the
// recommended fix, not a finding; unmatched isolates belong to RTL003/RTL004.
const BIDI_CTRL = new Set([0x202A,0x202B,0x202C,0x202D,0x202E]);

// mask[i] === true when code point i sits inside a markdown fence or inline code span
function codeMask(text){
  const cp = Array.from(text);
  const mask = new Array(cp.length).fill(false);
  let inFence = false, fenceTok = null;
  let i = 0;
  // line by line
  const lines = [];
  let start = 0;
  for (let k=0;k<cp.length;k++){ if(cp[k]==='\n'){ lines.push([start,k]); start=k+1; } }
  lines.push([start,cp.length]);
  for (const [a,b] of lines){
    const raw = cp.slice(a,b).join('');
    const m = raw.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
    if (!inFence && m){ inFence = true; fenceTok = m[1][0]; for(let k=a;k<b;k++) mask[k]=true; continue; }
    if (inFence){
      if (m && m[1][0]===fenceTok){ inFence=false; fenceTok=null; }
      for(let k=a;k<b;k++) mask[k]=true;
      continue;
    }
    // inline code spans on this line
    let j=a, open=-1;
    while (j<b){
      if (cp[j]==='`'){
        let run=0, t=j; while(t<b && cp[t]==='`'){run++;t++;}
        if (open<0){ open=j; j=t; continue; }
        else { for(let k=open;k<t;k++) mask[k]=true; open=-1; j=t; continue; }
      }
      j++;
    }
  }
  return mask;
}

function sec001(text){
  const cp = Array.from(text);
  const out=[];
  cp.forEach((ch,k)=>{
    const c = ch.codePointAt(0);
    if (BIDI_CTRL.has(c)) out.push({start:k,end:k,cp:c});
  });
  return out;
}

// ---- per-file check in contract shape -------------------------------------
function checkBuffer(raw, opts){
  const o = opts || {};
  const orig = raw.toString('utf8');
  const hasBOM = orig.charCodeAt(0) === 0xFEFF;
  const body = hasBOM ? orig.slice(1) : orig;
  const norm = [], map = [];
  for (let i=0;i<body.length;i++){
    const c = body.codePointAt(i), ch = String.fromCodePoint(c);
    if (ch === '\r' && body[i+1] === '\n') continue;
    norm.push(ch); map.push(i); if (c > 0xFFFF) i++;
  }
  const nt = norm.join('');
  const E = o.engine || loadEngine();
  const a = E.analyze(nt, o.dir === 'ltr' || o.dir === 'rtl' ? o.dir : 'auto');
  const mask = codeMask(nt);
  const pos = (k) => { let ln=1,col=1; for(let i=0;i<k;i++){ if(norm[i]==='\n'){ln++;col=1;} else col++; } return {line:ln,column:col}; };
  const byteOf = (k) => Buffer.byteLength(body.slice(0, map[k]), 'utf8') + (hasBOM ? 3 : 0);
  const mk = (rule,sev,st,en,why,sugg) => {
    const p1=pos(st), p2=pos(en);
    return {rule, severity:sev, line:p1.line, column:p1.column, end_line:p2.line, end_column:p2.column,
      byte_offset:{start:byteOf(st), end:byteOf(en)+Buffer.byteLength(norm[en],'utf8')},
      code_point:{start:map[st]+(hasBOM?1:0), end:map[en]+(hasBOM?1:0)},
      why, suggestion:sugg, paragraph_direction:null, suppressed:false};
  };
  const findings = [], diagnostics = [];
  for (const fl of E.detectFlags(a)){
    const rule = RULE[fl.title] || 'RTL000';
    if (rule === 'RTL006'){
      const p = pos(fl.start);
      diagnostics.push({kind:'paragraph_direction', rule:'RTL006', line:p.line, column:p.column,
        level:a.paragraphs[a.paraOf[fl.start]].level,
        note:'Paragraph direction is resolved from its first strong character.'});
      continue;
    }
    if (ORDERING.has(rule) && mask[fl.start]) continue;
    findings.push(mk(rule, SEV[fl.severity]||'note', fl.start, fl.end, fl.why||'', (fl.fix&&fl.fix.label)||null));
  }
  for (const s2 of sec001(nt)){
    findings.push(mk('SEC001','error',s2.start,s2.end,
      'Invisible bidi control U+'+s2.cp.toString(16).toUpperCase().padStart(4,'0')+': can hide or reorder source text (Trojan Source, CVE-2021-42574).',
      'Remove the control.'));
  }
  findings.sort((x,y)=>x.code_point.start-y.code_point.start);
  return {findings, diagnostics};
}


module.exports = { loadEngine, RULE, SEV, ORDERING, codeMask, sec001, checkBuffer, engineHash };

// Hash of the engine bundle with any leading /*! ... */ licence header stripped, so a header
// edit does not churn every expected report. Identifies the tables that produced a report.
function engineHash(){
  const crypto = require('crypto');
  let src = fs.readFileSync(__dirname + '/engine-shipped.js', 'utf8');
  const m = src.match(/^\s*\/\*![\s\S]*?\*\/\s*/);
  if (m) src = src.slice(m[0].length);
  return crypto.createHash('sha256').update(src).digest('hex').slice(0, 16);
}
