const qs=(s,el=document)=>el.querySelector(s);
const qsa=(s,el=document)=>Array.from(el.querySelectorAll(s));

const root=document.documentElement;
const topbar=qs('[data-elevate]');
const navToggle=qs('.nav__toggle');
const navLinks=qs('#nav-links');
const navAnchors=qsa('[data-nav]');
const swapWrap=qs('[data-swap]');
const year=qs('#year');
const themeToggle=qs('[data-theme-toggle]');
const grid=qs('[data-grid]');
const filters=qsa('[data-filter]');
const modal=qs('[data-modal]');
const modalTitle=qs('#modal-title');
const modalSub=qs('#modal-sub');
const modalContent=qs('#modal-content');
const modalTag=qs('#modal-tag');
const closeBtns=qsa('[data-close]');
const openBtn=qs('[data-open-project="astra"]');

const cases={
  menu:{
    title:'Menu Design',
    sub:'A clean menu layout built around typography, spacing, and readability.',
    tag:'Print',
    tiles:['t1','t2','t3','t4'],
    notes:[
      'Hierarchy-first layout for fast scanning.',
      'Consistent spacing and grid rhythm.',
      'Export-ready for print.'
    ]
  },
  pizza:{
    title:'Pizza Poster',
    sub:'Bold composition for food branding with strong focal points.',
    tag:'Print',
    tiles:['t2','t4','t1','t3'],
    notes:[
      'Designed to pop in a feed and on print.',
      'Strong contrast and clear headline.',
      'Layout variations keep the same style language.'
    ]
  },
  beautysalon:{
    title:'Beauty Salon Post',
    sub:'Elegant visuals with modern spacing and premium tone.',
    tag:'Social / Brand',
    tiles:['t3','t1','t4','t2'],
    notes:[
      'Premium-feel typography pairing.',
      'Clean content blocks for service info.',
      'Template-friendly layout.'
    ]
  },
  realestate:{
    title:'Real Estate IG Post',
    sub:'Clean grid, modern palette, and a strong call-to-action layout.',
    tag:'Social / Brand',
    tiles:['t3','t1','t4','t2'],
    notes:[
      'Designed for quick scanning on mobile.',
      'Clear CTA + contact hierarchy.',
      'Reusable template structure.'
    ]
  },
  realestate2:{
    title:'Real Estate Post (Alt)',
    sub:'Variant layout with modular spacing and content blocks.',
    tag:'Social / Brand',
    tiles:['t4','t2','t3','t1'],
    notes:[
      'Alternative alignment and spacing system.',
      'Optimized for different property photos.',
      'Maintains consistent brand tone.'
    ]
  },
  openadmission:{
    title:'Open Admission',
    sub:'Campaign-style layout with clear information flow and friendly hierarchy.',
    tag:'Social / Brand',
    tiles:['t1','t3','t2','t4'],
    notes:[
      'Clear sections for dates, benefits, and contact.',
      'Designed to stay readable on mobile.',
      'Easy to adapt for new campaigns.'
    ]
  },
  backtoschool:{
    title:'Back To School Banner',
    sub:'Banner format built around clear messaging and strong contrast.',
    tag:'Print / Banner',
    tiles:['t2','t1','t4','t3'],
    notes:[
      'Banner-safe spacing and typography scale.',
      'Readable at distance and on mobile.',
      'Prepared for export in multiple sizes.'
    ]
  }
};

function getStoredTheme(){
  try{return localStorage.getItem('theme') || '';}catch{return '';}
}
function setStoredTheme(v){
  try{localStorage.setItem('theme', v);}catch{}
}
function applyTheme(next){
  if(!next){root.removeAttribute('data-theme'); return;}
  root.setAttribute('data-theme', next);
}

function initTheme(){
  const stored=getStoredTheme();
  if(stored==='light' || stored==='dark') applyTheme(stored);
}

function toggleTheme(){
  const current=root.getAttribute('data-theme') || 'dark';
  const next=current==='light' ? 'dark' : 'light';
  applyTheme(next);
  setStoredTheme(next);
}

function setYear(){
  if(year) year.textContent=String(new Date().getFullYear());
}

function setTopbarElevation(){
  if(!topbar) return;
  if(window.scrollY>6) topbar.classList.add('is-elevated');
  else topbar.classList.remove('is-elevated');
}

function openMenu(){
  navToggle?.setAttribute('aria-expanded', 'true');
  navLinks?.classList.add('is-open');
}
function closeMenu(){
  navToggle?.setAttribute('aria-expanded', 'false');
  navLinks?.classList.remove('is-open');
}
function toggleMenu(){
  if(!navLinks) return;
  const open=navLinks.classList.contains('is-open');
  if(open) closeMenu();
  else openMenu();
}

function initNav(){
  navToggle?.addEventListener('click', toggleMenu);

  navAnchors.forEach(a=>{
    a.addEventListener('click', ()=>{
      if(window.matchMedia('(max-width: 720px)').matches) closeMenu();
    });
  });

  document.addEventListener('click', (e)=>{
    if(!navLinks || !navToggle) return;
    const t=e.target;
    if(!(t instanceof Element)) return;
    if(navLinks.contains(t) || navToggle.contains(t)) return;
    closeMenu();
  });

  document.addEventListener('keydown', (e)=>{
    if(e.key==='Escape') closeMenu();
  });
}

function initSwap(){
  if(!swapWrap) return;
  const words=qsa('.headline__word', swapWrap);
  if(words.length<=1) return;
  let i=0;
  window.setInterval(()=>{
    words[i].classList.remove('is-active');
    i=(i+1)%words.length;
    words[i].classList.add('is-active');
  }, 2200);
}

function filterProjects(tag){
  if(!grid) return;
  const cards=qsa('.project', grid);
  cards.forEach(card=>{
    const tags=(card.getAttribute('data-tags')||'').split(',').map(s=>s.trim());
    const show=tag==='all' || tags.includes(tag);
    card.style.display=show ? '' : 'none';
  });
}

function initFilters(){
  if(filters.length===0) return;
  filters.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filters.forEach(b=>{
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      filterProjects(btn.getAttribute('data-filter') || 'all');
    });
  });
}

function renderCase(key){
  const data=cases[key];
  if(!data) return;
  if(modalTitle) modalTitle.textContent=data.title;
  if(modalSub) modalSub.textContent=data.sub;
  if(modalTag) modalTag.textContent=data.tag;
  if(modalContent){
    const tiles=data.tiles.map((t,idx)=>`<div class="case__tile ${t} ${idx===0?'t1':''}"></div>`);
    const normalizedTiles=data.tiles.map((t,i)=>`<div class="case__tile ${t} t${i+1}"></div>`);
    const notes=data.notes.map(n=>`<div class="pill">${escapeHtml(n)}</div>`).join('');
    modalContent.innerHTML=`
      <div class="case">
        ${normalizedTiles.join('')}
      </div>
      <div class="pillrow">
        ${notes}
      </div>
    `;
  }
}

function escapeHtml(s){
  return String(s)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'",'&#039;');
}

function openModal(key){
  if(!modal) return;
  renderCase(key);
  modal.showModal();
}

function closeModal(){
  if(!modal) return;
  if(modal.open) modal.close();
}

function initModal(){
  if(!modal) return;

  return;
}

function initActiveNav(){
  const sections=navAnchors
    .map(a=>qs(a.getAttribute('href')||''))
    .filter(Boolean);

  if(sections.length===0) return;

  const byId=new Map(sections.map(s=>[s.id, s]));

  const io=new IntersectionObserver((entries)=>{
    const visible=entries
      .filter(e=>e.isIntersecting)
      .sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];

    if(!visible) return;
    const id=visible.target.id;
    navAnchors.forEach(a=>{
      const href=a.getAttribute('href')||'';
      const active=href===`#${id}`;
      a.classList.toggle('is-active', active);
    });
  }, {rootMargin:'-35% 0px -55% 0px', threshold:[0, .12, .22, .35, .5, .75]});

  byId.forEach(sec=>io.observe(sec));
}

initTheme();
setYear();
initNav();
initSwap();
initFilters();
initActiveNav();

themeToggle?.addEventListener('click', toggleTheme);
window.addEventListener('scroll', setTopbarElevation, {passive:true});
setTopbarElevation();
