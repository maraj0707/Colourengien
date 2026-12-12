import re
h=open('index.html').read()
a=h.index('/*ENGINE*/');b=h.index('/*END*/')
core=h[a:b]+"\nmodule.exports={h2r,r2h,h2l,l2h,lum,ratio,score,mixS,mixLab,shift,fix,vars,gcss,POS,TS};\n"
open('core.js','w').write("// Generated from index.html by build-core.py. Do not edit by hand.\n"+core)
