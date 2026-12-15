'use strict';
const canvas = document.getElementById('graph');
const ctx = canvas.getContext('2d');
const ids = ['a','b','c'];
const inputs = ids.map(id => document.getElementById(id));
const number = n => Number(n.toFixed(3)).toLocaleString('pt-BR');
function formulaText(a,b,c) {
  const terms = [];
  for (const [n, variable] of [[a,'x²'],[b,'x'],[c,'']]) {
    if (!n) continue;
    const magnitude = variable && Math.abs(n) === 1 ? '' : Math.abs(n);
    terms.push((terms.length ? (n < 0 ? ' − ' : ' + ') : (n < 0 ? '−' : '')) + magnitude + variable);
  }
  return 'f(x) = ' + (terms.join('') || '0');
}
function describe(a,b,c) {
  let type, roots, vertex = 'Não se aplica';
  if (a === 0) {
    type = b === 0 ? 'Constante' : 'Afim';
    roots = b === 0 ? (c === 0 ? 'Todos os reais' : 'Nenhuma') : number(-c/b);
  } else {
    type = a > 0 ? 'Quadrática ↑' : 'Quadrática ↓';
    const delta = b*b - 4*a*c;
    roots = delta < 0 ? 'Nenhuma' : delta === 0 ? number(-b/(2*a)) :
      [(-b-Math.sqrt(delta))/(2*a),(-b+Math.sqrt(delta))/(2*a)].sort((x,y)=>x-y).map(number).join(' e ');
    vertex = '(' + number(-b/(2*a)) + '; ' + number(-delta/(4*a)) + ')';
  }
  document.getElementById('type').textContent = type;
  document.getElementById('roots').textContent = roots;
  document.getElementById('vertex').textContent = vertex;
}
function plot() {
  const [a,b,c] = inputs.map(el => Number(el.value));
  ids.forEach((id,i) => { document.getElementById(`${id}-value`).textContent = inputs[i].value; });
  document.getElementById('formula').textContent = formulaText(a,b,c);
  describe(a,b,c);
  const w=canvas.width,h=canvas.height,xMin=-6,xMax=6,yMin=-12,yMax=24;
  const xp=x=>(x-xMin)/(xMax-xMin)*w;
  const yp=y=>h-(y-yMin)/(yMax-yMin)*h;
  ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
  ctx.lineWidth=1;ctx.strokeStyle='#e1e9ed';ctx.fillStyle='#657987';ctx.font='16px system-ui';
  for(let x=-6;x<=6;x+=2){const xx=xp(x);ctx.beginPath();ctx.moveTo(xx,0);ctx.lineTo(xx,h);ctx.stroke();ctx.fillText(String(x), x === 6 ? xx-18 : xx+5,yp(0)+18);}
  for(let y=-10;y<=20;y+=5){const yy=yp(y);ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(w,yy);ctx.stroke();ctx.fillText(String(y),xp(0)+8,yy-6);}
  ctx.strokeStyle='#536a7b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(xp(0),0);ctx.lineTo(xp(0),h);ctx.moveTo(0,yp(0));ctx.lineTo(w,yp(0));ctx.stroke();
  ctx.save();ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();ctx.strokeStyle='#007e88';ctx.lineWidth=4;ctx.beginPath();
  for(let i=0;i<=600;i++){const x=xMin+i/50,y=a*x*x+b*x+c;i===0?ctx.moveTo(xp(x),yp(y)):ctx.lineTo(xp(x),yp(y));}
  ctx.stroke();ctx.restore();
}
inputs.forEach(el=>el.addEventListener('input',plot));
document.getElementById('reset').addEventListener('click',()=>{[1,-2,-3].forEach((v,i)=>inputs[i].value=v);plot();});
plot();

document.getElementById('exercise').addEventListener('submit', event => {
  event.preventDefault();
  const answer = new FormData(event.currentTarget).get('answer');
  document.getElementById('feedback').textContent = answer === 'b'
    ? 'Correto! As raízes são −1 e 3.'
    : 'Ainda não. Confira as interseções com o eixo x ou tente fatorar a expressão.';
});
