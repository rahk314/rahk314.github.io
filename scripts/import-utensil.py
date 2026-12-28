"""Convert an authorized Fusion STEP assembly into indexed, quantized browser assets.
The original STEP remains local. Geometry is tessellated; exploded travel is illustrative.
Usage: python export-utensil.py /path/to/assembly.step output_dir
"""
import cadquery as cq, sys, re, json, base64, numpy as np
from pathlib import Path
from uuid import uuid4
original_add=cq.Assembly.add
def add(self,arg,**kw):
    try:return original_add(self,arg,**kw)
    except ValueError as e:
        if 'Unique name' not in str(e):raise
        kw['name']=str(kw.get('name') or getattr(arg,'name','part'))+'_'+uuid4().hex[:8]
        return original_add(self,arg,**kw)
cq.Assembly.add=add
assembly=cq.Assembly.load(sys.argv[1], 'STEP')
out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
# Group rigid subassemblies together. Avoid exposing individual board components in the UI.
def classify(path,center):
    q=path.lower()
    if 'keeppower' in q or 'battery:' in q:return 'Battery'
    if 'spoon_pcb' in q:return 'PCB'
    if 'battery and pcb holder' in q:return 'Electronics tray'
    if 'magnetic' in q:return 'Charging connector'
    if 'tactile' in q or 'plpc2' in q:return 'Switch'
    if 'xl,xc' in q or 'servo' in q:return 'Servo'
    if center[1]<-140 or 'spoon head' in q:return 'Spoon head'
    if 'connector male' in q or 'connecting rod' in q:return 'Drive coupling'
    return 'Housing'
entries=[]
for shape,path,loc,color in assembly:
    s=shape.moved(loc)
    b=s.BoundingBox()
    c=[(b.xmin+b.xmax)/2,(b.ymin+b.ymax)/2,(b.zmin+b.zmax)/2]
    entries.append((s,path,color,c,classify(path,c),b))
lo=np.min([[e[-1].xmin,e[-1].ymin,e[-1].zmin] for e in entries],axis=0)
hi=np.max([[e[-1].xmax,e[-1].ymax,e[-1].zmax] for e in entries],axis=0)
center=(lo+hi)/2
scale=4.5/(hi[1]-lo[1])
print('bounds',lo,hi,'leaves',len(entries),'scale',scale,flush=True)
# Fusion frame: (-Y) along the spoon; use web X along shaft, Z toward front.
# Convert (-y, z, -x) preserving handedness.
basis=np.array([[0,-1,0],[0,0,1],[-1,0,0]])
# Each part's vertices are in assembled, normalized space. Surface seams remain split.
def b64(a):return base64.b64encode(a.tobytes()).decode()
pack=[];stats={}
for s,path,col,c,group,b in entries:
    vs,ts=s.tessellate(.20,.25)
    if not vs or not ts:continue
    p=np.array([v.toTuple() for v in vs])
    p=(p-center)@basis.T*scale
    i=np.array(ts,dtype=np.uint32)
    # Compute area-weighted vertex normals; STEP tessellation keeps separate face boundaries.
    n=np.zeros_like(p)
    fn=np.cross(p[i[:,1]]-p[i[:,0]],p[i[:,2]]-p[i[:,0]])
    for j in range(3):np.add.at(n,i[:,j],fn)
    n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-10)
    # Quantize, using 1/10000 of normalized display unit.
    pos=np.round(p*10000).astype('<i2')
    normal=np.round(n*127).clip(-127,127).astype('i1')
    # Preserve CAD color; use neutral palettes for shapes without exported colors.
    rgb=tuple(col.toTuple()[:3]) if col else {'Housing':(.20,.24,.30),'Spoon head':(.76,.78,.81),'Drive coupling':(.68,.70,.74),'Switch':(.22,.25,.3)}.get(group,(.56,.59,.62))
    rgb=[round(x*255) for x in rgb]
    # Split large meshes to cap transfer size; preserve normals at split boundaries.
    for start in range(0,len(i),10000):
        tri=i[start:start+10000]
        unique,remapped=np.unique(tri.flatten(),return_inverse=True)
        ix=remapped.astype('<u2')
        pack.append([group,rgb,b64(pos[unique]),b64(normal[unique]),b64(ix),2])
    stats[group]=stats.get(group,0)+len(i)
print('triangles by group',stats,flush=True)
# Split into individually cacheable, GitHub-sized asset scripts.
chunk=[];size=0;idx=0
def flush():
    global idx,chunk,size
    if not chunk:return
    idx+=1
    (out/f'utensil-cad-{idx}.js').write_text('window.utensilCAD=(window.utensilCAD||[]).concat('+json.dumps(chunk,separators=(',',':'))+');\n')
    chunk=[];size=0
for entry in pack:
    ln=len(json.dumps(entry,separators=(',',':')))
    if size+ln>500000:flush()
    chunk.append(entry);size+=ln
flush()
(out/'utensil-cad.js').write_text('window.utensilCADParts='+json.dumps([f'utensil-cad-{i}.js' for i in range(1,idx+1)])+';\n')
print('wrote',idx,'chunks',flush=True)
