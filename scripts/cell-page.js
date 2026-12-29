export function cellPage(p,{photo,icon,escape}){
 const figure=(id,alt,caption)=>`<figure><button class="zoom" aria-label="Enlarge image — ${escape(alt)}">${photo('../../',id,alt)}${icon('expand')}</button><figcaption>${caption}</figcaption></figure>`;
 const phases=[
   [0,'Load & square','Edie and Mary pick blocks from gravity feeders, square them in fixtures and load the mills. Two empty pallets travel from Rosie to the machining stations.'],
   [6,'Machine in parallel','Paprika mills the rails into the thicker block while Cayenne cuts the matching slots into the lid. Both mills cut the channels from above.'],
   [13,'Return both halves','Mary places the lid on pallet B and Edie places the body on pallet A. The pallets stay on the conveyor, saving two trips to storage. The body reaches Rosie first.'],
   [20,'Flip, press & release','Rosie seats the body in a vise, flips and squares the lid, then presses near the corners. She carries the assembled roller to the bin as the next pair starts machining.']
 ];
 return `<div class="cell-study">
 <section class="cell-section">
 <div class="cell-intro"><div><div class="eyebrow">Inside the lab</div><h2>From stock to assembly<span>.</span></h2></div><p>${p.role}</p></div>
 <div class="cell-demo" data-model="cell">
 <div class="cell-stage">
 <div class="cell-controls cell-top"><div class="cell-key"><span>Body · A</span><span>Lid · B</span></div><button class="cell-plan" aria-pressed="false">Top view</button><button class="cell-reset" aria-label="Reset camera" title="Reset camera">${icon('rotate')}</button></div>
 <div class="cell-window">${photo('../../','mfgcell-tool','The finished roller with two clay animals.')}<canvas tabindex="0" aria-label="3D animation of two milling stations and one assembly robot. Drag or use arrow keys to rotate." role="img"></canvas></div>
 <div class="cell-controls cell-bottom"><button class="cell-play">Play</button><input type="range" min="0" max="32" step="0.05" value="0" aria-label="Position in assembly animation"><span class="cell-counter"></span></div>
 </div>
 <div class="cell-steps">${phases.map(([time,name,desc],i)=>`<div><button data-time="${time}" aria-pressed="false"><span>0${i+1}</span>${name}</button><p>${desc}</p></div>`).join('')}</div>
 </div>
 <p class="cell-credit" hidden>Interactive reconstruction of one cycle. Drag to rotate or select a step to jump to it. Positions and timing are illustrative. The colors distinguish the two white HDPE parts.</p>
 <section class="cell-recording" aria-labelledby="cell-video-heading">
 <div class="cell-video-header"><h2 id="cell-video-heading">Production in action<span>.</span></h2><span class="eyebrow">1 min 57 sec · Lab footage</span></div>
 <p>Watch the two mills machine the parts in parallel, then follow the pallets to Rosie as she flips the lid, seats it on the body and transfers the finished roller to the bin. The footage combines time-lapse machining with real-time assembly.</p>
 <figure class="cell-video" data-production-video>
 <div class="cell-video-player">
 <video playsinline preload="none" width="1600" height="900" poster="../../assets/photos/cell-video-poster.webp" aria-label="Clay Play Today — automated manufacturing process" data-playlist="../../assets/video/clay/index.m3u8"></video>
 <button type="button" class="cell-video-start" aria-label="Play the production video"><span aria-hidden="true">▶</span> Play production video</button>
 <p class="cell-video-status" role="status" hidden></p>
 </div>
 <noscript><p>Enable JavaScript to watch the production video.</p></noscript>
 <figcaption>Our team's ME345 production video, showing Clay Play Today being machined and assembled in the automated laboratory.</figcaption>
 </figure>
 <script defer src="../../assets/js/cell-video.js"></script>
 </section>
 <div class="cell-pair cell-brief"><div><h3>Three programs, two pallets</h3><p>Our team of six ran three programs concurrently in BUMES, the lab’s manufacturing execution system. Edie at Station 4 and Mary at Station 3 each controlled a mill. Rosie at Station 1 managed both the conveyor and assembly.</p><p>Once we set up the stock and pallets, the cell ran unattended. Sending the pallets out during machining let the robots unload directly onto them. The mills could start the next pair while Rosie finished the previous tool.</p></div>
 ${figure('cell-gripper','UR5 wrist with a parallel gripper and black fingers','The two blanks differ in thickness, but both have the same 3 × 2 in footprint.')}</div>
 </section>
 <section class="cell-section">
 <div class="eyebrow">Product design</div><h2>Clay Play Today<span>.</span></h2>
 <p class="cell-lead">Rolling a small ball of clay between your palms takes fine motor control. We designed a roller that guides a back-and-forth motion instead. A 1-inch channel forms an animal’s head. Three ¼-inch channels make the ears and nose.</p>
 <div class="cell-pair cell-product">
 ${figure('cell-use','Hands sliding the two halves of the clay roller with orange clay between them','The rails keep the lid moving along the channels as the user rolls the clay.')}
 ${figure('cell-animals','Two clay animal faces with spherical ears and noses','Four spheres give each face its shape. Changing the colors and placement gives it a different expression.')}
 </div>
 <div class="cell-pair cell-brief">
 <div><h3>One lid, two fits</h3><p>On our first two prototypes the rails missed the slots. The third fit, but it took too much force to slide. We needed a loose fit for play and a snug fit so the halves would stay together when Rosie dropped the tool into the bin.</p>
 <p>We made the rails and slots different widths. For play, the 0.1275 in rail runs in the 0.140 in slot, leaving <strong>0.0125 in</strong> of total clearance. Turn the lid end-for-end and that rail enters the 0.130 in slot. Clearance drops to <strong>0.0025 in</strong> for handling.</p></div>
 ${figure('cell-fit','Sections through the wide rail in the sliding and handling orientations','A 180° turn changes the clearance by a factor of five. The 0.125 in slot depth leaves 0.005 in above each rail tip.')}
 </div>
 <div class="cell-pair cell-compare">
 ${figure('cell-prototype','The first prototype with misaligned guide features circled in red','Early prototype. The offset prevented the halves from seating.')}
 ${figure('cell-halves','Fusion models showing the rails on the body and slots on the lid','Final geometry. The assembled high-density polyethylene (HDPE) tool measures 3 × 2 × 1.5 in.')}
 </div>
 <div class="cell-detail"><h3>How much misalignment could the rails tolerate?</h3><p>I added the worst-case errors from milling (0.0005 in), robot positioning (0.009 in) and stock variation (0.010 in) for each half. Across both halves, that gave a possible <strong>0.039 in offset</strong>. The 0.030 in chamfers on the rail and slot gave about <strong>0.061 in per side</strong> at entry. That helped the rail find the slot. The vise and squaring fixture still had to align the parts for the much tighter final fit.</p></div>
 </section>
 <section class="cell-section">
 <div class="eyebrow">Machining strategy</div><h2>One setup per half<span>.</span></h2>
 <p class="cell-lead">Laying each block flat kept the cutter clear of the vise jaws and eliminated a second robot setup. A ¼-inch ball end mill cut each small channel in one straight pass. For the large channel, we switched to a Flow toolpath with a 0.0625 in stepover to smooth ridges along the rolling surface.</p>
 <div class="cell-pair cell-cam">
 ${figure('cell-body','Eight Fusion CAM operations on the bottom half in a vise','<strong>Body · Paprika</strong>Eight operations with four cutters. The 1 in stock left enough material to form the raised rails. A spot drill chamfered their edges.')}
 ${figure('cell-lid','Seven Fusion CAM operations on the slotted top half','<strong>Lid · Cayenne</strong>Seven operations with five cutters. Two passes with the same ⅛-inch flat end mill cut each slot in the ¾ in stock. Adjusting the spacing set the width.')}
 </div>
 </section>
 <section class="cell-section">
 <div class="eyebrow">Production analysis</div><h2>What set the pace<span>?</span></h2>
 <p class="cell-lead">We made <strong>four tools in 37 minutes 52 seconds</strong>, averaging 6.34 tools per hour from an empty line. I mapped the tasks onto a shared timeline. Since the mills ran in parallel, the slower machining station set the limit.</p>
 <div class="cell-pair cell-data"><div class="cell-bars">
 <h3>Station time per tool</h3>
 ${[['Edie · Body',491.999],['Mary · Lid',483.652],['Rosie · Assembly',106.87]].map(([name,time])=>`<div><span>${name}</span><b>${time.toFixed(2)} s</b><i style="width:${time/491.999*100}%"></i></div>`).join('')}
 <p>Each mill time includes loading, cutting and unloading. Assembly includes squaring the body and seating the lid.</p></div>
 <div><h3>One tool every 8.2 minutes</h3><p>Edie’s station took 492 seconds per body, including 439 seconds of cutting. That gives a theoretical ceiling of <strong>7.32 tools per hour</strong>. The lid finished just 8.35 seconds sooner. Speeding up Rosie alone would leave both mills on the same schedule.</p><p>Our run reached 86.6% of that ceiling. Starting with an empty conveyor, changing tools and waiting for equipment to become available all added time.</p></div></div>
 ${figure('cell-routing','Process routing diagram with parallel lid and body paths converging at Rosie’s assembly station','I used the routing and scheduling tables to compare work in process. The schedule averaged 2.26 units in progress, close to the model’s estimate of 2.43.')}
 <div class="cell-detail"><h3>Estimated cost at capacity</h3><p>Using our course rates, 10.5 cubic inches of stock cost $4.41. At 7.32 tools per hour, the $36.09 hourly equipment cost added $4.93 per tool. That put materials and machine time at <strong>$9.34 per tool</strong>.</p></div>
 </section>
 <section class="cell-pair cell-section cell-final">
 ${figure('mfgcell-tool','Finished white roller with two clay animal faces on top','The finished roller and two examples made with it.')}
 <div><h2>Checking the fit<span>.</span></h2><p>All four tools stayed together when Rosie released them into the bin. After we turned each lid around, all four sat flush and slid freely. That small run gave us a first check of both fits.</p>
 <h3>What I’d test next</h3><p>I’d have Edie and Mary square the next blanks while the mills are cutting, then time consecutive tools to see how much that reduces the gap between cuts. We also saw burrs after adding fillets and chamfers, so I’d test feed and spindle speed changes against the force needed to slide the lid.</p></div>
 </section></div>`
}
