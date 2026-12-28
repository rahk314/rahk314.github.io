// Content source. Keep project IDs stable. Each role describes the scope shown in the existing portfolio.
// Fields marked pending are intentionally visible until the corresponding evidence is added.
export const projects=[
{
 id:'utensil',slug:'self-stabilizing-utensil',title:'Self-stabilizing utensil',short:'Utensil',area:'Mechatronics',status:'Senior capstone · In development',
 cover:'utensil-v2',summary:'A spoon that rotates about its shaft to compensate for hand tremors.',
 result:'69% less rotational spillage in V1 tests',role:'I designed the ergonomic handle and battery compartment, prototyped the mechanism, and helped evaluate the first build. The senior capstone expands that work with a team.',
 tools:['Fusion 360','Onshape','3D printing','IMU','Servo control'],
 stats:[['69.23%','Less spillage under rotational motion · V1'],['30','Prototype trials · V1'],['$59.54','Bill of materials · V1']],
 brief:'Keep the spoon bowl level as the handle rolls. The actuator rotates the head around a single axis, so it can address rotation much more directly than horizontal translation.',
 process:[['Isolate the motion','An inertial measurement unit measures handle motion. The controller commands a servo to turn the spoon head in the opposing direction. The 4–9 Hz range is a design target for the capstone.'],['Trade torque for response speed','The first servo had enough torque, but responded too slowly. The team chose a faster servo and moved from an Arduino Nano to an ESP32-S3 for the second prototype.'],['Design around the hand','A smaller electronics package makes room for a slimmer printed housing. The next iteration explores a removable utensil head for cleaning, with a connecting rod to transmit rotation.']],
 outcome:'Across the original 30 trials, V1 reduced spillage by 69.23% during rotational motion and 15.15% during horizontal motion. The prototype weighed under 200 g. These results apply to V1 only.',
 lesson:'The difference between the two test conditions shows what one axis can correct. The next test should compare handle angle, spoon angle and spillage under the same repeatable inputs across both builds.',
 photos:[['utensil-v1-interior','The first housing opened to show the Arduino, sensor wiring and battery pack.'],['utensil-v1-final','The assembled first prototype with a deep spoon bowl.'],['utensil-v2','The slimmer second prototype with a printed spoon head.']],
 pending:'V2 test results, dimensioned part drawings and a verified assembly video are pending review.'
},
{
 id:'bracket',slug:'control-arm-bracket',title:'Control arm bracket',short:'Bracket',area:'Mechanical design',status:'Terrier Motorsports · Complete',
 cover:'bracket-final',summary:'A machined aluminum suspension bracket designed around load, mass and cost constraints.',
 result:'30% lighter · Under $18 per bracket',role:'I developed the CAD model, compared materials and geometry using finite element analysis, and prepared toolpaths for machining.',
 tools:['SolidWorks','FEA','HSMWorks','CNC milling'],
 stats:[['30%','Mass reduction'],['10','FEA iterations across three materials'],['<$18','Cost per bracket']],
 brief:'Fit the wheel assembly mounting points, accommodate a vertical design load above 2 kN, and target a factor of safety of 1.5. The design also needed to be economical to machine.',
 process:[['Locate the interfaces','The wheel assembly defined the bolt pattern and available space. I kept these interfaces fixed as the profile evolved.'],['Compare load paths','I ran ten FEA iterations across three material options. Comparing the stress distributions helped identify where the bracket could lose mass while keeping material around the bolt holes.'],['Machine the final shape','I created HSMWorks toolpaths for CNC milling and completed the aluminum part with manual mill operations. The round ends remove material from the original rectangular profile.']],
 outcome:'The project reported a 30% weight reduction and a unit cost below $18. The vertical load rating comes from analysis. A physical proof-load test has not been documented here.',
 lesson:'Load capacity and manufacturability belong in the same design review. A comparison of baseline and final mass, fixtures and FEA constraints would make the next iteration easier to audit.',
 photos:[['bracket-cad','Initial SolidWorks model showing the mounting pattern and rectangular arms.'],['bracket-fea','SolidWorks von Mises stress plot for a simulated load case.'],['bracket-final','Finished aluminum component after CNC and manual milling.']],
 pending:'The interactive model uses illustrative fasteners and proportions. The photographs and CAD images show the actual project.'
},
{
 id:'cell',slug:'manufacturing-cell',title:'Automated manufacturing cell',short:'Robot cell',area:'Automation',status:'ME345 · Fall 2026',
 cover:'mfgcell-cell',summary:'Three robots and two CNC mills produce and assemble a two-part clay shaping tool.',
 result:'Parallel machining · Robotic assembly',role:'I worked on programming and coordinating the cell, then analyzed the production sequence, cycle time and work in process using our team’s run data.',
 tools:['Python','BUMES','UR5','CAM','Haas Mini Mill'],
 stats:[['3','UR5 robotic stations'],['2','Parallel milling operations'],['1','Top setup per part']],
 brief:'The team designed a tool for children who find it difficult to roll consistent clay spheres. A pair of HDPE halves forms four channels. A robot has to align the halves without a person correcting their position.',
 process:[['Simplify the setup','The first drilling approach put features close to the vise jaws. Moving the cuts to a single top setup for each half reduced handling and improved access.'],['Match geometry to tooling','Sizing the small channels around a quarter-inch ball end mill allowed a single pass. A Flow toolpath with a 0.0625-inch step-over smoothed ridges left by the Parallel strategy.'],['Coordinate the cell','Edie and Mary machine the pin and slot halves in parallel. The transport loop carries both parts to Rosie for assembly. I used resource timelines and work-in-process records to examine the time between cycles.']],
 outcome:'The team produced an interlocking tool that rolls one large and three small spheres. The routing below shows how the two machining operations feed a common assembly station.',
 lesson:'Staging the next blank before the cut finishes could shorten idle time between milling cycles. Confirm the benefit by timing consecutive completed units after the cell reaches steady operation.',
 photos:[['mfgcell-cell','A UR5 robot on its linear slide next to the Haas Mini Mill.'],['mfgcell-tool','The assembled HDPE tool and clay animals made from the rolled spheres.']],
 pending:'Final run count, steady-state cycle time, utilization and the measured WIP chart still need verification.'
},
{
 id:'shelf',slug:'hygiene-product-station',title:'Hygiene product station',short:'Station',area:'Design for manufacture',status:'HerPower Collective · Installed',
 cover:'shelf-final',summary:'I designed a mobile cabinet for a school in Nepal so staff could rearrange compartments as the sizes and mix of menstrual products changed.',
 result:'Stored over 150 hygiene products',role:'As the mechanical engineer on HerPower Collective’s team, I modeled the cabinet in Onshape and prepared an 18-page illustrated guide for the carpenter. Teammates in Nepal gathered site measurements, coordinated fabrication and delivered the finished unit.',
 tools:['Onshape','DFM','Fabrication drawings'],
 stats:[['150+','Hygiene products stored'],['18','Pages of drawings and instructions'],['Nepal','Built and delivered locally']],
 brief:'The school needed a place to organize products for everyday use and keep bulk supplies secure. I asked the team for photos and measurements of the space, including nearby doors, outlets and any uneven flooring.',
 process:[['Make room for different products','Fixed bins would have forced us to predict package sizes. I designed removable dividers that slide into grooves along the upper compartment. Staff can move a divider to widen one section or take it out entirely. Sliding doors below keep reserve stock separate.'],['Decide which dimensions matter','Local carpenters warned that matching every interior dimension would add time and cost. I kept the minimum depth of the upper compartment so packages would fit, but let the carpenter adjust groove spacing and width as long as the dividers slid smoothly.'],['Specify how the hardware should work','I specified locking casters so staff could move the cabinet and secure it in place. The lid and sliding doors needed locks, and the lid needed to stay open without falling shut. The carpenter could choose locally available hardware that met those requirements.']],
 outcome:'The finished cabinet stored over 150 hygiene products. A local carpenter built it with a Formica finish, and in February 2026 our team delivered it to the nurse’s office at the school in Nepal.',
 lesson:[
  'Working remotely with the team in Nepal taught me to use drawings as a common language. When a language barrier made a detail hard to explain, we could refer to the same illustration and discuss how the part should move.',
  'While writing the 18-page build guide, I tried to imagine what the carpenter would need at the workbench. I used illustrations to show how the pieces fit together and key dimensions to guide the cuts. I learned to distinguish a critical dimension from a suggested starting point.',
  'I thought through how the carpenter would build each part as I modeled it. For example, the packages set the minimum shelf depth, but the locally available divider material determined how wide to cut the grooves. Leaving that choice to the carpenter made the design easier to build.'
 ],
 photos:[['shelf-cad','Onshape model with compartment layout and door hardware.'],['shelf-final','The completed station installed at the school in Nepal.']],
 document:['HPC_Menstrual_Corner_Shelf_Carpenter_Documentation.pdf','Open fabrication guide']
},
{
 id:'cart',slug:'balancing-beam-cart',title:'Balancing beam cart',short:'Beam cart',area:'Motion analysis',status:'ME360 · Complete',
 cover:'beam-cart-final',summary:'A motorized cart carries a freestanding aluminum bar out and back without tipping.',
 result:'18 ft in 18.82 s · No tipping',role:'I analyzed the tipping limit, checked it in SolidWorks and worked with my team to select wheel size and test the completed cart.',
 tools:['SolidWorks Motion','Laser cutting','3D printing','Arduino'],
 stats:[['18 ft','Round trip'],['18.82 s','Measured run time'],['32.2 in/s²','Calculated tipping threshold']],
 brief:'Move a one-foot vertical bar as quickly as possible over a variable out-and-back course. The bar can only rest on its base. No glue, fasteners or lateral supports may hold it upright.',
 process:[['Predict tipping','A free-body diagram gave a limiting acceleration of 32.2 in/s². At this threshold the reaction at one edge of the bar falls to zero.'],['Check the model','The SolidWorks motion study gave a zero edge reaction near 32.22 in/s². That close agreement made acceleration a useful design constraint for the drive system.'],['Build and iterate','We compared 3, 4, 5 and 6-inch wheels, choosing 4 inches for a velocity margin. Printed brackets, rubber tread and axle spacers addressed twisting, traction and wheel retention on the laser-cut platform.']],
 outcome:'The cart travelled nine feet in each direction in 18.82 seconds. The bar stayed upright through acceleration, braking and reversal.',
 lesson:'The calculation set the acceleration limit. Track testing exposed a different issue when wheels loosened on the axles, prompting a change to wheel retention and spacing.',
 photos:[['beam-cart-final','Completed cart with the bar supported at its base, printed wheels and onboard electronics.']]
},
{
 id:'claw',slug:'claw-machine',title:'Claw machine',short:'Claw',area:'Electromechanical design',status:'ME360 · Complete',
 cover:'claw-final',summary:'A joystick-operated gantry lowers a geared gripper into a laser-cut cabinet.',
 result:'X/Y motion · Stepper lift · Servo grip',role:'I worked on the mechanical layout and axis simulation, then integrated and tested the motion system with my team.',
 tools:['SolidWorks','Stepper drive','Laser cutting','Servo control'],
 stats:[['2','Horizontal stages'],['1','Stepper-driven lift'],['1','Servo driving both jaws']],
 brief:'Build a motion system that moves the claw in two horizontal directions, lifts and lowers it, and closes around a prize. The user controls the stages with a joystick and a drop button.',
 process:[['Support the gantry','A SolidWorks study checked X and Y travel. A carriage on the Y stage carries the smaller stepper motor and pulley that control the vertical motion.'],['Synchronize the jaws','A servo rotates one jaw and meshed gears move the other. This keeps both arms moving together with a single actuator.'],['Make assembly simpler','We replaced fasteners with slots at the X-axis end stop. A laser-cut cabinet and inclined chute guide prizes toward the player.']],
 outcome:'The team assembled and operated the machine, testing joystick motion, pulley lift and claw actuation. The completed cabinet brings all three subsystems together.',
 lesson:'Separating the motion checks made it possible to evaluate each drive before testing the full sequence.',
 photos:[['claw-final','The assembled cabinet, joystick controller and prize chute.']],
 pending:'An operating video and annotated gantry assembly are pending.'
},
{
 id:'thermal',slug:'transient-heat-transfer',title:'Transient heat transfer',short:'Thermal lab',area:'Simulation',status:'ME419 · Analysis study',
 cover:'thermal',summary:'A COMSOL study comparing the temperature response of a sphere with analytical predictions.',
 result:'Transient conduction · Model validation',role:'I compared center and surface temperature histories and evaluated when a single-temperature approximation could describe the sphere.',
 tools:['COMSOL','Heat transfer','Numerical analysis'],
 stats:[['Bi','Internal versus surface thermal resistance'],['Fo','Dimensionless diffusion time'],['2','Temperature histories']],
 brief:'A sphere exchanges heat with a surrounding flow. How closely can an analytical approximation describe the temperature at its center and over its surface?',
 process:[['Define the model','The setup connects the sphere’s material properties to the surrounding fluid and the initial temperature. Changes in flow alter convective heat transfer at the boundary.'],['Choose the approximation','The Biot number compares internal resistance with convection at the surface. A small value supports a lumped estimate. Otherwise, spatial temperature differences matter.'],['Compare like quantities','Use the center temperature and the area-averaged surface temperature as distinct outputs. Align the initial conditions and time axes before comparing each history with theory.']],
 outcome:'The comparison separates the overall heating or cooling rate from the temperature difference inside the sphere. The illustration shows the geometry and flow direction. Its colors are schematic.',
 lesson:'A center measurement alone cannot establish that the surface follows the same temperature history. Comparing both quantities makes the limits of a lumped model easier to see.',
 photos:[],pending:'COMSOL field plots, boundary conditions and numerical error values await review. No simulated results are shown in the illustration.'
}
];
