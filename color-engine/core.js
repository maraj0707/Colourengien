// Generated from index.html by build-core.py. Do not edit by hand.
/*ENGINE*/
const lin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4,del=c=>c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function h2r(h){h=String(h).trim().replace('#','');if(h.length==3)h=[...h].map(x=>x+x).join('');if(!/^[0-9a-f]{6}$/i.test(h))return null;return [0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)}
const r2h=r=>'#'+r.map(v=>Math.round(clamp(v)*255).toString(16).padStart(2,'0')).join('').toUpperCase();
function h2l(h){const r=h2r(h);if(!r)return null;const [R,G,B]=r.map(lin),l=Math.cbrt(.4122214708*R+.5363325363*G+.0514459929*B),m=Math.cbrt(.2119034982*R+.6806995451*G+.1073969566*B),s=Math.cbrt(.0883024619*R+.2817188376*G+.6299787005*B),a=1.9779984951*l-2.428592205*m+.4505937099*s,b=.0259040371*l+.7827717662*m-.808675766*s;return{L:.2104542553*l+.793617785*m-.0040720468*s,C:Math.hypot(a,b),H:(Math.atan2(b,a)*180/Math.PI+360)%360}}
function l2lin(L,C,H){const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]}
function l2h(L,C,H){let c=C,v=l2lin(L,c,H);while(!v.every(x=>x>=-.0005&&x<=1.0005)&&c>0){c-=.004;v=l2lin(L,Math.max(c,0),H)}return r2h(v.map(x=>del(clamp(x))))}
const lum=h=>{const [r,g,b]=h2r(h).map(lin);return .2126*r+.7152*g+.0722*b},ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const ANCH=[[1,1],[3,4],[4.5,6],[7,8],[12,9],[21,10]];
function score(r){r=clamp(r,1,21);for(let i=1;i<ANCH.length;i++){const[a,x]=ANCH[i-1],[b,y]=ANCH[i];if(r<=b)return Math.floor((x+(y-x)*(r-a)/(b-a))*10+1e-9)/10}return 10}
function mixS(a,b,t){const x=h2r(a),y=h2r(b);return r2h(x.map((v,i)=>v+(y[i]-v)*t))}
function mixLab(a,b,t){const p=h2l(a),q=h2l(b),A=p.C*Math.cos(p.H*Math.PI/180),B=p.C*Math.sin(p.H*Math.PI/180),A2=q.C*Math.cos(q.H*Math.PI/180),B2=q.C*Math.sin(q.H*Math.PI/180),x=A+(A2-A)*t,y=B+(B2-B)*t;return l2h(p.L+(q.L-p.L)*t,Math.hypot(x,y),(Math.atan2(y,x)*180/Math.PI+360)%360)}
function shift(h,d){const o=h2l(h);return l2h(o.L,o.C,(o.H+d+720)%360)}
function fix(fg,bg,t=4.5){const o=h2l(fg);if(!o)return null;const dir=lum(bg)>.18?-1:1;for(let d=0;d<=1;d+=.004){const L=o.L+dir*d;if(L<0||L>1)break;const h=l2h(L,o.C,o.H);if(ratio(h,bg)>=t)return h}return null}
const TS=[.2,.4,.6,.8],POS=[0,35,70,100];
const vars=h=>({tint:TS.map(t=>mixS(h,'#FFFFFF',t)),tone:TS.map(t=>mixS(h,'#808080',t)),shade:TS.map(t=>mixS(h,'#000000',t))});
function gcss(g){const st=g.s.map((c,i)=>`${c} ${POS[i]}%`).join(', ');return g.type==='radial'?`radial-gradient(circle, ${st})`:g.type==='conic'?`conic-gradient(from ${g.angle}deg, ${st})`:`linear-gradient(${g.angle}deg, ${st})`}

module.exports={h2r,r2h,h2l,l2h,lum,ratio,score,mixS,mixLab,shift,fix,vars,gcss,POS,TS};
