// The shelf and utensil use CAD geometry. Explosion paths and other models are illustrative.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const steel=0xa3abb6, silver=0xcbd0d7, black=0x272e39, blue=0x1242c8, orange=0xfd9135, white=0xf5f5ef, wood=0xbe8c5f, green=0x308980;
const surfaces=new Map();
function mat(c){
  if(typeof c!=='number')return c;
  if(!surfaces.has(c))surfaces.set(c,new T.MeshStandardMaterial({color:c,roughness:c===steel?.28:c===silver?.23:.43,metalness:[silver,steel].includes(c)?.89:c===blue?.58:.18}));
  return surfaces.get(c)
}
function add(parent,geo,c,x,y,z){
  const o=geo?new T.Mesh(geo,mat(c)):new T.Group();
  parent.add(o);o.position.set(x,y,z);return o;
}
const group=(g,x=0,y=0,z=0)=>add(g,null,null,x,y,z);
function box(g,c,x,y,z,w,h,d,r=.025){
  return add(g,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),c,x,y,z)
}
function cyl(g,c,x,y,z,r,h,n=48){return add(g,new T.CylinderGeometry(r,r,h,n),c,x,y,z)}
function ball(g,c,x,y,z,r){return add(g,new T.SphereGeometry(r,32,20),c,x,y,z)}
function apart(m,x,y,z){m.userData.base=m.position.clone();m.userData.travel=new T.Vector3(x,y,z);return m}
function hole(shape,x,y,r,n=64){const a=new T.Path();for(let j=0;j<=n;j++){const k=j/n*Math.PI*2;a[j?'lineTo':'moveTo'](x+r*Math.cos(k),y+r*Math.sin(k))}shape.holes.push(a)}
function plate(g,s,c,x,y,z,h,b=.026){
  const geo=new T.ExtrudeGeometry(s,{depth:h-b*2,curveSegments:40,bevelEnabled:true,bevelSegments:4,bevelSize:b,bevelThickness:b});
  geo.translate(0,0,-h/2+b);geo.rotateX(-Math.PI/2);return add(g,geo,c,x,y,z)
}
function ring(g,c,x,y,z,r,bore,h,n=64,b=.012,hex=64){
  const s=new T.Shape();for(let j=0;j<=n;j++){const a=-j/n*Math.PI*2;s[j?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}
  hole(s,0,0,bore,hex);return plate(g,s,c,x,y,z,h,b)
}
function guides(g,a,b){
  const l=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(...a),new T.Vector3(...b)]),new T.LineDashedMaterial({color:0x3861b4,dashSize:.075,gapSize:.06,transparent:true,opacity:.6}));
  l.computeLineDistances();g.add(l);l.userData.line=true
}
function bracket(g){
  // Rounded bifurcated mounting bracket and a removable shoulder bolt.
  const body=group(g);
  const x=-1.02;
  for(const sign of [-1,1]){
    const s=new T.Shape();s.moveTo(1.78,-.895);s.lineTo(x,-.895);s.absarc(x,0,.895,-Math.PI/2,-Math.PI*1.5,true);s.lineTo(1.78,.895);s.closePath();hole(s,x,0,.285);
    plate(body,s,silver,0,sign*1.03,0,.395,.027)
  }
  const wall=new T.Shape();wall.moveTo(-.895,-.844);wall.lineTo(-.895,.844);wall.lineTo(.895,.844);wall.lineTo(.895,-.844);wall.closePath();
  for(const j of [-1,1])hole(wall,j*.45,0,.232);
  let back=plate(body,wall,silver,1.61,0,0,.396,.022);back.rotation.set(Math.PI/2,0,Math.PI/2);
  for(const j of [-1,1]){
    let fitting=group(g,1.88,0,j*.45);fitting.rotation.z=-Math.PI/2;
    ring(fitting,blue,0,0,0,.324,.191,.115);
    ring(fitting,steel,0,-.227,0,.209,.156,.366);
    apart(fitting,.64,0,0);
  }
  const bolt=group(g,x,1.51,0);apart(bolt,0,1.18,0);
  ring(bolt,steel,0,0,0,.402,.192,.397,64,.022,6);
  cyl(bolt,black,0,.12,0,.195,.025,6);
  cyl(bolt,steel,0,-1.78,0,.193,3.2);
  for(let i=0;i<16;i++)cyl(bolt,steel,0,-2.47-i*.057,0,.212,.028);
  for(let i=0;i<16;i++)cyl(bolt,steel,0,-.175+i*.021,0,.407,.009);
  for(const j of [-1,1])apart(ring(g,blue,x,j*1.29,0,.465,.24,.114),0,j*.46,0);
  apart(ring(g,steel,x,-1.575,0,.43,.235,.402,6,.023),0,-1.14,0);
  guides(g,[x,-2.49,0],[x,1.12,0]);guides(g,[1.8,0,.45],[2.51,0,.45]);guides(g,[1.8,0,-.45],[2.51,0,-.45]);
  g.rotation.set(.49,.73,-.47,'ZXY')
}
function utensil(g){
  const parts=window.utensilCAD;
  if(!parts?.length)throw new Error('Missing Fusion CAD geometry');
  const decode=(s,Type)=>new Type(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
  const groups=new Map();
  const motion={'Housing':[0,-.63,-.2],'Spoon head':[.82,0,0],'Servo':[.24,1.06,0],'Drive coupling':[.43,.30,0],'Battery':[-.25,1.28,.22],'PCB':[-.22,-1.30,.25],'Electronics tray':[-.34,.46,.28],'Charging connector':[-.55,0,0],'Switch':[-.1,1.40,-.25]};
  for(const [name,rgb,p,n,i,bytes] of parts){
    if(!groups.has(name)){const unit=group(g);unit.name=name;groups.set(name,unit);apart(unit,...(motion[name]||[0,0,0]))}
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(decode(p,Int16Array),v=>v/10000),3));
    geo.setAttribute('normal',new T.BufferAttribute(decode(n,Int8Array),3,true));
    geo.setIndex(new T.BufferAttribute(decode(i,bytes===2?Uint16Array:Uint32Array),1));
    const isMetal=name==='Spoon head'||name==='Drive coupling';
    const color=new T.Color().setRGB(...rgb.map(v=>v/255),T.SRGBColorSpace);
    const material=new T.MeshStandardMaterial({color,roughness:isMetal?.30:.50,metalness:isMetal?.78:.12});
    const mesh=add(groups.get(name),geo,material,0,0,0);
    mesh.name=name;
  }
  g.rotation.set(.47,-.22,.32,'ZXY');
}
function arm(g){
  const dark=0x384452,ice=0x82cfec;
  cyl(g,dark,0,-1.3,0,1,.2);cyl(g,steel,0,-1,0,.48,.52);
  const link=(a,b,r)=>{const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v);let c=cyl(g,silver,...v.lerp(w,.5).toArray(),r,d.length());c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
  let pts=[[0,-.66,0],[-1.07,1.17,0],[.93,1.79,0],[1.37,.98,0]];
  pts.forEach((p,i)=>{if(i)link(pts[i-1],p,i===3?.15:.23);let o=group(g,...p);o.rotation.x=Math.PI/2;cyl(o,steel,0,0,0,.33,.69);apart(cyl(o,ice,0,.35,0,.32,.08),0,.36,0)});
  let hand=apart(group(g,1.37,.47,0),0,-.45,0);cyl(hand,dark,0,.17,0,.2,.41);
  for(let k of [-1,1])box(hand,black,k*.13,-.13,0,.075,.3,.16);g.rotation.set(.27,-.48,0)
}
function shelf(g){
  const {meshes,instances}=window.shelfCAD;
  const decode=(s,Type)=>new Type(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
  const geometry=new Map();
  for(const [key,[p,n,i]] of Object.entries(meshes)){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(decode(p,Int16Array),v=>v/20000),3));
    geo.setAttribute('normal',new T.BufferAttribute(decode(n,Int8Array),3,true));
    geo.setIndex(new T.BufferAttribute(decode(i,Uint16Array),1));
    geometry.set(key,geo);
  }
  const assembly=group(g), glass=new T.MeshStandardMaterial({color:0x9ccfe7,transparent:true,opacity:.36,roughness:.21,depthWrite:false});
  const finishes={'Shelf':0xd5b589,'Sliding Door':0xa8774f,'Lid Frame':0xb98b60,'Lid Window':glass,'Divider':0xcc9d6d};
  for(const [key,matrix] of instances){
    const unit=group(assembly);
    const mesh=add(unit,geometry.get(key),finishes[key]??(key.startsWith('wTM')?black:steel),0,0,0);
    mesh.name=key;mesh.applyMatrix4(new T.Matrix4().fromArray(matrix));
    const c=new T.Box3().setFromObject(mesh,true).getCenter(new T.Vector3());
    // Travel is in meters in the exported assembly frame. Keep each caster together.
    switch(key){
      case 'Shelf':break;
      case 'Lid Window':apart(unit,0,.43,0);break;
      case 'Lid Frame':apart(unit,0,.29,0);break;
      case 'Divider':apart(unit,(c.x-.367)*.13,.145,0);break;
      case 'Sliding Door':apart(unit,c.x<.367?-.21:.21,0,c.x<.367?.43:.26);break;
      default:apart(unit,c.x<.367?-.06:.06,-.18,c.z<-.365?-.035:.035);
    }
  }
  const center=new T.Box3().setFromObject(assembly,true).getCenter(new T.Vector3());
  assembly.position.copy(center).multiplyScalar(-1);
  g.rotation.set(.31,-.51,0);
}
function claw(g){
  box(g,wood,0,-1.43,0,3.3,.25,2.44);for(let x of [-1.48,1.48])for(let z of [-1,1])box(g,steel,x,.1,z,.1,3,.1);
  for(let z of [-1,1])box(g,black,0,1.6,z,3.2,.15,.16);
  box(g,steel,0,1.59,0,.12,.12,2.28);box(g,blue,0,1.55,0,.5,.33,.51);
  cyl(g,black,0,1,0,.022,1);const c=apart(group(g,0,.46,0),0,-.82,0);cyl(c,silver,0,0,0,.25,.29);
  for(let k of [-1,1]){box(c,blue,.27*k,-.32,0,.117,.74,.22).rotation.z=.42*k;box(c,steel,.32*k,-.78,0,.125,.49,.2).rotation.z=-.54*k}
  g.rotation.set(.25,-.55,.01)
}
function cart(g){
  box(g,wood,0,-.83,0,3.82,.175,1.67);box(g,steel,-.58,.52,0,.225,2.55,.25);box(g,green,.64,-.62,0,.88,.155,.69);
  for(let j of [-1,1]){cyl(g,steel,j*1.14,-.99,0,.07,2.45).rotation.x=Math.PI/2;
  for(let k of [-1,1]){let tire=apart(group(g,j*1.14,-.99,k*1.04),0,0,k*.68);tire.rotation.x=Math.PI/2;
  cyl(tire,black,0,0,0,.69,.37);cyl(tire,green,0,0,0,.606,.396);cyl(tire,steel,0,0,0,.125,.407)}}
  g.rotation.set(.26,.55,0)
}
function sphere(g){
  let s=new T.SphereGeometry(1.52,64,40,0,Math.PI*1.5),pos=s.attributes.position,c=[];
  for(let i=0;i<pos.count;i++)c.push(...new T.Color().setHSL(.55*(1-pos.getY(i)/1.52)/2,.84,.55).toArray());
  s.setAttribute('color',new T.Float32BufferAttribute(c,3));
  add(g,s,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),0,0,0);
  for(let i=-4;i<5;i++){let y=.31*i;apart(add(g,new T.TorusGeometry(Math.sqrt(1.52**2-y*y),.014,8,60,Math.PI*1.5),white,0,y,0),0,i*.08,0).rotation.x=Math.PI/2}
  for(let i=-3;i<=3;i++){const r=1.8+.09*Math.abs(i);let a=new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(-r-.74,i*.48,0),.9,blue,.21,.12);g.add(a)}
  g.rotation.set(.21,-.47,0)
}
export const builders={bracket,utensil,cell:arm,shelf,claw,cart,thermal:sphere};
export function explode(g,value){
  g.traverse(o=>{if(o.userData.travel)o.position.copy(o.userData.base).addScaledVector(o.userData.travel,value);if(o.userData.line)o.visible=value>.13})
}
export function studio(){
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const c=canvas.getContext('2d');
  const gradient=c.createLinearGradient(0,0,0,512);
  for(let [p,v] of [[0,'#e4ebf6'],[.28,'#fcfdff'],[.46,'#a8afbe'],[.5,'#343945'],[.58,'#474e5b'],[.8,'#ebeff4'],[1,'#d9dae2']])gradient.addColorStop(p,v);
  c.fillStyle=gradient;c.fillRect(0,0,1024,512);
  for(let [x,y,w,h,v] of [[50,90,100,242,'#252933'],[175,100,161,171,'white'],[391,155,116,160,'#181c27'],[610,115,14,260,'#fff'],[664,100,182,210,'#fff'],[903,123,55,236,'#232936']]){c.fillStyle=v;c.fillRect(x,y,w,h)}
  const t=new T.CanvasTexture(canvas);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return t
}
export function bench(scene){
  const bench=group(scene,0,-1.32,0);box(bench,wood,0,0,0,12.9,.33,6.2,.12);
  box(bench,0x344e55,0,.19,0,12.4,.065,5.75,.05);
  for(let i=-23;i<=23;i++)box(bench,0x638388,i*.25,.224,0,.007,.004,5.37,0);
  for(let i=-10;i<=10;i++)box(bench,0x638388,0,.224,i*.25,11.9,.004,.007,0);
  for(let x of [-5.7,5.7])for(let z of [-2.6,2.6])box(bench,black,x,-1.53,z,.47,2.87,.46);
  for(let x of [-5.3,5.3])box(bench,steel,x,-2.63,0,.24,.19,5.3);
  return bench
}
