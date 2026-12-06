// Generated from index.html by build-core.py. Do not edit by hand.
const STEPS=[50,100,200,300,400,500,600,700,800,900,950];
const LT=[.975,.94,.88,.80,.72,.63,.54,.45,.36,.27,.19];
let colors=[],cur=null,surf={light:'#ffffff',dark:'#0b0f19'},grads=[],sel=0;
/* ---- color math (OKLCH) ---- */
const lin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4, del=c=>c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055;
function hex2rgb(h){h=h.replace('#','');if(h.length==3)h=[...h].map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)}
function rgb2hex(r){return '#'+r.map(v=>Math.round(Math.min(1,Math.max(0,v))*255).toString(16).padStart(2,'0')).join('')}
function hex2lch(h){const [r,g,b]=hex2rgb(h).map(lin);
const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
const L=.2104542553*l+.793617785*m-.0040720468*s,a=1.9779984951*l-2.428592205*m+.4505937099*s,bb=.0259040371*l+.7827717662*m-.808675766*s;
return {L,C:Math.hypot(a,bb),H:(Math.atan2(bb,a)*180/Math.PI+360)%360}}
function lch2lin(L,C,H){const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180);
const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
return [4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]}
const inG=v=>v.every(x=>x>=-.0005&&x<=1.0005);
function lch2hex(L,C,H){let c=C,clipped=false;let v=lch2lin(L,c,H);while(!inG(v)&&c>0){c-=.004;clipped=true;v=lch2lin(L,Math.max(c,0),H)}
return {hex:rgb2hex(v.map(del)),clipped}}
function parse(t){t=t.trim();let m;
if(/^#?[0-9a-f]{3}$|^#?[0-9a-f]{6}$/i.test(t))return hex2lch(t[0]=='#'?t:'#'+t);
if(m=t.match(/^rgb\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*\)$/i))return hex2lch(rgb2hex([m[1]/255,m[2]/255,m[3]/255]));
if(m=t.match(/^oklch\(\s*([\d.]+)(%?)[ ,]+([\d.]+)[ ,]+([\d.]+)/i)){const L=+m[1]/(m[2]?100:1);return {L,C:+m[3],H:+m[4]}}
if(m=t.match(/^hsl\(\s*([\d.]+)[ ,]+([\d.]+)%[ ,]+([\d.]+)%/i)){const h=+m[1],s=m[2]/100,l=m[3]/100,f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return hex2lch(rgb2hex([f(0),f(8),f(4)]))}
return null}
function lum(h){const [r,g,b]=hex2rgb(h).map(lin);return .2126*r+.7152*g+.0722*b}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function fix(fg,bg,target){const o=hex2lch(fg),bl=lum(bg)>.18;let lo=bl?0:o.L,hi=bl?o.L:1,best=null;
for(let i=0;i<24;i++){const mid=(lo+hi)/2,h=lch2hex(mid,o.C,o.H).hex;if(ratio(h,bg)>=target){best=h;if(bl)lo=mid;else hi=mid}else{if(bl)hi=mid;else lo=mid}}
if(bl&&best){/* we searched upward from dark; walk to closest to original */}
return best}
function fixNearest(fg,bg,t){const o=hex2lch(fg),dir=lum(bg)>.18?-1:1;for(let d=0;d<=1;d+=.004){const L=o.L+dir*d;if(L<0||L>1)break;const h=lch2hex(L,o.C,o.H).hex;if(ratio(h,bg)>=t)return h}return null}
function scaleFor(base,mode){return STEPS.map((s,i)=>{let L=LT[i],C;const tp=1-Math.abs(L-.62)/.55;
if(mode=='tones'){L=base.L;C=base.C*(1-i/10)}
else{C=base.C*Math.max(.25,Math.min(1.05,tp+.15))}
if(mode=='tints'&&L<base.L)L=base.L;if(mode=='shades'&&L>base.L)L=base.L;
const r=lch2hex(L,C,base.H);return {step:s,hex:r.hex,clipped:r.clipped}})}

function apca(t,b){const f=h=>{const [r,g,l]=hex2rgb(h);return .2126729*r**2.4+.7151522*g**2.4+.072175*l**2.4},cl=v=>v<.022?v+(.022-v)**1.414:v,Yt=cl(f(t)),Yb=cl(f(b));if(Yb>Yt){const s=(Yb**.56-Yt**.57)*1.14;return s<.1?0:(s-.027)*100}const s=(Yb**.65-Yt**.62)*1.14;return s>-.1?0:(s+.027)*100}
module.exports={lin,del,hex2rgb,rgb2hex,hex2lch,lch2lin,lch2hex,parse,lum,ratio,fix,fixNearest,scaleFor,apca,STEPS};
