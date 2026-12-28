import * as T from 'three';

// Lab positions are schematic. Times are animation cues, not logged station times.
export function startCell(root){
 const find=q=>root.querySelector(q),canvas=find('canvas'),windowBox=find('.cell-window');
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-9,9,6,-6,.05,110);
 const v=(...xyz)=>new T.Vector3(...xyz),pi=Math.PI,up=v(0,1,0);
 const shell=0xf6f8fb,grey=0xc4d1e0,steel=0x8fa1b5,ink=0x243049,black=0x101928,blue=0x60b8fa,red=0xd42e34,orange=0xff8318,teal=0x00b6a5;
 const light=new T.DirectionalLight(0xfff7eb,2.12);light.position.set(-6,10,4);
 const rim=new T.DirectionalLight(0xd7eaff,1.25);rim.position.set(5,4,-6);
 scene.add(light,rim,new T.HemisphereLight(0xf4f7ff,0x9ba9c5,1.65));
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,16);
 const materials=new Map();
 function mesh(parent,geometry,color,x,y,z,w,h,d){
  if(!materials.has(color)) materials.set(color,new T.MeshLambertMaterial({color}));
  const obj=new T.Mesh(geometry,materials.get(color));
  obj.position.set(x,y,z);obj.scale.set(w,h,d);parent.add(obj);return obj
 }
 const box=(parent,color,...args)=>mesh(parent,cube,color,...args);
 const cyl=(parent,color,x,y,z,r,h)=>mesh(parent,tube,color,x,y,z,r,h,r);
 const group=(parent=scene,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g};
 const base=group();
 const paint=document.createElement('canvas');paint.width=paint.height=128;
 const c=paint.getContext('2d'),gradient=c.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'rgba(16,30,60,.45)');gradient.addColorStop(.56,'rgba(16,30,60,.24)');gradient.addColorStop(1,'rgba(16,30,60,0)');
 c.fillStyle=gradient;c.fillRect(0,0,128,128);
 const shadowMat=new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(paint),depthWrite:false});
 const plane=new T.PlaneGeometry();
 function shadow(parent,x,z,w,d,y=.012){
  const m=new T.Mesh(plane,shadowMat);m.scale.set(w,d,1);m.rotation.x=-pi/2;m.position.set(x,y,z);parent.add(m)
 }
 function lettering(parent,text,x,y,z,w,h,color='#f8fbff',flat=false){
  const sheet=document.createElement('canvas');sheet.width=512;sheet.height=112;
  const ctx=sheet.getContext('2d');ctx.fillStyle=color;ctx.font='bold 85px Arial';ctx.textAlign='center';ctx.fillText(text,256,87,495);
  const tex=new T.CanvasTexture(sheet);tex.colorSpace=T.SRGBColorSpace;
  const m=new T.Mesh(plane,new T.MeshBasicMaterial({transparent:true,map:tex,depthWrite:false}));
  m.scale.set(w,h,1);m.position.set(x,y,z);if(flat)m.rotation.x=-pi/2;parent.add(m);return m
 }
 // Platform, support legs and the two continuous edge rails of the pallet conveyor.
 box(base,ink,-.74,-.18,0,15.3,.26,11.85);
 box(base,0xcfdbe6,-.74,-.044,0,15.3,.085,11.85);
 for(let x=-8;x<7;x++)box(base,0xbecddc,x,0,0,.014,.005,11.8);
 for(let z=-5;z<=5;z++)box(base,0xbecddc,-.74,0,z,15.25,.005,.014);
 const X=3.6,Z=1.9,R=.58,L=X-R,H=Z-R,Q=R*pi/2,lap=4*(L+H+Q);
 function track(s){
  s=(s+lap)%lap;
  if(s<L)return [s,Z,0];
  s-=L;
  for(let i=0;i<4;i++){
   const a=i*pi/2+Math.min(s/R,pi/2);
   const x=(i<2?L:-L)+Math.sin(a)*R,z=(i===0||i===3?H:-H)+Math.cos(a)*R;
   if(s<Q)return [x,z,a];
   s-=Q;const len=i%2?2*L:2*H;
   if(s<=len)return [x+Math.cos(a)*s,z-Math.sin(a)*s,a];
   s-=len
  }
 }
 function conveyorSegment(x,z,a,length){
  const g=group(base,x,0,z);g.rotation.y=a;
  box(g,ink,0,.78,0,length+.017,.3,.91);
  box(g,black,0,.953,0,length+.015,.05,.77);
  for(const i of [-1,1]){
   box(g,grey,0,.95,i*.422,length+.026,.088,.082);
   box(g,steel,0,.73,i*.465,length+.024,.06,.035)
  }
 }
 for(const i of [-1,1]){
  conveyorSegment(0,i*Z,0,L*2);conveyorSegment(i*X,0,pi/2,H*2);
  for(const j of [-1,1])for(let k=0;k<12;k++){
   const a=(k+.5)*pi/24;
   conveyorSegment(i*(L+R*Math.sin(a)),j*(H+R*Math.cos(a)),i*j*a,.114)
  }
 }
 for(let i=0;i<88;i++){
  const [x,z,a]=track(i*lap/88);
  box(base,0x4c5b70,x,.982,z,.033,.01,.738).rotation.y=a;
  if(i%4===0){
   shadow(scene,x,z,2.05,1.7);
   box(base,steel,x,.34,z,.17,.65,.2);box(base,ink,x,.06,z,.37,.12,.4)
  }
 }
 // Cutaway mill enclosures. The spindle and guard move independently of the bed.
 function mill(x,z,yaw,name){
  const g=group(base,x,0,z);g.rotation.y=yaw;
  shadow(scene,x,z,5.4,4.8);
  box(g,ink,0,.5,-.23,3.25,1,2.55);
  box(g,shell,0,.72,1.07,3.29,.64,.12);
  box(g,steel,0,1.075,-.16,3.31,.14,2.73);
  box(g,shell,0,2.09,-1.39,3.32,2.1,.2);
  box(g,ink,0,2.03,-1.25,2.85,1.76,.13);
  for(const i of [-1,1]){
   box(g,shell,i*1.52,2.14,-.16,.31,2.15,2.72);
   for(let k=0;k<6;k++)box(g,steel,i*1.682,1.54+.105*k,-.5,.022,.05,1.04);
   box(g,red,i*1.682,3.22,-.16,.022,.34,2.72);
   box(g,grey,i*1.52,2.16,1.21,.31,2.1,.06);
   box(g,black,i*1.41,2.11,1.235,.05,1.9,.045);
   box(g,ink,i*1.45,.5,1.16,.14,.09,.05)
  }
  // Open top makes the tool visible even in plan view.
  box(g,shell,0,3.27,-1.18,3.36,.27,.76);
  for(const sign of [-1,1])box(g,shell,sign*1.49,3.27,.11,.38,.27,1.88);
  box(g,shell,0,3.27,1.06,3.36,.27,.21);
  const title=group(base,x,3.414,z);
  if(yaw)lettering(title,name,1.18,0,-.12,2.16,.47,'#293b56',true).rotation.z=pi/2;
  else lettering(title,name,0,0,-1.18,2.16,.47,'#293b56',true);
  box(g,red,0,3.22,1.2,3.38,.35,.12);
  lettering(g,name,0,3.225,1.269,1.44,.29);
  box(g,black,0,1.18,.46,2.2,.1,1.35);
  box(g,steel,0,1.28,.5,1.52,.1,1.1);
  for(const sign of [-1,1])box(g,ink,sign*.49,1.4,.59,.16,.2,.78);
  const panel=group(g,1.65,2.02,1.41);panel.rotation.y=-.21;
  box(panel,ink,0,0,0,.65,1.1,.24);
  box(panel,0x77c8ef,0,.21,.13,.5,.49,.035);
  for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)box(panel,i===2&&j===2?red:grey,i*.103,-.14-j*.119,.14,.073,.073,.035);
  cyl(g,ink,1.29,3.62,-.75,.057,.55);
  const lamp=cyl(g,0x28d898,1.29,3.92,-.75,.112,.31);
  const head=group(scene),guard=group(scene);
  head.rotation.y=guard.rotation.y=yaw;
  box(head,grey,0,.31,0,.58,.61,.58);cyl(head,ink,0,-.09,0,.205,.26);cyl(head,steel,0,-.305,0,.07,.22);
  for(let i of [-1,1]){
   box(guard,0x263951,i*.676,0,0,1.34,1.84,.07);
   box(guard,0x526e89,i*.676,.15,.05,1.12,1.09,.03);
   box(guard,0x78a2ba,i*.676,.44,.067,1.12,.045,.01);
   box(guard,steel,i*.095,0,.12,.068,.64,.09)
  }
  return t=>{
   const progress=step(t,5.4,6)-step(t,12.15,12.8);
   const moving=step(t,6,6.7)-step(t,11.6,12.15);
   guard.position.set(0,2.09,1.214).applyAxisAngle(up,yaw).add(g.position);
   guard.scale.y=Math.max(.001,progress);guard.visible=progress>0;
   guard.position.y+=.92*(1-progress);
   head.position.set(.24*Math.sin(t*5)*moving,2.72-.75*moving,.59-.92*(1-moving)).applyAxisAngle(up,yaw).add(g.position);
   lamp.scale.y=progress>.5?.36:.16
  }
 }
 const paprika=mill(-6.06,-3.65,0,'PAPRIKA'),cayenne=mill(4.46,-3.79,-pi/2,'CAYENNE');
 function table(x,z,w,d,y){
  shadow(scene,x,z,w*1.65,d*1.6);
  box(base,ink,x,y-.13,z,w,.2,d);
  box(base,grey,x,y-.027,z,w,.055,d);
  for(const i of [-1,1])for(const j of [-1,1])box(base,steel,x+i*(w/2-.14),y/2-.1,z+j*(d/2-.13),.113,y-.2,.113)
 }
 function jig(x,z,vise=false){
  table(x,z,1.46,1.19,.99);
  for(const i of [-1,1])box(base,ink,x+i*.498,1.095,z,.15,.21,.81);
  box(base,steel,x,1.08,z-.34,.93,.18,.12);
  if(vise)cyl(base,steel,x,.9,z+.69,.085,.38).rotation.x=pi/2;
  return v(x,1.1,z)
 }
 function feeder(x,z){
  table(x,z,1.48,1.24,.94);
  for(let i=0;i<3;i++)box(base,shell,x,.996+i*.151,z,.78,.134,.52);
  for(const i of [-1,1])for(const j of [-1,1])box(base,ink,x+i*.46,1.22,z+j*.26,.09,.72,.093);
  return v(x,1.49,z)
 }
 const bin=v(3.44,.44,4.05);
 shadow(scene,bin.x,bin.z,3.5,2.99);
 box(base,ink,bin.x,.18,bin.z,1.95,.33,1.59);
 for(const i of [-1,1]){
  box(base,0x305aac,bin.x+.93*i,.57,bin.z,.1,.93,1.66);
  box(base,0x487bcb,bin.x,.57,bin.z+.78*i,1.94,.93,.1)
 }
 lettering(base,'OUT',bin.x,.63,bin.z+.837,1,.3);
 function pallet(letter){
  const g=group();
  box(g,steel,0,.063,0,1,.125,.83);box(g,shell,0,.147,0,.96,.06,.79);
  box(g,ink,0,.18,0,.83,.02,.58);
  lettering(g,letter,0,.197,0,1.1,.45,'#ffffff',true);
  return g
 }
 // Station nameplates face up so they remain legible on the plan.
 for(const [name,x,z] of [['EDIE',-5.15,2.65],['MARY',-3.36,-5.27],['ROSIE',0,5.64]]){
  lettering(base,name,x,.024,z,1.96,.48,'#1f304b',true)
 }
 const A=pallet('A'),B=pallet('B');
 function product(color,body){
  const g=group(),cuts=group(g);
  box(g,color,0,0,0,.786,.21,.524);
  for(const x of [-.225,-.112,0,.199])box(cuts,body?0xad4814:0x006a72,x,.109,0,x>.1?.198:.061,.013,.525);
  for(const x of [-.34,.34])box(cuts,body?0xffb451:0x005f6b,x,body?.131:.114,0,.046,body?.055:.02,.526);
  g.userData.cuts=cuts;return g
 }
 const body=product(orange,true),lid=product(teal,false),body2=product(orange,true),lid2=product(teal,false);
 const smooth=t=>t*t*(3-2*t);
 function step(t,a,b){return smooth(T.MathUtils.clamp((t-a)/(b-a),0,1))}
 function pose(t,frames){
  for(let i=1;i<frames.length;i++){
   const [b,q]=frames[i],[a,p]=frames[i-1];
   if(t<=b)return p.clone().lerp(q,step(t,a,b))
  }
  return frames.at(-1)[1].clone()
 }
 const lift=(p,h=2.28)=>v(p.x,h,p.z);
 // Solve a two-link arm to the wrist centre, keeping the elbow on the outside of the fixture.
 function robot(x,z,side){
  table(x,z,2.62,1.03,.85);
  for(const j of [-1,1])box(base,steel,x,.91,z+j*.3,2.6,.11,.115);
  const stand=group(),joints=[],links=[],wrist=group();
  box(stand,ink,0,.993,0,.88,.16,.87);cyl(stand,grey,0,1.19,0,.32,.31);cyl(stand,blue,0,1.34,0,.31,.088);
  for(let i=0;i<3;i++){
   const joint=group();joints.push(joint);
   const r=[.285,.238,.179][i];
   cyl(joint,grey,0,0,0,r,r*2.3).rotation.z=pi/2;
   for(const k of [-1,1])cyl(joint,blue,k*r*1.16,0,0,r*.89,.056).rotation.z=pi/2;
   if(i<2)links.push(cyl(scene,0xdde6ed,0,0,0,i?.129:.161,1))
  }
  cyl(wrist,grey,0,.384,0,.173,.297);cyl(wrist,blue,0,.3,0,.184,.085);
  box(wrist,black,0,.205,0,.5,.155,.36);
  const fingers=[-1,1].map(k=>box(wrist,black,0,.044,k*.317,.156,.37,.089));

  return (p,angle=0,closed=true)=>{
   stand.position.set(x+T.MathUtils.clamp((p.x-x)*.45,-.78,.78),0,z);
   const start=v(stand.position.x,1.51,z),end=p.clone().add(v(0,.602,0));
   const dir=end.clone().sub(start),reach=dir.length();dir.normalize();
   const normal=v(side,.32,.24).addScaledVector(dir,-dir.dot(v(side,.32,.24))).normalize();
   const elbow=start.clone().lerp(end,.5).addScaledVector(normal,Math.sqrt(Math.max(.02,1.55**2-(reach/2)**2)));
   const axis=dir.clone().cross(normal).normalize(),pts=[start,elbow,end];
   joints.forEach((joint,i)=>{
    joint.position.copy(pts[i]);joint.quaternion.setFromUnitVectors(v(1,0,0),axis);
    if(i===2)return;
    const link=links[i],d=pts[i+1].clone().sub(pts[i]);
    link.scale.y=d.length();link.position.copy(pts[i]).lerp(pts[i+1],.5);
    link.quaternion.setFromUnitVectors(up,d.normalize())
   });
   wrist.position.copy(p);wrist.rotation.y=angle;
   fingers.forEach((m,i)=>m.position.z=(i?1:-1)*(closed?.313:.402))
  }
 }
 const edie=robot(-5.83,-.15,-1),mary=robot(.32,-3.7,-1),rosie=robot(.51,3.47,1);
 const eFeed=feeder(-7,1.6),eJig=jig(-5.32,1.6),eBed=v(-6.06,1.44,-3.06);
 const mFeed=feeder(.33,-5.16),mJig=jig(-1.65,-3.72),mBed=v(3.87,1.44,-3.79);
 const vise=jig(-1.08,4.8,true),square=jig(1.04,4.8);
 // Batch stationary parts by geometry and material to limit draw calls on phones.
 const batches=new Map();base.updateMatrixWorld(true);
 base.traverse(m=>{
  if(!m.isMesh||m.material.transparent)return;
  const id=m.geometry.uuid+m.material.uuid;
  if(!batches.has(id))batches.set(id,[]);
  batches.get(id).push(m)
 });
 for(const meshes of batches.values()){
  const batch=new T.InstancedMesh(meshes[0].geometry,meshes[0].material,meshes.length);
  meshes.forEach((m,i)=>{batch.setMatrixAt(i,m.matrixWorld);m.removeFromParent()});scene.add(batch)
 }
 const stationA=lap*.75,stationB=lap/2-.69,homeA=.74,homeB=-.71;
 function movePallet(g,s){
  const [x,z,a]=track(s);g.position.set(x,.99,z);g.rotation.y=a;
  return v(x,1.288,z)
 }
 // One cycle is shown from empty pallets through discharge. The next blanks
 // arrive during assembly so the overlapping operations remain visible.
 function machining(t,arm,stock,next,feed,jig,bed,landing,partPos,angle,pickup,offset){
  const time=t+offset,park=lift(jig,2.1),above=lift(bed,2.02);
  const load=[[0,lift(feed,1.97)],[.9,feed],[1.29,feed],[1.89,lift(feed)],[2.58,lift(jig)],[3.05,jig],[3.43,jig],[3.96,lift(jig)],[4.89,above],[5.27,bed]];
  const path=[...load,[5.35,bed],[5.65,above],[6.35,park],[12.64,park],[13.62,above],[14,bed],[14.26,bed],[14.73,above],[15.53,lift(landing)],[16,landing],[16.29,landing],[16.94,lift(landing)],[18.5,park],[20,park],[21,lift(feed,1.97)]];
  const hand=time<=21?pose(time,path):pose(time-21,[...load,[5.35,bed],[5.65,above],[6.35,park]]);
  arm(hand,angle*step(time,14.8,15.52)*(1-step(time,16.65,17.62)),(time>=.9&&time<=5.35)||(time>=14&&time<=16.28)||(time>=21.9&&time<=26.35));
  stock.userData.cuts.visible=time>10;
  if(t<pickup){
   stock.position.copy(time<.9?feed:time<5.35?hand:time<14?bed:time<16.28?hand:partPos);
   stock.rotation.y=angle*step(time,14.8,15.52);
   if(time>=16.28)stock.rotation.y=(stock===body?A.rotation.y:B.rotation.y)-pi
  }
  next.visible=time>2.52;next.position.copy(time<21.9?feed:time<26.35?hand:bed);next.userData.cuts.visible=time>31;
 }
 const aPick=v(homeA,1.288,Z),bPick=v(homeB,1.288,Z),aStop=v(-X,1.288,0),bStop=v(.69,1.288,-Z);
 const top=vise.clone().add(v(0,.23,0)),idle=v(.68,2.23,2.92);
 const presses=[];
 for(const [i,dx,dz] of [[0,-1,-1],[1,1,-1],[2,1,1],[3,-1,1]]){
  const pt=top.clone().add(v(dx*.232,.24,dz*.135));
  presses.push([26.93+i*.4,lift(pt,1.84)],[27.12+i*.4,pt])
 }
 const assembly=[[0,idle],[19.3,idle],[20,lift(aPick)],[20.54,aPick],[20.85,aPick],[21.32,lift(aPick)],[22,lift(vise)],[22.4,vise],[22.53,vise],[22.96,lift(vise)],[23.46,lift(bPick)],[23.87,bPick],[24,bPick],[24.47,lift(bPick)],[25.06,lift(square)],[25.44,square],[25.61,square],[25.95,lift(square)],[26.35,lift(top)],[26.74,top],...presses,[28.59,lift(top,1.84)],[28.95,top],[29.2,top],[29.73,lift(top)],[30.6,lift(bin)],[31,lift(bin,1.55)],[31.28,lift(bin,1.55)],[32,idle]];
 function draw(t){
  const motion=step(t,.05,6),back=step(t,16.51,19.98);
  const a=movePallet(A,homeA+(stationA-homeA)*motion+(lap+homeA-stationA)*back);
  const b=movePallet(B,homeB+(stationB-homeB)*motion+(lap+homeB-stationB)*back);
  const mt=t>21?t-21:t;
  paprika(mt);cayenne(mt+.32);
  machining(t,edie,body,body2,eFeed,eJig,eBed,aStop,a,pi/2,20.54,0);
  machining(t,mary,lid,lid2,mFeed,mJig,mBed,bStop,b,0,23.87,.32);
  const grip=pose(t,assembly);
  rosie(grip,0,(t>=20.54&&t<=22.4)||(t>=23.87&&t<=26.74)||(t>=28.95&&t<31));
  if(t>=20.54){body.position.copy(t<22.4?grip:vise);body.rotation.y=pi}
  if(t>=23.87){
   lid.position.copy(t<26.74?grip:top);
   lid.rotation.set(pi*step(t,24.36,25.09),pi,0)
  }else lid.rotation.x=0;
  if(t>=29.2){
   lid.position.copy(t<31?grip:lift(bin,1.55-.88*Math.min(1,((t-31)/.41)**2)));
   body.position.copy(lid.position);body.position.y-=.23
  }
  if(cam.right>1)renderer.render(scene,cam)
 }
 // A fitted orthographic view keeps the whole line visible at every angle.
 let yaw=-.245,pitch=.8,plan=false,drag=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 let t=0,frame=0,last=0,onScreen=false;
 const play=find('.cell-play'),slider=find('input'),view=find('.cell-plan'),steps=[...root.querySelectorAll('[data-time]')];
 const credit=root.nextElementSibling;
 function fit(){
  const w=windowBox.clientWidth,h=windowBox.clientHeight;
  if(w<2||h<2)return;
  renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));renderer.setSize(w,h,false);
  const az=plan?0:yaw,el=plan?pi/2-.001:pitch;
  const target=v(-.74,0,0);
  cam.position.copy(target).addScaledVector(v(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)),38);
  cam.lookAt(target);cam.updateMatrixWorld();
  const ext=new T.Box3();
  function include(x,y,z){ext.expandByPoint(v(x,y,z).applyMatrix4(cam.matrixWorldInverse))}
  for(const x of [-8.4,6.92])for(const z of [-5.93,5.93]){include(x,-.31,z);include(x,.02,z)}
  for(const x of [-7.77,6.02])for(const z of [-5.32,-2.12])include(x,4.09,z);
  for(const x of [-7,4.62])include(x,2.8,5.24);
  const mid=ext.getCenter(v()),size=ext.getSize(v()),scale=1.037*Math.max(size.x/w,size.y/h);
  cam.left=mid.x-w*scale/2;cam.right=mid.x+w*scale/2;cam.top=mid.y+h*scale/2;cam.bottom=mid.y-h*scale/2;
  cam.updateProjectionMatrix();view.setAttribute('aria-pressed',String(plan));draw(t)
 }
 let active=-1;
 function render(){
  const index=steps.filter(b=>Number(b.dataset.time)<=t).length-1;
  if(index!==active){
   steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
   active=index
  }
  slider.value=t;slider.setAttribute('aria-valuetext',steps[index].textContent.slice(2)+' · '+Math.round(t/32*100)+'%');
  find('.cell-counter').textContent='0'+(index+1)+' / 04';
  draw(t)
 }
 function tick(now){
  if(last&&now-last<40){frame=requestAnimationFrame(tick);return}
  t=(t+(last?Math.min(280,now-last):0)/1000)%32;last=now;render();
  frame=requestAnimationFrame(tick)
 }
 function schedule(){
  cancelAnimationFrame(frame);last=0;
  play.textContent=playing?'Pause':'Play';
  if(playing&&onScreen&&!document.hidden&&!document.querySelector('dialog[open]'))frame=requestAnimationFrame(tick)
 }
 play.onclick=()=>{playing=!playing;schedule()};
 slider.oninput=()=>{playing=false;t=+slider.value;schedule();render()};
 steps.forEach(b=>b.onclick=()=>{t=Number(b.dataset.time);schedule();render()});
 view.onclick=()=>{plan=!plan;fit()};
 find('.cell-reset').onclick=()=>{plan=false;yaw=-.245;pitch=.8;fit()};
 function rotate(dx,dy){
  plan=false;yaw+=dx;pitch=T.MathUtils.clamp(pitch+dy,.29,1.49);fit()
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
 canvas.onpointermove=e=>{
  if(!drag)return;
  rotate((drag[0]-e.clientX)*.009,(e.clientY-drag[1])*.008);drag=[e.clientX,e.clientY]
 };
 canvas.onlostpointercapture=()=>{drag=null};
 canvas.onkeydown=e=>{
  const delta={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];
  if(delta){e.preventDefault();rotate(...delta)}
 };
 document.addEventListener('visibilitychange',schedule);
 new MutationObserver(schedule).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
 new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;schedule()}).observe(windowBox);
 const resize=new ResizeObserver(fit);
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();
  playing=false;schedule();resize.disconnect();root.classList.remove('ready');credit.hidden=true
 });
 function activate(){
  root.classList.add('ready');credit.hidden=false;
  fit();resize.observe(windowBox);render();schedule()
 }
 canvas.addEventListener('webglcontextrestored',activate);
 activate()
}
