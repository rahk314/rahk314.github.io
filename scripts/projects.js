// Content source. Keep project IDs stable. Each role describes the scope shown in the existing portfolio.
// Fields marked pending are intentionally visible until the corresponding evidence is added.
export const projects=[
{
 id:'utensil',slug:'self-stabilizing-utensil',title:'Self-stabilizing utensil',short:'Utensil',area:'Mechatronics',status:'ME460 · Senior capstone · Fall 2026',
 cover:'utensil-v2',summary:'An active self-stabilizing spoon and passive arm brace designed to reduce food spillage from action tremors while preserving intentional movement.',
 result:'69% less rotational spillage in V1 tests',role:'I designed the ergonomic handle and battery compartment, prototyped the mechanism, and helped evaluate the first build. In senior capstone, our team expanded the utensil into a hybrid eating-assistance system, integrating the mechanical, electrical and control subsystems.',
 tools:['Fusion 360','Onshape','GD&T','3D printing','IMU','Servo control'],
 stats:[['40%','Food-loss reduction target · capstone'],['69.23%','Less rotational spillage · measured V1'],['$186.58','Estimated complete-system unit cost']],
 brief:'Stakeholder interviews with people affected by tremors, movement specialists and support providers emphasized moving food from the bowl to the mouth, eating independently, comfort and discreet operation. We set a target of at least 40% less food loss than a conventional utensil at 50%, 100% and 150% of nominal simulated tremor amplitude, without restricting intentional movement.',
 process:[
  ['Choose a hybrid architecture','Our weighted concept-selection matrix favored a passive hinged arm brace paired with an actively stabilized utensil, scoring 9.25/10. The brace is intended to dissipate involuntary elbow rotation, while the utensil corrects residual roll about its own shaft. The active utensil does not correct all translational or rotational degrees of freedom.'],
  ['Integrate sensing and actuation','The current architecture specifies an LSM6DSOX six-axis IMU, an ESP32-WROOM-32 on a custom PCB, and a Dynamixel XL330-M077-T servo. Motion data travel over I²C to the controller; corrective position commands travel to the servo over half-duplex UART. The servo encoder provides position feedback.'],
  ['Design for the load path','A keyed stainless-steel shaft and removable head transmit corrective torque. A proposed housing-supported journal transfers food and use loads into the housing rather than relying on the actuator alone. The deep spoon bowl aids retention; the shared spoon/fork interface, proposed silicone seal, and squeeze-release latch address cleaning and interchangeability.'],
  ['Package for fabrication and service','The utensil CAD model is 214.4 mm long and 53.6 mm high. Mass and width remain to be verified. The design packages the servo, PCB, battery, switch, LED and charging contacts in a resin-printed prototype housing; injection-molded polypropylene is the proposed production route. We distinguished custom parts to fabricate from purchased electronics, damping hardware and standard components.']
 ],
 outcome:'In 30 earlier V1 prototype trials, spillage decreased by 69.23% under rotational motion and 15.15% under horizontal motion. V1 weighed under 200 g, with a reported $59.54 bill of materials. These measured results belong to the first, standalone prototype—not the current hybrid capstone system. The integrated system’s 40% food-loss reduction target remains to be verified.',
 lesson:'The first prototype taught me why a single-axis correction mechanism is more effective against roll than translation. Developing the current prototype also highlighted how mechanical packaging, actuator torque, electrical power, structural load paths, cleanability and intentional movement must be considered together. A workable CAD assembly is not the same as a validated product; each interface and performance requirement needs a repeatable test.',
 photos:[['utensil-v1-interior','The first housing opened to show the Arduino, sensor wiring and battery pack.'],['utensil-v1-final','The assembled first prototype with a deep spoon bowl.'],['utensil-v2','The slimmer second prototype with a printed spoon head.']],
 pending:'Next stage (ME461): verify motor performance at battery voltage, V2 IMU firmware and intentional-motion discrimination; confirm shaft/seal clearance, head retention, dock alignment and brace fit; then test the integrated food-loss target, four of five eating cycles without assistance after setup, the 45 dB noise limit, at least 95% of non-food-contact surfaces wipeable, durability and safe fault response.'
},
{
 id:'bracket',slug:'control-arm-bracket',title:'Control arm bracket',short:'Bracket',area:'Mechanical design',status:'Terrier Motorsports · October 2024',
 cover:'bracket-final',summary:'An FEA-optimized suspension bracket that connects the upper control arm to the wheel upright, designed for strength, low mass and practical machining.',
 result:'30% reported weight reduction · ~$18 material cost',role:'I developed the SolidWorks CAD model around the wheel assembly constraints, compared ten FEA iterations across three candidate materials, and refined the design in response to design reviews. I also used HSMWorks to plan CNC toolpaths and manual mill operations for the aluminum part.',
 tools:['SolidWorks','FEA','DFM','HSMWorks','CNC milling','Engineering drawings'],
 stats:[['1.47 kN','Theoretical vertical load at 3g'],['≈1.5','Reported factor of safety · steel FEA'],['$18.01','Estimated stock cost per bracket']],
 brief:'The bracket connects the upper control arm to the upright wheel assembly. It had to accommodate an HAB-4T spherical bearing, two attachment points for ¼-20 hardware, and a bearing center located 1.5 inches from the upright. The design target was a factor of safety of at least 1.5 under the theoretical vertical wheel load.',
 process:[
  ['Define the load case','I modeled a 3g vertical loading condition for a 50 kg supported mass: 3 × 50 kg × 9.81 m/s² = 1,471.5 N. The safety factor target corresponds to about 2.21 kN of equivalent load capacity in a linear strength calculation; this is not a measured load rating.'],
  ['Evaluate material and thickness','The initial design used 0.25-inch top, bottom and back faces. I compared material options and initially selected alloy steel in the design study for its strength and machinability. I examined top and bottom thicknesses of 0.25, 0.15 and 0.10 inches, then varied the mounting face to assess how thinning affected stress and safety factor.'],
  ['Remove mass where it matters','The von Mises stress plots showed where the bracket carried load and where material could be removed. I tapered the upper and lower arms into rounded ends while retaining material around the bearing and mounting holes. The final steel study used 0.18-inch arms, a 0.215-inch mounting face and two 0.05-inch × 45° chamfers. The reported factor of safety was approximately 1.5.'],
  ['Plan an economical machining process','I designed the geometry with CNC milling in mind, including tool access and the drilling sequence. I prepared HSMWorks toolpaths for the profile and used manual mill operations for the holes during aluminum fabrication. The stock-cost estimate used a $162.12, 6 × 6 × 1-inch block and approximately nine brackets per block.']
 ],
 outcome:'The optimized design was reported to reduce weight by 30%. The design study estimated $18.01 of raw material per bracket ($162.12 ÷ 9), before machining time, tooling or scrap. The final alloy-steel FEA reported a rounded factor of safety of approximately 1.5 for the 1.47 kN load case. A physical proof-load test and the corresponding analysis for the fabricated aluminum part are not documented here.',
 lesson:'This project taught me to treat FEA as an iterative design tool rather than a final pass/fail check. The mounting-face studies showed how rapidly the factor of safety can fall when a load-bearing region is made too thin. I learned to use stress concentrations and low-stress regions to guide geometry changes, then translate the optimized shape into a dimensioned drawing and a realistic machining process. I also learned to distinguish a theoretical strength result from physical validation, especially when the material used for fabrication differs from the simulation.',
 photos:[['bracket-cad','Initial SolidWorks model with rectangular arms and four mounting and bearing holes.'],['bracket-fea','Intermediate alloy-steel FEA study after removing material from lower-stress regions.'],['bracket-final','Illustrative visualization of the optimized control arm bracket geometry.']],
 pending:'The interactive 3D model is schematic. The design-study plots and technical drawing above come from the original engineering work.'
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
 cover:'beam-cart-final',summary:'To move a freestanding aluminum bar as quickly as possible, I first had to find how hard the cart could accelerate and brake before the bar tipped.',
 result:'18 ft in 18.82 s · No tipping',role:'I calculated when the bar would tip and checked the result in SolidWorks Motion. My part of our team’s wheel study was to simulate the 6-inch wheels. We compared four diameters, built the cart and tested it on tile.',
 tools:['SolidWorks Motion','Laser cutting','3D printing','Arduino'],
 stats:[['18 ft','Round trip'],['18.82 s','Measured run time'],['32.2 in/s²','Calculated tipping threshold']],
 brief:'In ME360, we had to travel 5 to 10 feet, stop, return to the start and stop again as quickly as possible. A 12-inch aluminum bar stood upright on the platform with only its base in contact. We couldn’t use adhesive, fasteners or side supports to steady it.',
 process:[
  ['Find the tipping point','From a free-body diagram, I predicted that the bar would start to tip at 32.2 in/s². In SolidWorks Motion, I tracked the contact force at the edge of the base that would lift first. It reached zero at 32.22 in/s², closely matching the calculation.'],
  ['Choose a wheel diameter','We each simulated a different wheel diameter from 3 to 6 inches. I tracked how quickly the 6-inch wheels reached top speed within the available distance.'],
  ['Balance weight and stability','We laser-cut a 4.25 × 10.65-inch cardboard chassis. The axle length set the available width, and we chose the length to give the cart a stable wheelbase while keeping it light. Four screws on each printed axle bracket and motor mount kept the parts from twisting.'],
  ['Keep the wheels on the axles','We printed the wheels at 2% infill to reduce mass and added rubber tread for grip on tile. When wheels worked loose and came off during testing, we bonded them to the axles and added spacers to keep them equally spaced from the centerline.']
 ],
 outcome:'On the timed run, the cart traveled 9 feet out and 9 feet back in 18.82 seconds. The bar stayed upright through both stops and the reversal.',
 lesson:'I learned to separate the questions I could answer in simulation from the ones I needed to test on the floor. The contact force told me when the bar would start to lift. The first wheels came loose on the track, so we had to solve two separate problems. Adhesive held each wheel on its axle, and spacers kept it in position.',
 photos:[['beam-cart-final','The assembled cart with the bar upright and ready for the timed run.']],
 buildPhotos:[
  ['laser.jpg','Laser cutting the cardboard platform and bolt holes','We cut the chassis outline and mounting holes in one setup to locate the brackets.'],
  ['axle.jpg','Fitting the axle into the green printed brackets beside the motor','The printed brackets hold the axle in line beside the motor mount.'],
  ['assembly.jpg','Cart on the workbench with the controller and battery mounted','We grouped the electronics at one end to leave a flat surface for the bar.']
 ],
 links:[['Watch the timed run','https://drive.google.com/file/d/1SJB-FFyOU0XnaPRWW-IMElCs4Xnc-Esi/view']]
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
