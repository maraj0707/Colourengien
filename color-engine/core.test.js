const test=require('node:test'),assert=require('node:assert/strict');
const c=require('./core.js');
const near=(a,b,t=.01)=>assert.ok(Math.abs(a-b)<=t,`${a} vs ${b}`);
// Reference values from the WCAG 2.x formula (as published by W3C and WebAIM).
const REF=[['#000000','#ffffff',21],['#ffffff','#ffffff',1],['#767676','#ffffff',4.54],['#777777','#ffffff',4.48],['#0000ff','#ffffff',8.59],['#ff0000','#ffffff',4.0],['#808080','#ffffff',3.95],['#595959','#ffffff',7.0],['#3b82f6','#ffffff',3.68],['#0b0f19','#ffffff',19.2]];
test('WCAG ratio matches reference pairs',()=>{for(const [f,b,r] of REF){near(c.ratio(f,b),r,.06);near(c.ratio(b,f),c.ratio(f,b),1e-9)}});
test('hex roundtrip through OKLCH',()=>{for(const h of ['#3b82f6','#ef4444','#10b981','#f59e0b','#8b5cf6','#808080','#000000','#ffffff']){const o=c.hex2lch(h),r=c.lch2hex(o.L,o.C,o.H).hex;const A=c.hex2rgb(h),B=c.hex2rgb(r);A.forEach((v,i)=>near(v,B[i],.01))}});
test('rgb2hex clamps and pads',()=>{assert.equal(c.rgb2hex([2,-1,.5]),'#ff0080')});
test('parse accepts hex, rgb, hsl, oklch and rejects junk',()=>{assert.ok(c.parse('#3b82f6'));assert.ok(c.parse('3b82f6'));assert.ok(c.parse('#fff'));assert.ok(c.parse('rgb(59 130 246)'));assert.ok(c.parse('rgb(59,130,246)'));assert.ok(c.parse('oklch(0.62 0.19 260)'));assert.ok(c.parse('oklch(62% 0.19 260)'));assert.equal(c.parse('nope'),null);assert.equal(c.parse('#12'),null)});
test('scale: 11 steps, lightness strictly decreasing, all valid hex',()=>{for(const h of ['#3b82f6','#ef4444','#10b981','#f59e0b','#808080']){const s=c.scaleFor(c.hex2lch(h),'full');assert.equal(s.length,11);let prev=2;for(const x of s){assert.match(x.hex,/^#[0-9a-f]{6}$/);const L=c.hex2lch(x.hex).L;assert.ok(L<prev,'lightness not decreasing');prev=L}}});
test('scale modes tints/shades/tones return 11 steps',()=>{const b=c.hex2lch('#3b82f6');for(const m of ['tints','shades','tones'])assert.equal(c.scaleFor(b,m).length,11)});
test('gamut: every output hex is valid sRGB and clipped flag is boolean',()=>{const s=c.scaleFor({L:.7,C:.37,H:145},'full');s.forEach(x=>{assert.match(x.hex,/^#[0-9a-f]{6}$/);assert.equal(typeof x.clipped,'boolean')});assert.ok(s.some(x=>x.clipped))});
test('fixNearest meets 4.5 target on white and on dark surface',()=>{for(const [fg,bg] of [['#93c5fd','#ffffff'],['#1e3a8a','#0b0f19'],['#fde047','#ffffff'],['#3b82f6','#0b0f19']]){const f=c.fixNearest(fg,bg,4.5);assert.ok(f);assert.ok(c.ratio(f,bg)>=4.5-1e-6)}});
test('fixNearest keeps an already passing color',()=>{const f=c.fixNearest('#000000','#ffffff',4.5);assert.ok(c.ratio(f,'#ffffff')>=4.5)});
test('fix (binary search) meets 7:1 when possible',()=>{const f=c.fix('#3b82f6','#ffffff',7);assert.ok(f&&c.ratio(f,'#ffffff')>=7-1e-6)});
test('luminance bounds',()=>{near(c.lum('#000000'),0,1e-9);near(c.lum('#ffffff'),1,1e-6)});
test('APCA polarity and rough magnitude',()=>{const bw=c.apca('#000000','#ffffff'),wb=c.apca('#ffffff','#000000');assert.ok(bw>100&&bw<112);assert.ok(wb<-100&&wb>-112);assert.equal(c.apca('#ffffff','#ffffff'),0)});
test('lch2lin round trip for grey',()=>{const [r,g,b]=c.lch2lin(.6,0,0);near(r,g,1e-3);near(g,b,1e-3)});
