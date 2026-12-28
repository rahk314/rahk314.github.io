export function clawStudy({photo,icon,escape}){
 const fig=(name,alt,caption)=>`<figure><button class="zoom" aria-label="Enlarge image — ${escape(alt)}">${photo('../../','claw-'+name,alt)}${icon('expand')}</button><figcaption>${caption}</figcaption></figure>`;
 return `<section class="evidence claw-study">
 <div class="eyebrow">Mechanical design</div>
 <h2>From sketch to gantry<span>.</span></h2>
 <div class="claw-pair">
 ${fig('sketch','Notebook sketch showing the overhead rails, motors and four supports','Our first sketch called for a 10 × 10 in frame with 12 in uprights.')}
 ${fig('frame','Aluminum gantry on four vertical posts with belts and a moving crossbar','The bare frame shows how the two X-axis stages support the Y-axis rail. An aluminum bar keeps the stages a fixed distance apart.')}
 </div>
 <div class="claw-change">
 <div><h3>A second job for the end stop</h3><p>Our first X-axis end stop limited carriage travel and gave the rail a raised mounting surface. When we added the vertical supports, we wanted to be able to dismantle the machine easily. We added a socket so each upright could slide into the end stop without a separate fastener.</p><p>At the end of the Y rail, we also adapted the stop to hold the motor that drives the carriage.</p></div>
 <div class="claw-pair">
 ${fig('stop-v1','Original end stop with a through opening for the aluminum bar','Original end stop')}
 ${fig('stop-v2','Revised end stop showing the additional socket for a vertical support','Revised stop with a slot for the upright')}
 </div></div>
 <div class="claw-row"><h2>Inside the claw<span>.</span></h2>
 <p>The stepper raises and lowers the gripper by winding and unwinding a cord. A separate servo rides inside the suspended housing. Its shaft turns one jaw, and the meshing gear teeth turn the other jaw in the opposite direction.</p>
 <div class="claw-parts">
 ${fig('carriage','SolidWorks model of the motor holder on the Y-axis carriage','<strong>Moving carriage</strong>Supports the lift motor as it travels along the crossbar.')}
 ${fig('pulley','Pulley with flanges on each side of the winding surface','<strong>Lift pulley</strong>Winds the cord attached to the claw housing.')}
 ${fig('housing','Servo housing with a projecting pivot beside the servo shaft','<strong>Servo housing</strong>Secures the servo and provides a pivot for the second jaw.')}
 ${fig('jaw','Single claw arm with a geared hub and an angled tip','<strong>Geared jaw</strong>Pairs with a second arm so one motor drives both tips inward.')}
 </div></div>
 <div class="claw-row"><h2>Building the cabinet<span>.</span></h2>
 <p>The base was the largest part of the machine. We chose to laser cut it from flat panels because printing the entire tray would have been impractical. Our first fit test checked how the four posts lined up with the base.</p>
 <div class="claw-pair claw-build">
 ${fig('base','CAD model of the recessed prize tray with corner slots and an inclined chute','The base design places the chute in the front corner, below the level of the prize tray.')}
 ${fig('fit','Aluminum frame installed on the unfinished laser-cut base','First fit test with the gantry in place and the sides still open for access.')}
 ${fig('controls-cad','Controller enclosure with a circular joystick opening and triangular button opening','We designed a separate housing for the joystick and drop button so we could mount both controls together.')}
 ${fig('controls','Finished black joystick enclosure with a white triangular button beside the candy tray','The finished controller sits on the front panel beside the prize outlet.')}
 </div></div>
 </section>`
}
