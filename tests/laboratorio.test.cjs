// Teste sem dependências: node tests/laboratorio.test.cjs
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const calls = [];
const ctx = new Proxy({}, {get: (_,k)=> (...args)=>calls.push([k,...args])});
const elements = {};
function element(id) {
  return elements[id] ??= {
    value: ({a:'1',b:'-2',c:'-3'})[id] || '',
    textContent:'', events:{}, width:720,height:480,
    getContext:()=>ctx,
    addEventListener(name,cb){this.events[name]=cb}
  }
}
let answer='a';
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../js/main.js'),'utf8'),{
  document:{getElementById:element},
  FormData: class { get(){return answer} }
});
const read=id=>element(id).textContent;
const set=(a,b,c)=>{['a','b','c'].forEach((id,i)=>element(id).value=String([a,b,c][i]));element('a').events.input()};
assert.equal(read('formula'),'f(x) = x² − 2x − 3');
assert.equal(read('roots'),'-1 e 3');
assert.equal(read('vertex'),'(1; -4)');
assert.ok(calls.some(c=>c[0]==='lineTo'));
const before=calls.length;
set(0,2,-4);assert.equal(read('formula'),'f(x) = 2x − 4');assert.equal(read('roots'),'2');
assert.ok(calls.length>before);
set(0,0,0);assert.equal(read('roots'),'Todos os reais');
set(0,0,2);assert.equal(read('roots'),'Nenhuma');
set(1,0,1);assert.equal(read('roots'),'Nenhuma');
set(-1,2,-1);assert.equal(read('roots'),'1');
element('reset').events.click();assert.equal(read('roots'),'-1 e 3');
for(const [value, expected] of [['a','Ainda não'],['b','Correto!']]){
 answer=value;element('exercise').events.submit({preventDefault(){},currentTarget:{}});
 assert.ok(read('feedback').startsWith(expected));
}
console.log('PASS: fórmula, desenho do gráfico, raízes, vértice, casos degenerados, reset e feedback.');
