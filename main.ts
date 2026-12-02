import{mkdirSync as mk,readdirSync as ls,readFileSync as rd,writeFileSync as wr}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',BL=null,E=c=>({e:c});
const[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E);
const isE=v=>v?.e!==undefined,k=v=>{if(isE(v))throw v;return v};
const N=v=>{if(isE(v)||typeof v==='number')return v;if(v===BL)return 0;if(typeof v==='boolean')return v?1:0;const m=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(v.trim());return m?(m[2]?+m[1]/100:+m[1]):VL};
const X=v=>{if(isE(v)||typeof v==='string')return v;if(v===BL)return'';if(typeof v==='boolean')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))};
const B=v=>isE(v)||typeof v==='boolean'?v:v===BL?false:typeof v==='number'?v!==0:({true:true,false:false}[v.toLowerCase()]??VL);
const T=v=>H.trunc(k(N(v)));
const cmp=(a,b)=>{const D=(v,w)=>v===BL?w===BL?0:typeof w==='number'?0:typeof w==='string'?'':false:v;a=D(a,b);b=D(b,a);const ra='nsb'.indexOf((typeof a)[0]),rb='nsb'.indexOf((typeof b)[0]);if(ra===rb){if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}return ra-rb};
const EPO=Date.UTC(1899,11,30),H=Math;
const parse=s=>{let p=0;const sl=()=>s.slice(p),rf=()=>{const m=/^\$?([A-Za-z])\$?(\d+)/.exec(sl());if(m){p+=m[0].length;return[m[1].charCodeAt(0)&31,+m[2]]}};
const prim=()=>{const ch=s[p];if(ch==='('){p++;const v=cm();p++;return v}if(ch==='"'){const m=/^"((?:[^"]|"")*)"/.exec(sl());p+=m[0].length;return[0,m[1].replace(/""/g,'"')]}if(ch>='0'&&ch<='9'){const m=/^\d+(\.\d+)?/.exec(sl());p+=m[0].length;return[0,+m[0]]}const a=rf();if(a){if(s[p]===':'){p++;const b=rf();return[3,H.min(a[0],b[0]),H.min(a[1],b[1]),H.max(a[0],b[0]),H.max(a[1],b[1])]}return[2,a[0],a[1]]}const nm=/^[A-Za-z][A-Za-z0-9]*/.exec(sl());if(nm){const u=nm[0].toUpperCase();p+=nm[0].length;if(s[p]==='('){p++;const A=[];if(s[p]!==')')for(;;){A.push(cm());if(s[p]===','){p++;continue}break}p++;return[8,u,A]}return u==='TRUE'||u==='FALSE'?[0,u==='TRUE']:[1]}p++;return[1]};
const un=()=>{if(s[p]==='-'){p++;return[5,un()]}let v=prim();for(;;){if(s[p]!=='%')return v;p++;v=[4,v]}};
const bin=(nx,ops)=>{let l=nx();for(;;){const o=ops.find(q=>s.startsWith(q,p));if(!o)return l;p+=o.length;l=[7,o,l,nx()]}};
let cm=un;for(const o of[['^'],['*','/'],['+','-'],['&'],['<>','<=','>=','=','<','>']])cm=(h=>()=>bin(h,o))(cm);return cm()};
let M=new Map(),CS={};
const C=(c,r)=>{const y=c+','+r,cell=M.get(y);if(!cell)return BL;if(!cell.f)return cell.v;if(CS[y])return CI;if(cell.done)return cell.val;cell.done=1;return cell.val=ev(cell.f)};
const R=nd=>{if(nd[0]===2)return{cells:[C(nd[1],nd[2])],w:1,h:1};if(nd[0]!==3)return null;const e=[];for(let r=nd[2];r<=nd[4];r++)for(let c=nd[1];c<=nd[3];c++)e.push(C(c,r));return{cells:e,w:nd[3]-nd[1]+1,h:nd[4]-nd[2]+1}};
const L=(list,v,ty)=>{let res=-1;for(let i=0;i<list.length;i++){const cv=list[i];if(cv===BL||isE(cv)||typeof cv!==typeof v)continue;const c=cmp(cv,v);if(!ty&&!c)return i;if(ty&&(ty===1?c>0:c<0))break;if(ty)res=i}return res};
const S=(A,w)=>{const o=[];for(const a of A){const r=R(a),f=r?1:0;for(const cv of r?r.cells:[ev(a)])if(w===1){if(f?typeof cv==='number':!isE(cv)&&cv!==BL&&(typeof cv!=='string'||!isE(N(cv))))o.push(1)}else if(isE(cv))return cv;else if(w)o.push(X(cv));else if(f){if(typeof cv==='number')o.push(cv)}else{const x=N(cv);if(isE(x))return x;o.push(x)}}return o};
const ev=nd=>{const t=nd[0];if(t<4)return[nd[1],NM,C(nd[1],nd[2]),VL][t];if(t<6){const v=ev(nd[1]);if(isE(v))return v;const x=N(v);return isE(x)?x:t===4?x/100:-x}if(t===7){const o=nd[1],l=ev(nd[2]);if(isE(l))return l;const r=ev(nd[3]);if(isE(r))return r;if(o==='&')return X(l)+X(r);const c=cmp(l,r);if('=<>'.includes(o[0]))return{'=':!c,'<>':!!c,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];const a=N(l),b=N(r);if(isE(a))return a;if(isE(b))return b;const v=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:o==='/'?a/b:H.pow(a,b);if(o==='/'&&!b)return DV;if(o==='^'){if(!a)return b===0?NU:b<0?DV:v;if(isNaN(v))return NU}return isFinite(v)?v:NU}return F(nd)};
const F=nd=>{const G=nd[1],A=nd[2],na=A.length,f=i=>ev(A[i]),t=i=>T(f(i)),g=i=>k(R(A[i])||VL),u=(a,b=99)=>{if(na<a|na>b)throw VL};try{
if(['SUM','AVERAGE','MIN','MAX'].includes(G)){u(1);const ns=k(S(A,0)),s=ns.reduce((a,x)=>a+x,0);if(G!=='SUM'&&G!=='AVERAGE')return ns.length?(G==='MIN'?H.min(...ns):H.max(...ns)):0;return isFinite(s)?G==='SUM'?s:ns.length?s/ns.length:DV:NU}
if(G==='COUNT')return(u(1),S(A,1).length);
if(G==='IF')return(u(2,3),k(B(f(0)))?f(1):na===3?f(2):false);
if(G==='VLOOKUP'){u(3,4);const v=k(f(0));if(v===BL)throw NA;const tab=g(1),col=t(2);if(col<1)throw VL;if(col>tab.w)throw RF;const ap=na===4?k(B(f(3))):true;const fc=tab.cells.filter((_,i)=>i%tab.w===0),ix=L(fc,v,ap?1:0);return ix<0?NA:tab.cells[ix*tab.w+col-1]}
if(G==='INDEX'){u(2,3);const rg=g(0);let row=t(1),col=1;if(na===3)col=t(2);else if(rg.h===1&&rg.w>1){col=row;row=1}if(row<1||col<1)throw VL;if(row>rg.h||col>rg.w)throw RF;return rg.cells[(row-1)*rg.w+col-1]}
if(G==='MATCH'){u(2,3);const v=k(f(0));if(v===BL)throw NA;const rg=g(1);if(rg.h>1&&rg.w>1)throw NA;const ty=na===3?H.sign(t(2)):1,ix=L(rg.cells,v,ty);return ix<0?NA:ix+1}
if(G==='CONCAT')return(u(1),k(S(A,2)).join(''));
if(G==='LEFT'||G==='RIGHT'){u(1,2);const s=X(k(f(0))),cnt=na===2?t(1):1;if(cnt<0)throw VL;return G==='LEFT'?s.slice(0,cnt):s.slice(s.length-cnt)}
if(G==='LEN')return(u(1,1),X(k(f(0))).length);
if(G==='DATE'){u(3,3);const q=[t(0),t(1),t(2)];if(q[0]<1900||q[0]>9999)throw NU;const ser=(Date.UTC(q[0],q[1]-1,1)-EPO)/864e5+q[2]-1;return ser<61||ser>2958465?NU:ser}
if(['YEAR','MONTH','DAY'].includes(G)){u(1,1);const d=new Date(EPO+H.floor(k(N(f(0))))*864e5);return G==='YEAR'?d.getUTCFullYear():G==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
}catch(e){if(isE(e))return e;throw e}return NM};
const fmt=v=>v===BL?'0':isE(v)?v.e:typeof v==='number'?String(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v);
const solve=text=>{M=new Map();CS={};const forms=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,ct]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),y=c+','+r;if(ct[0]==='='){M.set(y,{f:parse(ct.slice(1))});forms.push([ref,c,r])}else M.set(y,{v:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}
const col=(d,o)=>{if(!Array.isArray(d))return;if(d[0]===2)return o.add(d[1]+','+d[2]);if(d[0]===3){for(let r=d[2];r<=d[4];r++)for(let c=d[1];c<=d[3];c++)o.add(c+','+r);return}d.forEach(x=>col(x,o))};
const ed={};for(const[y,ce]of M)if(ce.f)col(ce.f,ed[y]=new Set())
for(const y in ed){const sn=new Set(),st=[...ed[y]];while(st.length){const x=st.pop();if(x===y){CS[y]=1;break}if(!sn.has(x)){sn.add(x);st.push(...ed[x]||[])}}}
return forms.map(([ref,c,r])=>ref+'\t'+fmt(C(c,r))+'\n').join('')};
for(const id of ls(I)){mk(O+'/'+id,{recursive:true});wr(O+'/'+id+'/values.txt',solve(rd(I+'/'+id+'/workbook.txt','utf8')))}
