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
 const fig=(key,label,i)=>`<figure><div class="plate" data-key="${key}" data-alt="${label}"><span aria-hidden="true">＋</span><b>${label}</b><small>IMAGE PLACEHOLDER</small></div><figcaption><small>FIG. ${num(i)}</small> ${label}</figcaption></figure>`;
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
 <dialog><button aria-label="Close enlarged image">×</button><img alt=""></dialog>`;
 const modal=main.querySelector('dialog');
 modal.onclick=()=>modal.close();
 document.querySelectorAll('.plate').forEach(slot=>{
   const img=new Image();
   img.alt=slot.dataset.alt;
   img.onload=()=>{
     const button=document.createElement('button');
     button.className='zoom';button.append(img);
     button.onclick=()=>{const big=modal.querySelector('img');big.src=img.src;big.alt=img.alt;modal.showModal()};
     slot.replaceWith(button);
   };
   img.src=folder+slot.dataset.key+'.png';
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
