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

  document.addEventListener("DOMContentLoaded", () => {
    const slot = document.querySelector('[data-key="planning"]');
    const figure = document.querySelector('#s0 figure');
    const modal = document.querySelector('#main dialog');
    const frame = document.createElement('div');
    frame.className = 'plan-frame';
    frame.setAttribute('role','group');
    frame.setAttribute('aria-label','Planning images');
    const previous = document.createElement('button');
    const next = document.createElement('button');
    previous.textContent='←';
    next.textContent='→';
    previous.setAttribute('aria-label','Previous planning image');
    next.setAttribute('aria-label','Next planning image');
    const count=document.createElement('span');
    count.setAttribute('aria-live','polite');
    const controls=document.createElement('div');
    controls.className='plan-controls';
    controls.append(previous,count,next);
    const original=(slot || figure.querySelector(".zoom")).cloneNode(true);
    figure.firstElementChild.replaceWith(frame);
    const caption = document.createElement('div');
    caption.className = 'plan-subtitle';
    caption.setAttribute('aria-live', 'polite');
    frame.append(original,caption,controls);
    let current=0, moved=false;
    const slides=planningImages.map(({file,subtitle},i)=>{
      const image=new Image();
      image.alt=subtitle || 'Robot planning image '+(i+1);
      const button=document.createElement('button');
      button.className='zoom';
      button.hidden=true;
      button.append(image);
      button.onclick=()=>{
        const large=modal.querySelector('img');
        large.src=image.src;
        large.alt=image.alt;
        modal.showModal();
      };
      const slide={button,subtitle,ready:false};
      image.onload=()=>{slide.ready=true; render()};
      image.src='../assets/projects/biobuzz/'+encodeURIComponent(file);
      frame.insertBefore(button,caption);
      return slide;
    });
    function render(){
      const usable=slides.filter(s=>s.ready);
      const available=usable;
      if(!moved || !available.includes(slides[current])) current=slides.indexOf(available[0]);
      const selected=slides[current];
      original.hidden=!!usable.length;
      slides.forEach(s=>s.button.hidden=!s.ready || s!==selected);
      controls.hidden=available.length<2;
      count.textContent=(available.indexOf(selected)+1)+' / '+available.length;
      caption.textContent=selected?.subtitle || '';
      caption.hidden=!caption.textContent;
    }
    function move(delta){
      const loaded=slides.filter(s=>s.ready);
      const items=loaded.length ? loaded : slides;
      if(items.length<2)return;
      moved=true;
      current=slides.indexOf(items[(items.indexOf(slides[current])+delta+items.length)%items.length]);
      render();
    }
    previous.onclick=()=>move(-1);
    next.onclick=()=>move(1);
    frame.onkeydown=e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();
        move(e.key==='ArrowLeft'?-1:1);
      }
    };
    render();
  });
})();
