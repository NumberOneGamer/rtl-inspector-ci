// Golden-set check: regenerate every expected report and diff against the committed fixture.
const {execFileSync}=require('child_process');
const fs=require('fs'), path=require('path');
const outd=path.join(__dirname,'corpus','expected-v1');
const before={};
for(const f of fs.readdirSync(outd)) before[f]=fs.readFileSync(path.join(outd,f),'utf8');
execFileSync('node',[__dirname+'/gen-expected.js'],{stdio:'ignore'});
let fail=0;
for(const f of fs.readdirSync(outd)){
  const now=fs.readFileSync(path.join(outd,f),'utf8');
  if(before[f]!==now){ console.log('DRIFT '+f); fail++; }
}
const missing=Object.keys(before).filter(f=>!fs.existsSync(path.join(outd,f)));
missing.forEach(f=>{console.log('MISSING '+f); fail++;});
console.log(fail? ('FAIL '+fail+' fixture(s) drifted') : ('PASS '+Object.keys(before).length+' fixtures stable'));
process.exit(fail?1:0);
