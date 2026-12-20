// Each image list is in slide order. Add { file: "another.jpg", subtitle: "Short caption" } after a comma.
// BioBuzz Planning keeps its list in planning.js.
// Copy one object to add a project. Each section is [heading, text, image name, caption].
const projects = [
{
 id:"biobuzz",
 images: {
   cover: [{ file: "cover.png", subtitle: "CAD model of Team 16468’s competition robot." }],
   chassis: [{ file: "chassis.png", subtitle: "Drivetrain layout with a 9-tooth pinion driving a 108-tooth gear." }],
   extractor: [{ file: "extractor.png", subtitle: "" }],
   intake: [{ file: "intake.png", subtitle: "" }],
   kicker: [{ file: "kicker.png", subtitle: "" }],
   turret: [{ file: "turret.png", subtitle: "" }],
   launcher: [{ file: "launcher.png", subtitle: "" }],
 },
 title:"FTC BioBuzz Robot Development", tags:"Mechanical design · Systems integration",
 intro:"How do you get four pieces of pollen from a flower into a hive? Follow the path through our robot, from the first contact with the ramp to the last turn of the flywheel.",
 role:"As captain and programmer for Green Lemons #16468, I worked on the software that coordinates our mechanisms. We designed the robot around the handoff between each pair of mechanisms.",
 stats:[["12:1","Drive reduction"],["4","Pollen per load"],["70°","Launch angle"]],
 cover:"Complete BioBuzz assembly", model:true, related:["flywheel-launcher","autonomous-navigation","localization"],
 sections:[
 ["Chassis","We replaced our belt-driven chassis with a geared drivetrain to reduce backlash when changing direction. A 9-tooth pinion drives a 108-tooth gear, bringing a 6,000 RPM motor down to 500 RPM at the output. Vertically sprung odometers track motion independently of the drive wheels.","chassis","Belt drive and geared drivetrain"],
 ["Flower extractor","Our first sweeper pulled pollen out of the flower, but its servo was slow and the assembly was bulky. We kept one servo to lower a passive ramp. As the robot drives forward, the ramp slides underneath the stack. We tested different slopes and gaps between the ramp and the intake roller.","extractor","Sweeper and passive ramp prototypes"],
 ["Intake","A wide funnel made collecting easy, sometimes too easy. It could pick up more than four pollen. We narrowed the opening, reduced the mini mecanum wheels to 48 mm and added a wheel where pollen used to stall. A laser distance sensor detects the fourth piece and turns on a light for the drivers.","intake","Intake iterations and sensor placement"],
 ["Kicker","Three soft wheels transfer pollen from the intake to the launcher. A blocker holds the load until the flywheel is ready. Once it opens, the spacing between shots depends on how quickly the kicker feeds the next piece.","kicker","Transfer wheels and blocker"],
 ["Turret","We built a recess into the printed pulley to center incoming pollen as it passes through the rotating assembly. Magnetic switches give the turret a known reference angle so we can correct drift during a match.","turret","Pulley cross section and magnetic switches"],
 ["Launcher","Our backspin prototypes could land pollen inside the hive only to have it bounce back out. Switching to topspin helped carry it forward. We tested 60°, 65° and 70° launch angles and chose the higher arc so we could shoot from closer to the hive.","launcher","Backspin and topspin assemblies"]],
 takeaway:"A load can reach the launcher perfectly centered and still miss if it arrives too quickly. That handoff led me to investigate the time between shots."
},
{
 id:"flywheel-launcher",
 images: {
   cover: [{ file: "cover.png", subtitle: "" }],
   burst: [{ file: "burst.png", subtitle: "" }],
   controller: [{ file: "controller.png", subtitle: "" }],
   feed: [{ file: "feed.png", subtitle: "" }],
   drive: [{ file: "drive.png", subtitle: "" }],
   inertia: [{ file: "inertia.png", subtitle: "" }],
   comparison: [{ file: "comparison.png", subtitle: "" }],
 },
 title:"Flywheel Launcher Optimization", tags:"Java · Feedback control · Rotational dynamics",
 intro:"The first shot went long. The fourth fell short. I logged the flywheel speed through a four-shot burst to find out what changed in the fraction of a second between them.",
 role:"I worked on the Java controller, logged bursts and adjusted the kicker speed. We also changed how the launcher transferred and stored energy.",
 stats:[["500 → 200","RPM lost per burst"],["±60 → ±15","RPM oscillation"],["224 g","Added flywheel mass"]],
 cover:"Flywheel and kicker assembly", model:true, related:["biobuzz"],
 sections:[
 ["Where the speed went","In our initial investigation, the first piece left at about 3,370 RPM. The remaining three left at roughly 2,840 RPM. At the original feed speed, the motor had about 80 milliseconds between impacts to replace the energy each shot took from the wheel.","burst","Original four-shot RPM and power traces"],
 ["Rewriting the controller","Our old recovery code compared encoder ticks per second with targets in RPM. It also applied a boost near the target, just as the first shot entered. I switched to one speed target and a consistent unit. The controller commands full power during a large dip, then uses proportional feedback and battery compensation near the target.","controller","Controller logic and recovery threshold"],
 ["Spacing the shots","The logs showed full power for 335–369 milliseconds during each measured burst. Increasing the gain could no longer get more power out of the motor during that interval. I slowed the kicker to give the flywheel more time to recover between shots. The cost was a longer feeding sequence.","feed","Kicker speed and shot spacing"],
 ["Drive and compression","We used miter gears to turn the drive through a right angle. At the point of contact, we compared 5 mm and 3 mm of compression. The deeper squeeze pulled more speed out of the wheel. At 3 mm we still had enough contact to produce topspin.","drive","Miter gear drive and roller spacing"],
 ["Adding inertia","The investigation suggested adding discs. In the configuration we tested, we added 224 g to the flywheel assembly. At the same speed, a wheel with more rotational inertia stores more energy. Each shot takes a smaller fraction of that energy, so the wheel loses less speed.","inertia","Inertia wheels and shaft assembly"],
 ["Comparing bursts","The original RPM trace trended downward across the burst. With the inertia wheels, the speed stayed closer to target. Measured RPM loss fell from 500 to 200, a 60% reduction. Oscillations fell from ±60 to ±15 RPM.","comparison","RPM over time with and without inertia wheels"]],
 takeaway:"Starting from rest now took 0.90 seconds to reach 3,000 RPM, up from 0.25 seconds. That made the timing of spin-up more important. I still had to check where the fourth shot landed, even when the RPM trace looked better."
},
{
 id:"autonomous-navigation",
 images: {
   cover: [{ file: "cover.png", subtitle: "" }],
   opening: [{ file: "opening.png", subtitle: "" }],
   tags: [{ file: "tags.png", subtitle: "" }],
   branches: [{ file: "branches.png", subtitle: "" }],
   second: [{ file: "second.png", subtitle: "" }],
 },
 title:"Autonomous Consistency", tags:"Java · Limelight · AprilTags",
 intro:"A shot can change which hive is available. I wrote the autonomous routine to check what happened after launching before committing to the next scoring path.",
 role:"I used a turret-mounted Limelight to read the hive’s AprilTags and connected the result to the robot’s path selection.",
 stats:[["3","Starting strategies"],["2","Hive states"],["1","Turret camera"]],
 cover:"Autonomous routes across the BioBuzz field", related:["localization","biobuzz"],
 sections:[
 ["Planning the opening","We prepared three starting strategies. We could run solo or with a partner from the hive-up side, or start on the hive-down side with a partner. In the hive-up opening, the robot launches its preloads and collects the next load from the garden.","opening","Opening path from the hive-up side"],
 ["Reading the hive","I used the arrangement of AprilTags visible to the Limelight to determine whether the hive had tipped. That distinction matters because reaching the right coordinates still leaves us aiming at the wrong target if the hive has moved.","tags","Camera views of upright and tipped hives"],
 ["Choosing a route","If the first hive tips, the robot takes the garden load to the opposite hive. If the first hive stays up, the robot can return there with the garden load. This gives the routine a way to recover when the preloads miss.","branches","Routes after the first scan"],
 ["Checking again","After collecting from the middle flower, the robot checks again. If the hive we just used has tipped, the robot switches back. If it remains up, the robot can score on that side again before parking.","second","Second scan and parking paths"]],
 takeaway:"I separated two questions in the code. The camera tells me which hive is available. The localization system tells me where the robot is relative to it."
},
{
 id:"localization",
 images: {
   cover: [{ file: "cover.png", subtitle: "" }],
   vision: [{ file: "vision.png", subtitle: "" }],
   pod: [{ file: "pod.png", subtitle: "" }],
   test: [{ file: "test.png", subtitle: "" }],
   geometry: [{ file: "geometry.png", subtitle: "" }],
   tracking: [{ file: "tracking.png", subtitle: "" }],
 },
 title:"Localization & Turret Tracking", tags:"Odometry · Geometry · PID control",
 intro:"After four laps around the field, our position estimate was off by ten inches. Changing the springs in our odometers brought that error down to one inch.",
 role:"I used the robot’s position and heading to calculate the turret’s target angle. Our team built and tested the sprung odometers that supply the motion measurements.",
 stats:[["10″ → 1″","Position error"],["4","Field laps"],["2,000″","Test distance"]],
 cover:"Odometer assembly and tracking wheels", model:true, related:["autonomous-navigation","biobuzz"],
 sections:[
 ["Moving away from camera localization","I previously used the Limelight to estimate position. Processing delay meant an estimate could already be old while the robot was moving. Lighting changes and blocked views also made it difficult to rely on a continuous stream of updates. I kept the camera for the hive checks and used odometry for continuous tracking.","vision","Camera sight lines and blocked views"],
 ["Keeping the wheels in contact","A pivoting odometer moves through an arc as it rises and falls. We designed a vertical slide so the tracking wheel could move over changes in the floor with less horizontal displacement. A spring keeps the wheel against the tiles.","pod","Vertical slide and spring detail"],
 ["Four laps around the field","We compared spring rates of 0.63 and 2.60 lbf/in over 2,000 inches of travel. With the softer springs, the final position error was 10 inches. With the stiffer springs, it was 1 inch. Those measurements describe the end of the run, not every point along the path.","test","Spring rates and final position errors"],
 ["Turning position into aim","I subtract the robot’s coordinates from the known hive coordinates to get the direction to the target. Subtracting the robot’s heading from that field angle gives the angle the turret needs relative to the chassis. As the driver turns, the turret compensates.","geometry","Field bearing and turret angle"],
 ["Closing the loop","My PID controller compares the requested angle with the turret encoder reading and adjusts motor power. I tuned the response to turn quickly without swinging past the hive. Magnetic switches periodically restore the turret’s zero reference.","tracking","Turret tracking during a turn"]],
 takeaway:"A turret can reach its commanded angle precisely and still point in the wrong direction if the robot’s position estimate is off. That made the four-lap test part of my aiming work too."
},
{
 id:"spider-bot",
 images: {
   cover: [{ file: "cover.png", subtitle: "" }],
   prototype: [{ file: "prototype.png", subtitle: "" }],
   parts: [{ file: "parts.png", subtitle: "" }],
   wave: [{ file: "wave.png", subtitle: "" }],
   camp: [{ file: "camp.png", subtitle: "" }],
 },
 title:"Spider-Bot Summer Camp", tags:"3D printing · Arduino Uno · C++",
 intro:"I designed a four-legged robot that campers could build, program and take home. Eight students spent the week turning printed parts into robots that could wave, crawl and dance.",
 role:"I helped design the robot and curriculum, taught myself C++ to program the Arduino Uno, and taught campers how to bring their own builds to life.",
 stats:[["4","Legs"],["8","Campers"],["1","Robot per camper"]],
 cover:"Assembled Spider-Bot", model:true, related:["biobuzz"],
 sections:[
 ["Designing for the classroom","I wanted students to see how a part they modeled in CAD would move on the finished robot. The legs gave us a starting point for connecting a printed shape, a servo and a line of code.","prototype","Early leg prototypes and revisions"],
 ["From CAD to assembly","We spent the first two days introducing CAD and assembling the robots. With four copies of a leg on each build, students could follow the same part from the model to its place on the chassis.","parts","Printed parts and exploded assembly"],
 ["Programming a wave","I taught myself C++ to control the servos with an Arduino Uno. A wave makes a useful first demonstration because you can watch a single leg lift, move back and forth, then return to its starting position. Crawling takes that idea further by coordinating several legs.","wave","Servo positions during a wave"],
 ["Teaching at camp","On the third day we moved into programming. Students could run their code on the robot they had just assembled and see which movements changed. Each camper took their Spider-Bot home at the end of camp.","camp","Finished robots at summer camp"]],
 takeaway:"The wave was a small part of the program, but it gave students a way to connect what they typed to a motion they could recognize immediately."
}
];
