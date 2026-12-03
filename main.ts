import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D='#DIV/0!',J='#VALUE!',K='#REF!',Q='#NAME?',Z='#N/A',M='#NUM!';
const U=v=>v!==null&&typeof v=='object',E=v=>U(v)&&'e'in v,R=v=>U(v)&&'g'in v,X=v=>({e:v}),Y=v=>{throw v;};
const N=v=>{
if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return +v;
const t=v.trim();if(!t)throw J;const p=t.endsWith('%'),n=+(p?t.slice(0,-1):t);if(n!==n)throw J;return p?n/100:n;};
const T=v=>{
if(v===null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';
return''+ +v.toPrecision(15);};
const B=v=>{
if(v===null)return false;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;
const t=v.toLowerCase();return({true:!0,false:!1})[t]??Y(J);};
const EP=Date.UTC(1899,11,30),G=(a,b,c,d)=>({g:[a,b,c,d]}),ty=v=>typeof v=='number'?0:typeof v=='string'?1:2,tr=Math.trunc;
const er=e=>X(typeof e=='string'?e:J);
function S(a,b){
if(typeof a=='number')return Math.sign(a-b);
if(typeof a=='string'){const x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y);}
return(a>b)-(a<b);}
const nz=(v,w)=>v===null?(ty(w)==0?0:ty(w)==1?'':false):v;
function C(a,b,o){
if(R(a)||R(b))throw J;
a=nz(a,b);b=nz(b,a);
const t=ty(a)-ty(b)||S(a,b);
return o=='='?t==0:o=='<>'?t!=0:o=='<'?t<0:o=='>'?t>0:o=='<='?t<=0:t>=0;}
function L(v,w,t){
const k=ty(v);
let l=-1;
for(let j=0;j<w.length;j++){const z=w[j];
if(z===null||E(z))continue;
if(ty(z)!==k)continue;
const q=S(z,v);
if(t==0){if(q==0)return j;}
else{if(q<=0)l=j;else break;}}
return l;}
const rc=g=>{for(const q of st){const c=q.charCodeAt(0)-64,r=+q.slice(1);if(c>=g[0]&&c<=g[2]&&r>=g[1]&&r<=g[3])throw '#CIRC!';}const o=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)o.push([c,r]);return o;};
function o(p,a,b){
if(p=='&')return T(a)+T(b);
if(p=='='||p=='<>'||p=='<'||p=='>'||p=='<='||p=='>=')return C(a,b,p);
const x=N(a),y=N(b);
const r=p=='+'?x+y:p=='-'?x-y:p=='*'?x*y:p=='/'?(y==0?Y(D):x/y):x==0&&y==0?Y(M):x**y;
if(!isFinite(r))throw M;
return r==0?0:r;}
let g,h;
const ag=q=>q.flatMap(z=>R(z)?rc(z.g).map(([c,r])=>g(c,r)).filter(w=>typeof w=='number'):[N(z)]);
function SUM(...q){const s=ag(q).reduce((a,b)=>a+b,0);if(!isFinite(s))throw M;return s==0?0:s;}
function AVERAGE(...q){const v=ag(q);if(!v.length)throw D;const r=v.reduce((a,b)=>a+b,0)/v.length;if(!isFinite(r))throw M;return r==0?0:r;}
function MIN(...q){const v=ag(q);return v.length?Math.min(...v):0;}
function MAX(...q){const v=ag(q);return v.length?Math.max(...v):0;}
function COUNT(...q){let t=0;for(const z of q){if(R(z)){for(const[c,r]of rc(z.g))if(typeof h(c,r)=='number')t++;}else if(z===null)continue;else if(typeof z=='number'||typeof z=='boolean')t++;else try{N(z);t++;}catch{}}return t;}
function CONCAT(...q){return q.map(z=>R(z)?rc(z.g).map(([c,r])=>T(g(c,r))).join(''):T(z)).join('');}
function VLOOKUP(v,t,col,ap=true){
const[c1,r1,c2,r2]=t.g;
const cc=tr(N(col));
ap=B(ap);
if(cc<1)throw J;
if(cc>c2-c1+1)throw K;
const f=[];for(let r=r1;r<=r2;r++)f.push(h(c1,r));
const ix=L(v,f,ap?1:0);
if(ix<0)throw Z;
return g(c1+cc-1,r1+ix);}
function INDEX(t,a,b){
const[c1,r1,c2,r2]=t.g,hh=r2-r1+1,w=c2-c1+1;
let row,col;
if(b===undefined){const k=tr(N(a));if(hh==1&&w>1){row=1;col=k;}else{row=k;col=1;}}
else{row=tr(N(a));col=tr(N(b));}
if(row<1||col<1)throw J;
if(row>hh||col>w)throw K;
return g(c1+col-1,r1+row-1);}
function MATCH(v,t,ty=1){
const[c1,r1,c2,r2]=t.g;
ty=tr(N(ty))>0?1:0;
const w=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)w.push(h(c,r));
const ix=L(v,w,ty);
if(ix<0)throw Z;
return ix+1;}
function LEFT(t,n=1){const s=T(t);n=tr(N(n));if(n<0)throw J;return s.slice(0,n);}
function RIGHT(t,n=1){const s=T(t);n=tr(N(n));if(n<0)throw J;return n==0?'':s.slice(-n);}
function LEN(t){return T(t).length;}
function DATE(y,m,d){
y=tr(N(y));m=tr(N(m));d=tr(N(d));
if(y<1900)throw M;
return(Date.UTC(y,m-1,d)-EP)/864e5;}
const dt=v=>new Date(EP+tr(N(v))*864e5);
function YEAR(v){return dt(v).getUTCFullYear();}
function MONTH(v){return dt(v).getUTCMonth()+1;}
function DAY(v){return dt(v).getUTCDate();}
const VF=/^(SUM|AVERAGE|MIN|MAX|COUNT|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY)$/;
function P(s){
let i=0;
const RF=/^\$?([A-Za-z])\$?(\d+)/;
function pr(){
const h=s[i];
if(h=='('){i++;const x=ex(0);if(s[i]==')')i++;return x;}
if(h=='"'){const m=/^"((?:[^"]|"")*)"/.exec(s.slice(i));i+=m[0].length;return JSON.stringify(m[1]);}
if(h>='0'&&h<='9'){const m=/^\d+(?:\.\d*)?/.exec(s.slice(i));i+=m[0].length;return m[0];}
if(h=='-'){i++;const x=ex(7);return`(-N(${x})||0)`;}
if(h=='$'||h>='A'&&h<='Z'||h>='a'&&h<='z'){
const m=RF.exec(s.slice(i));
if(m){i+=m[0].length;const c=m[1].charCodeAt(0)-64,r=+m[2];
if(s[i]==':'){i++;const n=RF.exec(s.slice(i));i+=n[0].length;
const c2=n[1].charCodeAt(0)-64,r2=+n[2];
return`G(${c},${r},${c2},${r2})`;}
return`g(${c},${r})`;}
const w=/^[A-Za-z]+/.exec(s.slice(i))[0];i+=w.length;const u=w;
if(u=='TRUE')return'!0';if(u=='FALSE')return'!1';
if(s[i]=='('){i++;const q=[];
while(s[i]&&s[i]!=')'){q.push(ex(0));if(s[i]==',')i++;}
if(s[i]==')')i++;
if(u=='IF')return`(B(${q[0]})?${q[1]}:${q[2]})`;
if(VF.test(u))return`${u}(${q.join(',')})`;
return'Y(Q)';}
return'Y(Q)';}
return'Y(Q)';}
function ex(mp){
let x=pr();
for(;;){
if(s[i]=='%'&&6>=mp){i++;x=`N(${x})/100`;continue;}
let o=s.slice(i,i+2),p=0;
if(o=='<>'||o=='<='||o=='>=')p=1;
else{o=s[i];p=o=='='||o=='<'||o=='>'?1:o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:0;}
if(!p||p<mp)break;
i+=o.length;
const y=ex(p+1);
x=o=='&'?`T(${x})+T(${y})`:p==1?`C(${x},${y},"${o}")`:`o("${o}",${x},${y})`;}
return x;}
return ex(0);}
const A=c=>String.fromCharCode(64+c);
const fm=v=>v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e;
let p,f,mo,st;
function W(t){
p=new Map();f=new Map();mo=new Map();st=[];
const oo=[];
for(const l of t.split('\n')){
if(!l)continue;
const k=l.indexOf('\t'),r=l.slice(0,k),z=l.slice(k+1);
if(z.startsWith('=')){f.set(r,P(z.slice(1)));oo.push(r);}
else if(z.startsWith("'"))p.set(r,z.slice(1));
else if(z=='TRUE')p.set(r,true);
else if(z=='FALSE')p.set(r,false);
else if(/^-?\d+(\.\d+)?$/.test(z))p.set(r,Number(z));
else p.set(r,z);}
g=(c,r)=>{
const q=A(c)+r;
if(mo.has(q)){const v=mo.get(q);if(E(v))throw v.e;return v;}
if(p.has(q))return p.get(q);
if(!f.has(q))return null;
if(st.includes(q)){for(const s of st)mo.set(s,X('#CIRC!'));throw '#CIRC!';}
st.push(q);
let v;
try{v=eval(f.get(q));}catch(e){v=er(e);}
st.pop();
if(!mo.has(q))mo.set(q,v);
if(E(v))throw v.e;
return v;};
h=(c,r)=>{try{return g(c,r);}catch(e){return er(e);}};
return oo.map(r=>{let v;try{v=g(r.charCodeAt(0)-64,+r.slice(1));}catch(e){v=er(e);}return r+'\t'+fm(v);}).join('\n')+'\n';}
for(const id of b(I).sort()){
a(O+'/'+id,{recursive:true});
d(O+'/'+id+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')));}
