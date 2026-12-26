const data = window.PORTFOLIO;
const byId = id => document.getElementById(id);
byId('hero-frase').textContent = data.frase;
byId('apresentacao').textContent = data.apresentacao;
byId('sobre-texto').textContent = data.sobre;
byId('year').textContent = new Date().getFullYear();
const projects = byId('projects');
function renderProjects(filter='Todos') {
  projects.innerHTML = '';
  data.projetos.filter(p => filter === 'Todos' || p.categoria === filter || (filter === 'Fotografia' && p.galeria?.some(item => typeof item === 'string')) || (filter === 'Audiovisual' && p.galeria?.some(item => typeof item === 'object' && item.video))).forEach((p,i) => {
    const card = document.createElement('article');
    card.className = 'project reveal' + (p.destaque ? ' featured' : '') + (p.capaHorizontal ? ' capa-horizontal' : '');
    if(p.galeria){card.classList.add('project-clickable');card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Abrir galeria de '+p.titulo);const open=()=>openGallery(p);card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})}
    const media = document.createElement('div'); media.className='project-image';
    const img = document.createElement('img'); img.src=p.imagem; img.alt=p.titulo; img.loading='lazy';
    const number=document.createElement('span'); number.className='project-number'; number.textContent='#'+String(i+1).padStart(2,'0');
    media.append(img,number);
    const info=document.createElement('div');info.className='project-info';
    const text=document.createElement('div');const h=document.createElement('h3');h.textContent=p.titulo;const subtitle=document.createElement('p');subtitle.textContent=p.tipo;text.append(h,subtitle);
    const cat=document.createElement('span');cat.textContent=p.categoria;info.append(text,cat);if(p.galeria){const cta=document.createElement('span');cta.className='gallery-cta';cta.textContent=p.categoria==='Filmes'?'ASSISTIR FILMES ▶':'VER GALERIA ↗';info.append(cta)}card.append(media,info);
    projects.append(card);
  });
  const strip=byId('work-filmstrip');strip.replaceChildren();projectCards().forEach((card,i)=>{const thumb=document.createElement('button');thumb.className='work-thumb';thumb.type='button';const img=card.querySelector('img').cloneNode();img.alt='';const label=document.createElement('span');label.textContent=card.querySelector('h3').textContent;thumb.append(img,label);thumb.addEventListener('click',()=>{showProject(i,i>=projectIndex?1:-1);restartCarouselTimer()});strip.append(thumb)});projectIndex=0;showProject(0);restartCarouselTimer();observeReveals();
}
let projectIndex=0;
let carouselTimer=null;
function projectCards(){return [...projects.querySelectorAll('.project')];}
function updateProjectControls(){
  const cards=projectCards();
  if(cards.length)projectIndex=Math.min(projectIndex,cards.length-1);
  byId('projects-pagination').textContent=cards.length?String(projectIndex+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0'):'';
  byId('work-progress-fill').style.width=(cards.length?(projectIndex+1)/cards.length*100:0)+'%';byId('work-filmstrip').querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===projectIndex);b.setAttribute('aria-current',i===projectIndex?'true':'false')});
  byId('projects-prev').disabled=cards.length<2;
  byId('projects-next').disabled=cards.length<2;
}
function showProject(index, direction=1){
  const cards=projectCards();if(!cards.length)return;
  projectIndex=(index+cards.length)%cards.length;
  cards.forEach((card,i)=>{card.classList.toggle('carousel-active',i===projectIndex);card.setAttribute('aria-hidden',String(i!==projectIndex));card.tabIndex=i===projectIndex?0:-1;});
  const activeCard=cards[projectIndex];
  if(activeCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    // Transição cinematográfica: entrada lateral com leve zoom e nitidez progressiva.
    // A fotografia original permanece intacta; a animação afeta apenas o cartão.
    activeCard.getAnimations().forEach(animation=>animation.cancel());
    activeCard.animate([
      {opacity:0,transform:`translate3d(${direction >= 0 ? '75px' : '-75px'}, 18px, 0) scale(1)`,filter:'none'},
      {opacity:.72,transform:`translate3d(${direction >= 0 ? '-8px' : '8px'}, 0, 0) scale(1.012)`,filter:'blur(1px)',offset:.72},
      {opacity:1,transform:'translate3d(0, 0, 0) scale(1)',filter:'blur(0)'}
    ],{duration:850,easing:'cubic-bezier(.18,.8,.22,1)'});
  }
  updateProjectControls();
}
function moveProjects(direction){showProject(projectIndex+direction,direction);restartCarouselTimer();}
function restartCarouselTimer(){
  clearInterval(carouselTimer);
  carouselTimer=setInterval(()=>{
    if(!document.hidden&&galleryModal.hidden&&projectCards().length>1&&!byId('trabalhos').matches(':hover')&&!byId('trabalhos').contains(document.activeElement))showProject(projectIndex+1);
  },5000);
}
byId('projects-prev').addEventListener('click',()=>moveProjects(-1));
byId('projects-next').addEventListener('click',()=>moveProjects(1));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');renderProjects(btn.dataset.filter);
}));
const contact=byId('contact-links');
const contactIcons={
  WHATSAPP: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z"/><path d="M8 7.5c-.8.2-1.3 1.1-1 2.2.7 2.8 3.4 5.5 6.2 6.2 1.1.3 2-.2 2.3-1l.3-1-2.7-1.3-1 1c-1.5-.7-2.6-1.8-3.3-3.3l1-1L8.6 7.5Z"/></svg>',
  INSTAGRAM: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>'
};
function contactLink(text,url){const a=document.createElement('a');a.href=url;a.className='contact-social';a.innerHTML=(contactIcons[text]||'')+text+' ↗';if(url.startsWith('http')){a.target='_blank';a.rel='noopener noreferrer'}contact.append(a)}
const region=byId('contact-region');if(region&&data.regiao){region.querySelector('span').textContent=data.regiao;region.hidden=false;}

if(data.email)contactLink('E-MAIL','mailto:'+data.email);
if(data.instagram)contactLink('INSTAGRAM',data.instagram);
if(data.whatsapp)contactLink('WHATSAPP','https://wa.me/'+data.whatsapp);
if(!data.email&&!data.instagram&&!data.whatsapp){const msg=document.createElement('span');msg.textContent='ADICIONE SEUS CONTATOS EM conteudo.js';contact.append(msg)}
let observer;
function observeReveals(){if(observer)observer.disconnect();observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.08});document.querySelectorAll('.reveal:not(.visible)').forEach(el=>observer.observe(el))}
renderProjects();observeReveals();
const menu=document.querySelector('.menu-button');const nav=document.querySelector('.header nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
let scheduled=false;window.addEventListener('scroll',()=>{if(!scheduled){requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;byId('progress').style.width=(max>0?scrollY/max*100:0)+'%';scheduled=false});scheduled=true}},{passive:true});

// Galerias de fotografias e vídeos: navegação por setas, toque e teclado.
const galleryModal=byId('gallery-modal'),galleryPhoto=byId('gallery-photo'),galleryVideo=byId('gallery-video'),galleryCounter=byId('gallery-counter');
let galleryItems=[],galleryIndex=0,focusBeforeGallery=null,galleryTitle='';
function showGalleryPhoto(){
  const item=galleryItems[galleryIndex],isVideo=typeof item==='object'&&Boolean(item.video);
  galleryVideo.pause();galleryVideo.hidden=!isVideo;galleryPhoto.hidden=isVideo;
  if(isVideo){galleryPhoto.removeAttribute('src');galleryVideo.src=item.video;galleryVideo.load();galleryVideo.play().catch(()=>{})}
  else{galleryVideo.removeAttribute('src');galleryVideo.load();galleryPhoto.src=item;galleryPhoto.alt='Fotografia '+(galleryIndex+1)+' — '+galleryTitle}
  galleryCounter.textContent=String(galleryIndex+1).padStart(2,'0')+' / '+String(galleryItems.length).padStart(2,'0')+(isVideo?' • VÍDEO':' • FOTO');
}
function openGallery(project){if(!project.galeria?.length)return;galleryItems=project.galeria;galleryTitle=project.titulo;galleryIndex=0;focusBeforeGallery=document.activeElement;byId('gallery-title').textContent=project.titulo.toUpperCase();galleryModal.hidden=false;document.body.classList.add('gallery-open');showGalleryPhoto();byId('gallery-close').focus()}
function closeGallery(){galleryVideo.pause();galleryVideo.removeAttribute('src');galleryVideo.load();galleryPhoto.removeAttribute('src');galleryModal.hidden=true;document.body.classList.remove('gallery-open');focusBeforeGallery?.focus()}
function moveGallery(direction){galleryIndex=(galleryIndex+direction+galleryItems.length)%galleryItems.length;showGalleryPhoto()}
byId('gallery-close').addEventListener('click',closeGallery);byId('gallery-prev').addEventListener('click',()=>moveGallery(-1));byId('gallery-next').addEventListener('click',()=>moveGallery(1));
document.addEventListener('keydown',e=>{if(galleryModal.hidden)return;if(e.key==='Escape')closeGallery();if(e.key==='ArrowRight')moveGallery(1);if(e.key==='ArrowLeft')moveGallery(-1);if(e.key==='Tab'){const els=[byId('gallery-close'),byId('gallery-prev'),byId('gallery-next')];if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els[2].focus()}else if(!e.shiftKey&&document.activeElement===els[2]){e.preventDefault();els[0].focus()}}});
let touchX=null;galleryModal.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX},{passive:true});galleryModal.addEventListener('touchend',e=>{if(touchX===null)return;const delta=e.changedTouches[0].screenX-touchX;if(Math.abs(delta)>50)moveGallery(delta<0?1:-1);touchX=null},{passive:true});
