import{readdirSync,readFileSync,mkdirSync,writeFileSync}from'node:fs';import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',M='#NUM!',C='#CIRC!';
const t=c=>{throw{e:c}},isE=v=>v!==null&&typeof v==='object'&&typeof v.e==='string',fin=x=>Number.isFinite(x)?x:t(M);
const NUMT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,SM=61,SX=2958465;
const EPOCH=25569,cell=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function konst(c){if(c[0]=="'")return c.slice(1);if(c==='TRUE')return!0;if(c==='FALSE')return!1;if(/^-?\d+(\.\d+)?$/.test(c))return+c;return c}
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){const o=[];let a=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;TOK.lastIndex=a;const m=TOK.exec(s);if(!m)throw 0;a=TOK.lastIndex;if(m[1]!=null)o.push({t:'n',v:+m[1]});else if(m[2]!=null)o.push({t:'s',v:m[2].slice(1,-1).replaceAll('""','"')});else if(m[3]!=null)o.push({t:'r',v:m[3].replaceAll('$','')});else if(m[4]!=null)o.push({t:'w',v:m[4].toUpperCase()});else o.push({t:'o',v:m[5]})}return o}
function toN(v){if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return+v;const m=NUMT.exec(v);if(!m)t(V);return m[2]?+m[1]/100:+m[1]}
function nt(n){return n===0?'0':String(+n.toPrecision(15))}
function toT(v){if(typeof v==='string')return v;if(v===null)return'';if(isE(v))throw v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return nt(v)}
function toB(v){if(typeof v==='boolean')return v;if(v===null)return!1;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?!0:u==='FALSE'?!1:t(V)}
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function ord(a,b){if(a===null||b===null){if(a===null)a=[0,'',!1][rk(b)];else b=[0,'',!1][rk(a)]}const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const la=a.toLowerCase(),lb=b.toLowerCase();return la<lb?-1:la>lb?1:0}const x=+a,y=+b;return x<y?-1:x>y?1:0}
function sheet(cells){
const key=(c,r)=>r*32+c,at=new Map();
for(const x of cells){const f=x.content.startsWith('=');at.set(key(x.c,x.r),{f,s:f?x.content.slice(1):null,v:f?undefined:konst(x.content)})}
const cs=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o};
const wh=Math.trunc;
const dv=x=>{if(x&&x.q){if(x.q.c1<x.q.c2||x.q.r1<x.q.r2)t(V);const v=cv(x.q.c1,x.q.r1);if(isE(v))throw v;return v}return x};
function cv(c,r){const x=at.get(key(c,r));if(!x)return null;if(!x.f||x.v!==undefined)return x.v;if(x.vis)return{e:C};x.vis=1;try{x.v=pe(tok(x.s))}catch(e){x.v=e}if(x.v===null)x.v=0;return x.v}
const ns=a=>{const o=[];for(const x of a){const q=x.q;if(q){for(const v of cs(q)){if(isE(v))throw v;if(typeof v==='number')o.push(v)}}else o.push(toN(x))}return o},sm=x=>{let s=0;for(const v of x)s+=v;return s};
const lookup=(v,l,tp)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(tp===0){if(!o)return k}else if(tp===1?o<=0:o>=0)f=k;else break}return f};
function side(a,L){const s=toT(dv(a[0])),n=a.length===2?wh(toN(dv(a[1]))):1;if(n<0)t(V);return L?s.slice(0,n):n===0?'':s.slice(-n)}
function part(a,k){const n=Math.floor(toN(dv(a[0])));if(n<SM||n>SX)t(M);const d=new Date((n-EPOCH)*86400000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={
SUM:a=>fin(sm(ns(a))),
AVERAGE:a=>{const x=ns(a);return x.length?fin(sm(x)/x.length):t(D)},
MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const g of a){const q=g.q;if(q){for(const v of cs(q))typeof v==='number'&&n++}else if(typeof g==='number'||typeof g==='boolean')n++;else if(typeof g==='string'&&NUMT.test(g))n++}return n},
IF:a=>{const c=toB(dv(a[0]));return c?dv(a[1]):a.length===3?dv(a[2]):!1},
VLOOKUP:a=>{const v=dv(a[0]);if(v===null)t(A);const q=a[1].q;if(!q)t(V);const col=wh(toN(dv(a[2]))),ap=a.length===4?toB(dv(a[3])):!0;if(col<1)t(V);if(col>q.c2-q.c1+1)t(R);const k=lookup(v,cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);if(k<0)t(A);return cv(q.c1+col-1,q.r1+k)},
INDEX:a=>{const q=a[0].q;if(!q)t(V);let row=wh(toN(dv(a[1]))),col=1;if(a.length===3)col=wh(toN(dv(a[2])));else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)t(V);if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)t(R);return cv(q.c1+col-1,q.r1+row-1)},
MATCH:a=>{const v=dv(a[0]);if(v===null)t(A);const q=a[1].q;if(!q)t(V);let tp=1;if(a.length===3)tp=Math.sign(wh(toN(dv(a[2]))));if(q.r1!==q.r2&&q.c1!==q.c2)t(A);const k=lookup(v,cs(q),tp);if(k<0)t(A);return k+1},
CONCAT:a=>{let s='';for(const g of a){const q=g.q;for(const v of q?cs(q):[g])s+=toT(v)}return s},
LEFT:a=>side(a,!0),RIGHT:a=>side(a,!1),
LEN:a=>{return toT(dv(a[0])).length},
DATE:a=>{const[y,m,d]=a.map(g=>wh(toN(dv(g))));if(y<1900||y>9999)t(M);const s=Date.UTC(y,m-1,d)/86400000+EPOCH;if(s<SM||s>SX)t(M);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function pe(ts){let i=0;const op=v=>ts[i]&&ts[i].t==='o'&&ts[i].v===v,ex=v=>{if(!op(v))throw 0;i++},P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},prim=()=>{const k=ts[i++];if(!k)throw 0;if(k.t==='n'||k.t==='s')return k.v;if(k.t==='r'){const[p,q]=k.v.split(':'),a=cell(p),b=q?cell(q):a;return{q:{c1:a.c,r1:a.r,c2:b.c,r2:b.r}}}if(k.t==='w'){if(op('(')){i++;const as=[];if(!op(')')){as.push(bin(1));while(op(',')){i++;as.push(bin(1))}}ex(')');const f=F[k.v];return f?f(as):t(N)}return k.v==='TRUE'?!0:k.v==='FALSE'?!1:t(N)}if(k.v==='('){const x=bin(1);ex(')');return x}throw 0},un=()=>{if(op('-')||op('+')){const q=ts[i++].v,v=dv(un());if(q==='+')return v;return-toN(v)}return prim()},pct=()=>{let a=un();while(op('%')){i++;a=toN(dv(a))/100}return a},bin=mn=>{let a=pct();while(ts[i]&&ts[i].t==='o'&&P[ts[i].v]>=mn){const q=ts[i++].v;a=bo(q,a,bin(P[q]+1))}return a},tr=bin(1);if(ts[i]!==undefined)throw 0;return dv(tr)}
function bo(q,a,b){a=dv(a);b=dv(b);if(q==='&')return toT(a)+toT(b);if('+-*/^'.includes(q)){const x=toN(a),y=toN(b);if(q==='/')return y===0?t(D):fin(x/y);if(q==='^'){if(x===0&&y===0)t(M);if(x===0&&y<0)t(D);const p=x**y;return p!==p?t(M):fin(p)}return fin(q==='+'?x+y:q==='-'?x-y:x*y)}const o=ord(a,b);return q==='='?o===0:q==='<>'?o!==0:q==='<'?o<0:q==='>'?o>0:q==='<='?o<=0:o>=0}
return{valueOf:ref=>{const g=cell(ref);return cv(g.c,g.r)}}}
function fmt(v){if(isE(v))return v.e;if(typeof v==='boolean')return v?'TRUE':'FALSE';if(typeof v==='string')return JSON.stringify(v);if(v===null)return'0';return String(v||0)}
for(const id of readdirSync(I).sort()){
const t=readFileSync(join(I,id,'workbook.txt'),'utf8'),cells=[];
for(const ln of t.split('\n')){if(ln==='')continue;const tb=ln.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(ln.slice(0,tb));if(tb<0||!m)throw 0;cells.push({ref:m[1]+m[2],c:m[1].charCodeAt(0)-64,r:+m[2],content:ln.slice(tb+1)})}
const s=sheet(cells),ps=cells.filter(x=>x.content.startsWith('=')).map(x=>[x.ref,fmt(s.valueOf(x.ref))]),body=ps.map(p=>p[0]+'\t'+p[1]).join('\n');
mkdirSync(join(O,id),{recursive:!0});writeFileSync(join(O,id,'values.txt'),ps.length?body+'\n':'');}
