import {clawStudy} from './claw-page.js';
import {cellPage} from './cell-page.js';
import {mkdirSync,writeFileSync} from 'node:fs';
import {projects} from './projects.js';
const email='rahulkumar314.rk@gmail.com',linkedin='https://linkedin.com/in/rahulkumar314',pdf='assets/Rahul_Kumar_Resume_MechE.pdf';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const out=(dir,data)=>{if(dir)mkdirSync(dir,{recursive:true});writeFileSync(dir+'index.html',data)};
const paths={up:'M5 19 19 5M5 5h14v14',down:'M12 4v16M5 13l7 7 7-7',back:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',box:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M8 4l9 5',rotate:'M4 10a8.5 8.5 0 1 1 2 8M4 4v6h6',menu:'M3 8h18M3 16h18',expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',mail:'M3 5h18v14H3zM4 6l8 7 8-7',move:'M10 5a8 8 0 1 0 7 1M10 2v6l-6-3'};
const icon=k=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const projectHref=p=>'projects/'+p.slug+'/';
const photo=(root,file,alt,priority=false)=>'<img '+(priority?'fetchpriority="high"':'loading="lazy" decoding="async"')+' src="'+root+'assets/photos/'+file+'.webp" alt="'+escape(alt)+'">';
const tags=tools=>'<ul class="tags">'+tools.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
// Original ME360 notebook, motion studies and fabrication photographs.
const cartFigure=(file,alt,caption)=>`<figure><button class="zoom" aria-label="Enlarge image — ${escape(alt)}"><img loading="lazy" decoding="async" src="../../assets/photos/cart-${file}" alt="${escape(alt)}">${icon('expand')}</button><figcaption>${caption}</figcaption></figure>`;
const cartStudy=`<section class="cart-study evidence">
<h2>When does the bar tip<span>?</span></h2>
<p>The bar was 12 inches tall and 1 inch wide. At the instant one edge lifts, the normal force acts half an inch from the centerline. Friction acts 6 inches below the center of mass. Balancing their moments gives a tipping acceleration of 0.5/6 × g, or <strong>32.2 in/s²</strong>.</p>
<div class="cart-plots">
${cartFigure('fbd.jpg','Hand-drawn free-body diagram of the bar and moment balance','My free-body diagram and calculation. The two moment arms set the tipping limit at one-twelfth of gravity.')}
<div>
${cartFigure('reaction.png','SolidWorks plot of edge reaction force falling through zero','The reaction at the lifting edge reaches zero about 0.92 seconds into the simulation.')}
${cartFigure('acceleration.png','Acceleration ramp with the tipping point marked','Reading the acceleration at that same instant gives 32.22 in/s², within 0.1% of the hand calculation.')}
</div></div>
<div class="cart-speed"><div><h3>Speed over a short course</h3>
<p>At 250 rpm, a 6-inch wheel covers about 18.85 inches per revolution without slipping. That works out to 78.5 in/s, close to the 79 in/s plateau in my simulation.</p>
<p>We expected the motor to turn more slowly under load. Our team chose 4-inch wheels to leave a speed margin for the physical run.</p></div>
${cartFigure('velocity.png','Simulated cart speed versus time for 6-inch wheels at 250 rpm','The 6-inch wheel simulation reaches 79 in/s within the 10-foot test distance. The timed run used 4-inch wheels.')}
</div></section>`;
// Original control arm bracket design-study figures, extracted from the October 2024 presentation.
const bracketFigure=(file,alt,caption)=>`<figure><button class="zoom" aria-label="Enlarge image — ${escape(alt)}">${photo('../../','bracket-study-'+file,alt)}${icon('expand')}</button><figcaption>${caption}</figcaption></figure>`;
const bracketStudy=`<section class="bracket-study evidence">
<h2>Design constraints &amp; loading<span>.</span></h2>
<p>Vehicle geometry fixed the attachment pattern and the distance from the upright to the spherical bearing. I used these interfaces as the starting point for the CAD model.</p>
<div class="bracket-calc"><div><h3>Vertical load calculation</h3><div class="bracket-equation">F = Gmg = 3 × 50 × 9.81</div><p>3g acceleration assumption · 50 kg supported mass · 1.5 target safety factor.</p></div><strong>1,471.5 N</strong></div>
<div class="bracket-inputs">
${bracketFigure('interface','Original side-view sketch showing the upright and spherical bearing spaced 1.5 inches apart','Interface sketch: the bearing center is 1.5 inches from the upright.')}
${bracketFigure('load','CAD bracket with red arrows illustrating vertical loading at the bearing locations','The load case applied an upward force through the bearing locations.')}
</div>
<h2>FEA-driven optimization<span>.</span></h2>
<p>The mounting-face study revealed why simply reducing thickness was not viable. All three thinner variants fell below the safety-factor target. These are the recorded results for the individual steel design iterations.</p>
<div class="bracket-sweep">
${[['015','0.15','0.54'],['010','0.10','0.40'],['005','0.05','0.11']].map(([file,t,f])=>`<article><h3>${t} in mounting face</h3><div class="bracket-fos"><strong>${f}</strong><span>Factor of safety</span></div>${bracketFigure('mount-'+file,'Von Mises stress plot for a '+t+' inch mounting face','Steel thickness study · Below the 1.5 target.')}</article>`).join('')}
</div>
<p class="bracket-note">Each plot has its own stress legend; compare the recorded safety factors rather than colors alone.</p>
<div class="bracket-final">
<div><h3>Optimized geometry</h3><p>The revised design retained a thicker mounting face and trimmed low-stress material from the two arms.</p><dl class="bracket-specs"><div><dt>Top &amp; bottom faces</dt><dd>0.18 in</dd></div><div><dt>Mounting face</dt><dd>0.215 in</dd></div><div><dt>Chamfers</dt><dd>2 × 0.05 in × 45°</dd></div><div><dt>Reported safety factor</dt><dd>≈1.5</dd></div></dl><p>The plotted maximum stress is 425.3 MPa against a 620.4 MPa yield strength (ratio ≈1.46). Results are from the steel simulation, not a physical load test.</p></div>
${bracketFigure('optimized-fea','Final optimized alloy-steel bracket von Mises stress plot with preserved color scale and yield-strength marker','Final SolidWorks stress plot. The mounting face and transitions carry much of the load.')}
</div>
<h2>Technical drawing<span>.</span></h2>
<p>The drawing communicates the mounting-hole pattern, tapered arm profile, overall dimensions and chamfer callout. Select it for an enlarged view of the original annotations.</p>
<div class="bracket-drawing">${bracketFigure('drawing','Original dimensioned technical drawing with front, side, top and isometric views of the control arm bracket','Dimensioned engineering drawing from the October 2024 design study. All drawing dimensions are in inches.')}</div>
</section>`;
// Capstone engineering illustrations and performance estimates.
const utensilFigure=(file,alt,caption)=>`<figure><button class="zoom" aria-label="Enlarge image — ${escape(alt)}"><img loading="lazy" decoding="async" src="../../assets/photos/utensil-sdr-${file}" alt="${escape(alt)}">${icon('expand')}</button><figcaption>${caption}</figcaption></figure>`;
const utensilStudy=`<section class="sdr-study evidence">
<h2>System architecture<span>.</span></h2>
<p>The capstone uses two complementary subsystems. The CAD views below show the active utensil and passive elbow brace.</p>
<div class="sdr-grid sdr-mechanical">
<article><h3>Active roll stabilization</h3>
${utensilFigure('section.webp','CAD section view of the active utensil showing the servo, battery, PCB and shaft','Section view: the servo sits near the head, the battery and PCB are supported inside the handle, and the shaft connects the actuator to the spoon head.')}
<p>A rechargeable 14500 cell powers the electronics and servo. The keyed attachment carries corrective torque, and the proposed journal gives external loads a structural path into the housing.</p></article>
<article><h3>Passive arm damping</h3>
${utensilFigure('brace.webp','CAD assembly of the passive hinged arm brace with four straps and a center rotary damper','Hinge CAD: separate forearm and upper-arm wraps transfer motion to the geared hinge.')}
<p>A TOK TD62-series bidirectional rotary damper is specified at a nominal 0.060 N·m. The hinge dissipates mechanical energy without consuming battery power. Fit, damping at realistic tremor conditions and freedom of intentional movement still need testing.</p></article>
</div>
<h2>Electrical &amp; control integration<span>.</span></h2>
<div class="sdr-grid sdr-diagrams">
${utensilFigure('power.png','Power-flow diagram showing USB supply, charger, pogo pins, battery, regulator, controller, IMU and servo','Power flow: the battery rail supplies the servo, while an AP2112K regulator supplies 3.3 V to the controller and IMU. A drop-in charging dock is proposed.')}
${utensilFigure('control.png','Information-flow diagram showing the battery, IMU, ESP32, servo feedback and LED','Information flow: IMU motion data feed the controller; the servo receives corrective position commands and returns feedback. The LED indicates device status.')}
</div>
<div class="sdr-board">
${utensilFigure('pcb.webp','3D render of the custom utensil printed circuit board','Custom PCB 3D model showing the ESP32 module, connectors and onboard components.')}
${utensilFigure('pcb-layout.png','Printed circuit board layout with antenna keep-out zone and routed traces','PCB layout showing the routed traces and antenna keep-out zone.')}
</div>
<h2>Engineering checks<span>.</span></h2>
<p>These values are preliminary design calculations and recorded component-level measurements, not integrated-system performance claims.</p>
<div class="sdr-checks">
<article><span class="sdr-value">2.24×</span><h3>Estimated torque margin</h3><p>At the nominal 3.7 V battery voltage, the estimated margin is 2.24 relative to a calculated 0.016 N·m requirement for a 45 g loaded head, 8 Hz disturbance and 5° rotational amplitude.</p></article>
<article><span class="sdr-value">2.44</span><h3>Preliminary shaft safety factor</h3><p>The proposed 5 mm-diameter 316L stainless steel shaft has a calculated factor of safety of 2.44 under a 10 N load and 4.41 under a 5 N load. These estimates depend on the final material selection and how the shaft is supported in the assembly.</p></article>
<article><span class="sdr-value">3.02 h</span><h3>Estimated runtime</h3><p>The 1,000 mAh battery calculation uses approximately 130 mA average current under a recorded simulated tremor condition (~500 mg), limited usable capacity and a 20% derating. Estimated dock recharge is 1.47 h.</p></article>
<article><span class="sdr-value">$186.58</span><h3>Estimated manufacturing cost</h3><p>$90.25 for the utensil and $96.33 for the brace. Approximately 55% of the approved $500 development budget has been allocated; costs remain provisional.</p></article>
</div>
</section>`;
function layout(dir,title,description,body,share='share',viewer=false){
 const r='../'.repeat(dir.split('/').length-1),url='https://rahulk.io/'+dir;
 const top=(key,txt)=>'<a href="'+r+'index.html#'+key+'">'+txt+'</a>';
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} · Rahul Kumar</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}"><link rel="icon" href="${r}assets/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${escape(title)} · Rahul Kumar"><meta property="og:description" content="${escape(description)}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:image" content="https://rahulk.io/assets/photos/${share}.webp">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#fafaf8">
<link rel="stylesheet" href="${r}assets/css/styles.css${dir==='projects/manufacturing-cell/'?'?v=cell-video-1':''}">
<script defer src="${r}assets/js/site.js" ${viewer?'data-viewer="'+r+'assets/js/viewer.js"':''}></script>
</head>
<body><a class="skip" href="#main">Skip to content</a>
<header><div class="wrap top">
<a class="brand" href="${r}index.html"><img width="36" height="36" alt="" src="${r}assets/favicon.svg">Rahul Kumar</a>
<button aria-label="Menu" aria-expanded="false" aria-controls="nav" class="menu">${icon('menu')}</button>
<nav aria-label="Main" id="nav">${top('work','Projects')}${top('experience','Experience')}${top('skills','Skills')}${top('contact','Contact')}<a class="bench-link" href="${r}workshop/index.html">${icon('box')} 3D Workbench</a></nav>
<a class="resume" href="${r+pdf}" download>Résumé ${icon('save')}</a>
</div></header>
<main id="main" class="wrap">${body}</main>
<footer class="wrap" id="contact"><div class="foot"><div><span class="eyebrow">Contact</span><h2>Get in touch<span>.</span></h2></div><div><a href="mailto:${email}">${email} ${icon('up')}</a><a href="${linkedin}">LinkedIn ${icon('up')}</a><a download href="${r+pdf}">Download résumé ${icon('save')}</a></div></div>
<div class="bottom"><span>© Rahul Kumar · Boston, MA</span><a href="#main">Back to top ↑</a></div></footer>
</body></html>\n`
}
function model(p,hero=false){
 const r=hero?'':'../../';
 return `<div data-model="${p.id}" class="model ${hero?'hero-model':''}">
 <div class="plot">${photo(r,p.id==='utensil'?'utensil-cad-poster':hero?'hero':p.cover,p.id==='utensil'?'Fusion CAD assembly of the self-stabilizing utensil':hero?'Illustrative control arm bracket':p.title,hero)}
 <canvas tabindex="0" role="img" aria-label="${p.id==='shelf'?'Onshape':p.id==='utensil'?'Fusion CAD':'Illustrative'} 3D model of ${p.title}. Drag or use arrow keys to rotate."></canvas>
 </div><div class="modelbar"><span class="hint">${icon('move')} Drag to rotate</span>${p.id==='bracket'?'':'<button class="assembly">Explode</button>'}<button class="reset" aria-label="Reset model view" title="Reset view">${icon('rotate')}</button></div>
 ${hero?'':p.id==='shelf'?'<span class="readout">Onshape assembly</span>':p.id==='utensil'?'<span class="readout">Fusion CAD assembly</span>':'<span class="readout">Illustrative model</span>'}</div>`
}
const metric=a=>'<dl class="metrics">'+a.map(([n,l])=>'<div><dt>'+n+'</dt><dd>'+l+'</dd></div>').join('')+'</dl>';
const card=p=>`<a class="card" href="${projectHref(p)}index.html"><div class="cover ${p.id}">${photo('',p.id==='utensil'?'utensil-cad-poster':p.cover,'')}</div><div class="meta">${p.area} ${icon('up')}</div><h3>${p.title}</h3><p>${p.result}</p></a>`;
const skills=[
 ['Design & CAD','SolidWorks, Onshape, Fusion 360, GD&T',1],
 ['Simulation','FEA, motion analysis, COMSOL',6],
 ['Manufacturing','HSMWorks, CNC milling, 3D printing, DFM',3],
 ['Mechatronics','ESP32, Arduino, IMUs, motor control',0],
 ['Automation','UR5 robots, BUMES, Python, CAM',2],
 ['Quality & validation','Root cause analysis, SPC, test fixtures',-1]];
const home=`<section class="hero"><div class="intro">
<div class="identity">${photo('','headshot','Rahul Kumar',true)}<div><div class="eyebrow"> Mechanical engineering</div>
<h1>Rahul Kumar<span>.</span></h1></div></div>
<p>I design, build, and test mechanical systems, from assistive devices to automated production lines.</p>
<p class="school">Boston University ’27 <b>·</b> Manufacturing Engineering</p>
<div class="actions"><a class="button primary" href="#work">View projects ${icon('down')}</a><a class="button" href="#contact">Get in touch ${icon('up')}</a></div></div>
<figure class="featured">${model(projects[0],true)}<figcaption><a href="${projectHref(projects[0])}index.html">Self-stabilizing utensil ${icon('up')}</a> <span>Senior capstone · Fusion 360 assembly</span></figcaption></figure></section>
${metric([['69%','Less rotational spillage in V1 testing'],['30%','Lighter control arm bracket'],['250+','Returns analyzed at SharkNinja']])}
<section id="work" class="section"><div class="sectionhead"><h2>Selected projects<span>.</span></h2><a href="workshop/index.html">${icon('box')} Explore in 3D ${icon('up')}</a></div>
<div class="grid">${projects.map(card).join('')}</div></section>
<section class="section bio" id="experience"><div><h2>Experience<span>.</span></h2>
<div class="profile"><div><strong>Boston University</strong><p>B.S. in Mechanical Engineering<br>Manufacturing concentration<br>Expected May 2027</p></div></div>
<a class="inline" href="${pdf}">Read full résumé ${icon('up')}</a></div>
<div class="roles">
<article><div class="meta">Jun – Aug 2026 · Needham, MA</div><h3>SharkNinja</h3><strong>CORE Quality Engineering Intern</strong>
<p>I analyzed 250+ returned products across 10 SKUs and built a dashboard to track 38 failure modes. I also built a wind-load test rig and worked with manufacturing teams on more than 10 production-line improvements.</p></article>
<article><div class="meta">Jun – Aug 2025 · Marshfield, MA</div><h3>Eversource</h3><strong>LNG Engineering Intern</strong>
<p>I checked installations against piping and instrumentation diagrams, flagged discrepancies for design corrections, and managed equipment tagging and inspections at a new LNG facility.</p></article></div></section>
<section class="section" id="skills"><h2>Technical skills<span>.</span></h2><div class="skills">${skills.map(([skill,tools,i])=>`<article><h3>${skill}</h3><p>${tools}</p><a class="inline" href="${i===-1?'#experience':projectHref(projects[i])+'index.html'}">${i===-1?'SharkNinja':projects[i].title} ${icon('right')}</a></article>`).join('')}</div></section>`;
out('',layout('','Mechanical Engineering Portfolio','Mechanical engineering at Boston University. Explore Rahul Kumar’s prototypes, manufacturing projects and internships at SharkNinja and Eversource.',home,'share',true));
for(let [i,p] of projects.entries()){
 const dir=projectHref(p),next=projects[(i+1)%projects.length];
 const content=`<article class="study"><a class="back inline" href="../../index.html#work">${icon('back')} All projects</a>
 <div class="heading"><div><div class="eyebrow">${p.status}</div><h1>${p.title}<span>.</span></h1><p>${p.summary}</p>${tags(p.tools)}</div>
 ${photo('../../',p.cover,p.photos.find(f=>f[0]===p.cover)?.[1]||'Illustrative thermal geometry with incoming flow',true)}</div>
 ${metric(p.stats)}
 ${p.id==='cell'?cellPage(p,{photo,icon,escape}):`<section class="mechanism"><div class="sticky">${model(p)}<p class="caption">${p.id==='shelf'?'HPC shelf · Original Onshape assembly with illustrative exploded motion.':p.id==='utensil'?'Fusion 360 assembly (v44). Rotate to inspect or explode to reveal the internal components. Separation motion is illustrative.':p.id==='bracket'?'Illustrative 3D study · Bracket geometry is schematic.':'Illustrative 3D study · Geometry and motion are schematic.'}</p></div>
 <div class="story"><section><h2>My role</h2><p>${p.role}</p></section><section><h2>Design brief</h2><p>${p.brief}</p></section>
 ${p.process.map(([k,v])=>'<section><h3>'+k+'</h3><p>'+v+'</p></section>').join('')}</div></section>
 ${p.id==='cart'?cartStudy:p.id==='utensil'?utensilStudy:p.id==='bracket'?bracketStudy:''}
 ${p.id==='claw'?clawStudy({photo,icon,escape}):p.photos.length?`<section class="evidence"><h2>${p.id==='cart'?'Building the cart':'Project gallery'}<span>.</span></h2><div class="gallery">${p.buildPhotos?.map(args=>cartFigure(...args)).join('')||''}${p.photos.map(([name,alt])=>`<figure><button class="zoom" aria-label="Enlarge image — ${escape(alt)}">${photo('../../',name,alt)}${icon('expand')}</button><figcaption>${alt}</figcaption></figure>`).join('')}</div>
 ${p.document?`<a class="button" href="../../assets/${p.document[0]}">${p.document[1]} (PDF) ${icon('up')}</a>`:''}${(p.links||[]).map(([label,url])=>`<a class="button" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${icon('up')}</a>`).join(' ')}</section>`:''}
 <div class="outcomes"><section><h2>Results</h2><p>${p.outcome}</p></section><section><h2>What I learned</h2>${[p.lesson].flat().map(paragraph=>'<p>'+paragraph+'</p>').join('')}</section></div>
 ${p.pending?'<aside class="note">'+p.pending+'</aside>':''}`}
 <a href="../../${projectHref(next)}index.html" class="next"><span class="eyebrow">Next project</span><strong>${next.title} ${icon('right')}</strong></a>
 </article><dialog aria-label="Expanded project photo"><button aria-label="Close enlarged image">×</button><img alt=""><p></p></dialog>`;
 out(dir,layout(dir,p.title,p.summary,p.id==='claw'?content.replace(/^ +$/gm,''):content,p.cover,true))
}
const workshop=`<section class="shop"><a class="inline back" href="../index.html#work">${icon('back')} All projects</a><h1>3D workbench<span>.</span></h1><p>Select a model to inspect it, or jump to a case study below.</p>
<div class="table" data-model="workshop" tabindex="0" role="region" aria-label="Interactive workbench"><canvas aria-label="Workbench with seven selectable engineering studies" role="img"></canvas>
<div class="pins">${projects.map(p=>`<button class="pin" data-item="${p.id}" data-href="../${projectHref(p)}index.html" data-desc="${escape(p.result)}">${p.short}</button>`).join('')}</div>
<div hidden class="work-info"><button class="all">← Workbench</button><a href="../index.html#work">View project</a><p></p></div></div>
<p class="caption">The hygiene station and self-stabilizing utensil use the original Onshape and Fusion CAD assemblies. Other models are simplified illustrations. See the case studies for actual hardware and test results.</p>
<div class="bench-list">${projects.map(p=>`<a href="../${projectHref(p)}index.html">${p.title} ${icon('up')}</a>`).join('')}</div></section>`;
out('workshop/',layout('workshop/','3D workbench','Explore seven mechanical engineering projects as interactive 3D models.',workshop,'share',true));
