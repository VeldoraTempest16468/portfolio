const main=document.getElementById('main');
const num=n=>String(n).padStart(2,'0');
const page=location.pathname.split('/').pop().split('.')[0];
const link=p=>p.id+'.html';
const idx=projects.findIndex(p=>p.id===page);
const p=projects[idx];
if(!p){
 main.innerHTML='<div class="wrap cases"><h1>Projects</h1>'+projects.map((item,i)=>`<a class="listing" href="projects/${link(item)}"><small>${num(i+1)}</small><div>${item.title}<em>${item.tags}</em></div><span>↗</span></a>`).join('')+'</div>';
}else{
 document.title=p.title+' | Brandon Hsu';
 document.querySelector('meta[name=description]').content=p.intro;
 const folder='../assets/projects/'+p.id+'/';
 const fig=(key,label,i)=>`<figure><div class="plate" data-key="${key}" data-alt="${label}"></div><figcaption><small>FIG. ${num(i)}</small> ${label}</figcaption></figure>`;
 const next=projects[(idx+1)%projects.length];
 main.innerHTML=`<article class="wrap cases">
 <div class="crumb"><a href="../projects.html">← All projects</a><small>PROJECT ${num(idx+1)} / ${num(projects.length)}</small></div>
 <div class="leadcase"><div><small>${p.tags}</small><h1>${p.title}</h1><p>${p.intro}</p></div><div>${fig('cover',p.cover,0)}<div id="viewer"></div></div></div>
 <div class="measures">${p.stats.map(([v,k])=>`<div><strong>${v}</strong>${k}</div>`).join('')}</div>
 <div class="story"><aside><small>On this page</small>${p.sections.map(([h],i)=>`<a href="#s${i}">${num(i+1)} &nbsp; ${h}</a>`).join('')}<a href="#end">Reflection</a></aside>
 <div><div class="role"><small>My role</small><p>${p.role}</p></div>
 ${p.sections.map(([h,t,k,c],i)=>`<section id="s${i}"><small>${num(i+1)} / ${num(p.sections.length)}</small><h2>${h}</h2><p>${t}</p>${fig(k,c,i+1)}</section>`).join('')}
 <section id="end"><small>Reflection</small><p>${p.takeaway}</p>
 ${(p.resources||[]).map(([label,url])=>`<a class="resource" href="${url}">${label} ↗</a>`).join('')}</section>
 </div></div><a class="listing" href="${link(next)}"><small>Next</small><div>${next.title}</div><span>→</span></a></article>
 <dialog><button aria-label="Close enlarged image">×</button><img alt=""><div class="plan-subtitle"></div></dialog>`;
 const modal=main.querySelector('dialog');
 modal.onclick=()=>modal.close();
 main.querySelectorAll('.plate').forEach(slot=>{
   const {key,alt}=slot.dataset;
   const files=p.images?.[key] ?? [{file:key+'.png'}];
   const frame=document.createElement('div');
   frame.className='plan-frame';
   frame.setAttribute('role','group');
   frame.setAttribute('aria-label',alt);
   frame.innerHTML=`<button type="button" class="zoom"></button>
     <div aria-live="polite" class="plan-subtitle"></div>
     <div class="plan-controls">
       <button type="button" aria-label="Previous image">←</button>
       <span aria-live="polite"></span>
       <button type="button" aria-label="Next image">→</button>
     </div>`;
   const zoom=frame.querySelector('.zoom');
   const subtitle=frame.querySelector('.plan-subtitle');
   const controls=frame.querySelector('.plan-controls');
   const count=controls.querySelector('span');
   let current;
   let moved=false;
   const slides=files.map(({file,subtitle=''})=>{
     const image=new Image();
     image.alt=subtitle || alt;
     const slide={image,subtitle,ready:false};
     image.onload=()=>{
       slide.ready=true;
       if(slot.isConnected) slot.replaceWith(frame);
       render();
     };
     image.src=folder+encodeURIComponent(file);
     return slide;
   });
   function render(step=0){
     const loaded=slides.filter(slide=>slide.ready);
     const total=loaded.length;
     if(!total) return;
     if(step) moved=true;
     const index=moved ? (loaded.indexOf(current)+step+total)%total : 0;
     current=loaded[index];
     zoom.replaceChildren(current.image);
     subtitle.textContent=current.subtitle;
     subtitle.hidden=!current.subtitle;
     controls.hidden=total<2;
     frame.classList.toggle('multiple',total>1);
     count.textContent=(index+1)+' / '+total;
   }
   controls.firstElementChild.onclick=()=>render(-1);
   controls.lastElementChild.onclick=()=>render(1);
   frame.onkeydown=e=>{
     if(controls.hidden || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
     e.preventDefault();
     render(e.key==='ArrowLeft' ? -1 : 1);
   };
   let start;
   zoom.ontouchstart=e=>{start=e.touches.length===1 ? e.touches[0] : null};
   zoom.ontouchend=e=>{
     if(!start || controls.hidden) return;
     const end=e.changedTouches[0];
     const dx=end.clientX-start.clientX;
     if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY))){
       if(e.cancelable) e.preventDefault();
       render(dx<0 ? 1 : -1);
     }
     start=null;
   };
   zoom.onclick=()=>{
     const big=modal.querySelector('img');
     big.src=current.image.src;
     big.alt=current.image.alt;
     const caption=modal.querySelector('.plan-subtitle');
     caption.textContent=current.subtitle;
     caption.hidden=!current.subtitle;
     modal.showModal();
   };
 });
 if(p.model){
   const url=folder+'model.glb';
   const show=()=>{
     const box=document.querySelector('#viewer');
     box.innerHTML='<button class="resource">Explore in 3D ↗</button>';
     box.firstChild.onclick=()=>{
       box.innerHTML=`<model-viewer src="${url}" alt="${p.cover}" camera-controls touch-action="pan-y" shadow-intensity="1">Loading model…</model-viewer><small>Drag to rotate · Pinch or scroll to zoom</small>`;
       const script=document.createElement('script');
       script.type='module';script.src='https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js';
       const fail=()=>box.innerHTML='<p>3D preview unavailable. <a href="'+url+'">Open GLB file</a></p>';
       script.onerror=fail;box.firstChild.addEventListener('error',fail);document.head.append(script);
     };
   };
   if(location.protocol.startsWith('http'))fetch(url,{method:'HEAD'}).then(r=>{if(r.ok&&!r.headers.get('content-type')?.includes('html'))show()}).catch(()=>{});
 }
 const anchors=[...main.querySelectorAll('aside a')];
 function highlight(){
   let active=anchors.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<190).pop();
   const end=document.getElementById('end').getBoundingClientRect();
   const atBottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
   if(atBottom || end.top<=Math.max(190,innerHeight*.5)) active=anchors.at(-1);
   anchors.forEach(a=>{
     a.classList.toggle('reading',a===active);
     if(a===active) a.setAttribute('aria-current','location');
     else a.removeAttribute('aria-current');
   });
 }
 for(const event of ['scroll','resize','load','hashchange']) addEventListener(event,highlight,{passive:true});
 highlight();
}
