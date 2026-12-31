// Painted backgrounds for the Jungle invitation, drawn to the size of each section. Colours follow the theme.
{
const V=k=>`var(--x${k},#${k})`, mix=(a,p,b)=>`color-mix(in srgb,${a} ${p}%,${b})`, f=n=>+n.toFixed(1);
// [dark, light, mid, near, bright] for the green pages and for the pages in the second colour
const TONE=[['0c2b1c','79ad7d','1f5c3d','164a30','2f7a4c'],['4c0c10','dc8a70','84302a','651b1c','a8282a']].map(a=>a.map(V));
const rnd=k=>i=>{const x=Math.sin(i*91.7+k*37.3)*4375.5;return x-Math.floor(x)};
const p=(d,c,e='')=>`<path d="${d}" style="fill:${c}" ${e}/>`, o=(x,y,r,c,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="fill:${c}" ${e}/>`;
const put=(x,y,r,s,g)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${r}) scale(${f(s*100)/100})">${g}</g>`;
const hill=(W,H,y,a,ph,c)=>{let d=`M0 ${f(H*y)}`;for(let i=1;i<=24;i++){const t=i/24;d+=`L${f(W*t)} ${f(H*y+Math.sin(t*Math.PI*2*Math.max(1,W/700)+ph)*a)}`}return p(d+`V${H+2}H0z`,c)};
// --- leaves, base at 0,0, about 200 tall ---
const monstera=(c,v)=>{const A=[[8,34],[42,66],[74,98],[106,130],[138,172]],r=t=>112-t*.16,q=(t,k)=>{const a=t*Math.PI/180;return[f(Math.sin(a)*r(t)*k),f(-100-Math.cos(a)*r(t)*k*1.02)]};let R='M0 -216',L='',veins='';
const side=s=>{let d=`M0 -216`;A.forEach(([a,b],i)=>{const n=v=>`${v[0]*s} ${v[1]}`;d+=`Q${n(q((a+(i?A[i-1][1]:0))/2-4,i?.5:1.06))} ${n(q(a,.98))}Q${n(q((a+b)/2,1.16))} ${n(q(b,.96))}`;veins+=`M0 ${-128+i*18}L${n(q((a+b)/2,.8))}`});return d+`Q${s*8} -30 0 -44z`};
const l=side(-1),rr=side(1);return p(l,c)+p(rr,c)+p(rr,'#000','opacity=".1"')+`<path d="M0 0V-196${veins}" fill="none" style="stroke:${v}" stroke-width="3.4" stroke-linecap="round"/>`};
const palm=(c,v)=>{let s='';for(let i=0;i<11;i++){const t=i/10,y=-26-t*170,l=88*Math.sin(.5+t*2.3)+14,a=66-t*46;for(const m of[-1,1])s+=`<path transform="translate(0 ${f(y)}) rotate(${f(a*m)})" d="M0 0C-9 ${f(-l*.4)} -7 ${f(-l*.8)} 0 ${f(-l)}C7 ${f(-l*.8)} 9 ${f(-l*.4)} 0 0z" style="fill:${c}"/>`}return s+`<path d="M0 0V-200" style="stroke:${v}" stroke-width="4" stroke-linecap="round"/>`};
const D={
// cream walls, a rainbow arch and pale leaves
pastel(W,H,T,k,r,u,alt){const P=alt?T[1]:'#a9cfa4',B=mix(T[4],alt?60:48,'#fff');let s=`<rect width="${W}" height="${H}" style="fill:${mix(P,24,'#fffaf0')}"/>`;
for(let i=0;i<W*H/9000;i++)s+=o(r(i)*W,r(i+300)*H*.8,(2+r(i+90)*3)*u,[P,B,'#fff',mix(V('a8282a'),45,'#fff')][i%4],'opacity=".7"');
const base=H*.84,R=Math.min(W*.45,H*.52);[[1,B],[.86,'#fffaf0'],[.81,mix(P,80,'#fff')],[.67,'#fffaf0'],[.62,mix(V('a8282a'),38,'#fff')],[.48,'#fffaf0']].forEach(([q,c])=>{const a=R*q;s+=p(`M${f(W/2-a)} ${f(base)}V${f(H*.24+R)}A${f(a)} ${f(a)} 0 0 1 ${f(W/2+a)} ${f(H*.24+R)}V${f(base)}z`,c)});
s+=hill(W,H,.77,7*u,k,mix(P,72,'#fff'))+hill(W,H,.89,6*u,k+2,P);
for(const[x,y,a,z,c,t]of[[-.03,.9,34,1,P,palm],[1.03,.9,-34,1,P,palm],[.05,1,12,.72,B,monstera],[.95,1,-12,.72,B,monstera],[-.03,.02,128,.8,P,palm],[1.03,.02,-128,.8,P,palm]])s+=put(W*x,H*y,a,z*u,t(c,mix(P,40,'#fff')));return s},
};
['#86b08c','#97bd9a','#a9cba9','#bdd9ba','#d3e7cd'].forEach((c,i)=>document.documentElement.style.setProperty('--l'+i,c));
document.documentElement.dataset.bg='pastel';document.documentElement.classList.add('lt');
window.scene=(pal,k=0,w=1000,h=700)=>`<svg class="bg" data-alt="${pal===window.RED?1:0}" data-k="${k}" data-w="${w}" data-h="${h}" aria-hidden="true"></svg>`;
const paint=()=>{document.querySelectorAll('svg.bg').forEach(e=>{const alt=+e.dataset.alt,k=+e.dataset.k,t=TONE[alt];
const b=e.getBoundingClientRect(),W=Math.round(e.clientWidth||b.width),H=Math.round(e.clientHeight||b.height);if(!W||!H)return;e.setAttribute('viewBox',`0 0 ${W} ${H}`);e.setAttribute('preserveAspectRatio','none');
e.innerHTML=D.pastel(W,H,t,k,rnd(k),Math.min(1.5,Math.max(.85,Math.min(W/420,H/480))),alt);})};
window.paintScenes=paint;
let lw=innerWidth,tm;addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;clearTimeout(tm);tm=setTimeout(paint,150)});
}
