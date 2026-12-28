import {startCell} from './cell.js';
import * as T from 'three';
import {builders,explode,studio,bench} from './models.js';
const el=document.querySelector('[data-model]');
const motion=matchMedia('(prefers-reduced-motion:reduce)');
function init(){
 const id=el.dataset.model,isBench=id==='workshop',hero=el.classList.contains('hero-model'),canExplode=id!=='bracket';
 const canvas=el.querySelector('canvas'), ctl=el.querySelector('.assembly'), reset=el.querySelector('.reset');
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setClearColor(0xffffff,0);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.01,100);
 scene.environment=studio();scene.environmentIntensity=1.07;
 const sun=new T.DirectionalLight(0xfff5e7,1.9);sun.position.set(-4,7,6);scene.add(sun);
 const rim=new T.DirectionalLight(0xd3e5ff,2.1);rim.position.set(6,3,-3);scene.add(rim);
 scene.add(new T.HemisphereLight(0xf8fcff,0x8c9eaa,.78));
 const world=new T.Group(),part=new T.Group();world.add(part);scene.add(world);
 let yaw=0,pitch=0,amount=hero&&canExplode&&id!=='utensil'?1:0,goal=amount,active=false,manual=hero;
 let look=new T.Vector3(),zoom=1,objects=[],focused=null;
 if(isBench){
  bench(world);
  const positions=[[-4.62,-1.25],[-1.55,-1.25],[1.55,-1.25],[4.62,-1.25],[-3.61,1.52],[0,1.52],[3.61,1.52]];
  el.querySelectorAll('.pin').forEach((btn,i)=>{
   let model=new T.Group(),base=new T.Group();builders[btn.dataset.item](model);base.add(model);world.add(base);
   const b=new T.Box3().setFromObject(model),v=b.getSize(new T.Vector3()),k=Math.min(2.32/v.x,2.15/v.y,1.91/v.z);
   model.position.sub(b.getCenter(new T.Vector3()));base.scale.setScalar(k);base.position.set(positions[i][0],-1.09+v.y*k/2,positions[i][1]);
   const entry={btn,model,base,height:v.y*k,restY:base.position.y,lift:btn.dataset.item==='shelf'?.24*k:0};objects.push(entry);
   btn.onclick=()=>choose(entry);
  });
  camera.position.set(3.8,10.2,15);camera.lookAt(0,-1.15,0);
  // Intersect the actual mesh under the pointer, while leaving labels keyboard accessible.
  const ray=new T.Raycaster();
  function pick(event){
   const r=canvas.getBoundingClientRect();
   ray.setFromCamera(new T.Vector2(2*(event.clientX-r.left)/r.width-1,1-2*(event.clientY-r.top)/r.height),camera);
   return objects.find(obj=>ray.intersectObject(obj.base,true).length);
  }
  canvas.addEventListener('pointermove',event=>{canvas.style.cursor=!focused&&pick(event)?'pointer':'default'});
  canvas.addEventListener('click',event=>{if(focused)return;const obj=pick(event);if(obj)choose(obj)});
  
 }else{
  builders[id](part);if(id==="shelf"){part.scale.setScalar(2.41);part.position.set(.14,-.18,0)}camera.position.z=14;
 }
 function choose(item){
  const previous=focused;focused=item; active=true;start=performance.now();from=zoom;origin.copy(look);
  el.classList.toggle('focus',!!item);
  el.querySelector('.work-info').hidden=!item;
  if(item){let b=item.btn,link=el.querySelector('.work-info a');link.href=b.dataset.href;link.innerText=b.innerText+' →';el.querySelector('.work-info p').innerText=b.dataset.desc;el.querySelector('.all').focus()}
  else previous?.btn.focus({preventScroll:true});
  render();
 }
 let lastDraw=0,frame=0,ready=false,start=0,origin=new T.Vector3(),from=1;
 function render(){if(!frame)frame=requestAnimationFrame(draw)}
 function draw(now){
  frame=0;
  if(isBench){
   if(active){
    let t=motion.matches?1:Math.min((now-start)/780,1);t=t*t*(3-2*t);
    zoom=T.MathUtils.lerp(from,focused?2.5:1,t);const target=focused?focused.base.position.clone():new T.Vector3();
    if(focused)target.y=focused.restY+focused.lift;
    look.copy(origin).lerp(target,t);
    camera.position.set(3.8,10.2,15).add(look);camera.lookAt(look.x,look.y-1.15*(1-(zoom-1)/1.5),look.z);
    for(const obj of objects){
     const progress=obj===focused?(zoom-1)/1.5:0;
     obj.base.visible=!focused||obj===focused||zoom<1.65;
     obj.base.position.y=obj.restY+obj.lift*progress;
     explode(obj.model,progress);
    }
    if(t<1)render();else active=false;
   }
   camera.zoom=zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld();
   for(const obj of objects){
    const pt=obj.base.position.clone();pt.y=-1.15;pt.z+=.95;pt.project(camera);
    obj.btn.style.left=(pt.x+1)*50+'%';obj.btn.style.top=(1-pt.y)*50+'%';
   }
  }else{
   const elapsed=lastDraw?now-lastDraw:0;
   const blend=id==='shelf'?1-Math.exp(-elapsed/115):.155;
   amount=motion.matches?goal:amount+(goal-amount)*blend;
   lastDraw=now;
   if(Math.abs(amount-goal)>.002)render();else {amount=goal;lastDraw=0;}
   explode(part,amount);world.rotation.set(pitch,yaw,0,'YXZ');
   if(ctl)ctl.textContent=goal>.5?'Assemble':'Explode';
   if(!hero&&canExplode)el.querySelector('.readout').textContent=Math.round(amount*100)+'% exploded';
  }
  renderer.render(scene,camera);
  if(!ready){el.classList.add('ready');ready=true}
 }
 function resize(){
  let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);let ratio=w/h,H=isBench?Math.max(9.85,15.6/ratio):id==='bracket'?Math.max(hero?5.85:6.45,6.1/ratio):id==='utensil'?Math.max(3.4,6.25/ratio):Math.max(5.45,6.9/ratio);
  camera.top=H/2;camera.bottom=-H/2;camera.left=-H*ratio/2;camera.right=H*ratio/2;
  camera.updateProjectionMatrix();render()
 }
 if(isBench){el.querySelector('.all').onclick=()=>choose(null);window.addEventListener('keydown',e=>{if(e.key==='Escape'&&focused)choose(null)})}
 else{
  let drag=null;
  canvas.onpointerdown=e=>{if(e.button!==0)return;drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=Math.max(-1.4,Math.min(1.4,drag[3]+(e.clientY-drag[1])*.01));render()};
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;pitch+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;render()}};
  if(ctl)ctl.onclick=()=>{goal=goal>.5?0:1;manual=true;render()};
  reset.onclick=()=>{yaw=pitch=0;goal=hero&&canExplode&&id!=='utensil'?1:0;manual=hero;render()};
  if(!hero&&canExplode)window.addEventListener('scroll',()=>{
   if(manual||motion.matches)return;
   const r=document.querySelector('.mechanism').getBoundingClientRect();
   goal=T.MathUtils.clamp((innerHeight*.52-r.top)/r.height*1.45,0,1);render()
  },{passive:true});
 }
 canvas.addEventListener('webglcontextlost',()=>el.classList.remove('ready'));
 new ResizeObserver(resize).observe(canvas);resize();
}
function startViewer(){try{if(el.dataset.model==='cell')return startCell(el);init()}catch(error){console.warn('Using static project imagery.',error)}}
if(el){
 const src=document.currentScript.src;
 const load=name=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=new URL(name,src).href;script.onload=resolve;script.onerror=reject;document.body.appendChild(script)});
 const id=el.dataset.model, jobs=[];
 if(['shelf','workshop'].includes(id))jobs.push(load('shelf-cad.js'));
 if(['utensil','workshop'].includes(id))jobs.push(load('utensil-cad.js').then(()=>Promise.all(window.utensilCADParts.map(load))));
 Promise.all(jobs).then(startViewer).catch(error=>console.warn('Using static project imagery.',error));
}
