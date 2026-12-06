import re
h=open('index.html').read()
a=h.index('const STEPS=');b=h.index('/* ---- state ---- */')
core=h[a:b]+"\n"+re.search(r"^function apca\(.*$",h,re.M).group(0)+"\nmodule.exports={lin,del,hex2rgb,rgb2hex,hex2lch,lch2lin,lch2hex,parse,lum,ratio,fix,fixNearest,scaleFor,apca,STEPS};\n"
open('core.js','w').write("// Generated from index.html by build-core.py. Do not edit by hand.\n"+core)
