// Add or remove filenames here. Upload pictures to assets/projects/biobuzz/.
// The order below is the slide order. Match capitalization and extensions exactly.
const planningImages = [
  "planning-1.jpg",
  "planning-2.jpg",
  "planning-3.jpg",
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
    frame.append(original,controls);
    let current=0, moved=false;
    const slides=planningImages.map((file,i)=>{
      const image=new Image();
      image.alt='Robot planning image '+(i+1);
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
      const slide={button,ready:false};
      image.onload=()=>{slide.ready=true; render()};
      image.src='../assets/projects/biobuzz/'+encodeURIComponent(file);
      frame.insertBefore(button,controls);
      return slide;
    });
    function render(){
      const usable=slides.filter(s=>s.ready);
      const available=usable.length ? usable : slides;
      if(!moved || !available.includes(slides[current])) current=slides.indexOf(available[0]);
      const selected=slides[current];
      original.hidden=!!usable.length;
      slides.forEach(s=>s.button.hidden=!s.ready || s!==selected);
      controls.hidden=available.length<2;
      count.textContent=(available.indexOf(selected)+1)+' / '+available.length;
      if(!usable.length && slot && selected) original.querySelector('small').textContent='Image placeholder · '+(current+1);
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
