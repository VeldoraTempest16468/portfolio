// Edit each subtitle here. Use "" to leave it blank.
// Upload pictures to assets/projects/biobuzz/.
// The order below is the slide order. Match capitalization and extensions exactly.
const planningImages = [
  { file: "planning-1.jpg", subtitle: "Launcher concept showing the motor, flywheel, and extra roller." },
  { file: "planning-2.jpg", subtitle: "CAD sketch measuring roller spacing and clearance above the ramp." },
  { file: "planning-3.jpg", subtitle: "" },
];

(() => {
  const robot = projects.find(item => item.id === "biobuzz");
  robot.sections.unshift([
    "Planning",
    "Our starting point was the path each piece of pollen would take through the robot. The ramp had to reach under the stack, the intake needed room for four pieces, and the kicker had to feed the launcher as the turret turned. Each handoff helped determine where the next mechanism could fit.",
    "planning", "Robot layout and mechanism planning"
  ]);

  robot.images.planning = planningImages;
})();
