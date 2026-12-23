(()=>{document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const path=location.pathname.split('/').pop()||'index.html';
if(path==='rule-radar.html')document.documentElement.classList.add('dme-suite-page');
if(path==='account.html')document.documentElement.classList.add('dme-account-page');
if(path==='learning-hub.html')document.documentElement.classList.add('dme-learning-page');
if(path==='contact.html')document.documentElement.classList.add('dme-contact-page');
if(path==='supplier-sign-in.html')document.documentElement.classList.add('dme-supplier-auth-page');
const fontPreconnect=document.createElement('link');fontPreconnect.rel='preconnect';fontPreconnect.href='https://fonts.googleapis.com';document.head.append(fontPreconnect);const fontPreconnectStatic=document.createElement('link');fontPreconnectStatic.rel='preconnect';fontPreconnectStatic.href='https://fonts.gstatic.com';fontPreconnectStatic.crossOrigin='anonymous';document.head.append(fontPreconnectStatic);if(!document.querySelector('link[data-dmevia-brand-font]')){const brandFont=document.createElement('link');brandFont.rel='stylesheet';brandFont.href='https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap';brandFont.dataset.dmeviaBrandFont='true';document.head.append(brandFont)}
const active=path==='index.html'?'home':path==='how-it-works.html'?'how':path==='rule-radar.html'?'suite':path.includes('suppliers')?'suppliers':path==='learning-hub.html'?'learning':path==='supplier-sign-in.html'?'supplier-login':'';
const logo='<svg viewBox="0 0 48 54" aria-hidden="true"><defs><linearGradient id="dmeviaLandingPin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F3B64A"/><stop offset=".52" stop-color="#D66A28"/><stop offset="1" stop-color="#9D351F"/></linearGradient></defs><path d="M24 2.5C12 2.5 3.5 11.2 3.5 23c0 13.4 20.5 28.6 20.5 28.6S44.5 36.4 44.5 23C44.5 11.2 36 2.5 24 2.5Z" fill="url(#dmeviaLandingPin)" stroke="#8F321B" stroke-width="1.2"/><path d="M20.2 12.5h7.6v7.6h7.6v7.6h-7.6v7.6h-7.6v-7.6h-7.6v-7.6h7.6z" fill="#FFF8EF"/></svg>';
const nav='<div class="dme-unified-nav-inner"><a class="dme-unified-brand" href="dme-suppliers.html" aria-label="DMEvia Supplier Directory">'+logo+'<span>DME<span class="dme-brand-via">via</span></span></a><button class="dme-nav-toggle" type="button" aria-expanded="false" aria-controls="dme-unified-links" aria-label="Toggle navigation"><i></i><i></i><i></i></button><nav id="dme-unified-links" class="dme-unified-links" aria-label="Main navigation"><a data-key="home" href="dme-suppliers.html">Home</a><a data-key="how" href="how-it-works.html">How It Works</a><a data-key="suite" href="rule-radar.html">Rule Radar</a><a data-key="suppliers" href="dme-suppliers.html">DME Suppliers</a><a data-key="supplier-login" href="supplier-sign-in.html">Supplier Sign In →</a><a data-key="learning" href="learning-hub.html">Learning Hub</a><a class="dme-nav-cta" href="contact.html">Contact Us</a></nav></div>';
const chromeHeader=document.createElement('div');chromeHeader.className='dme-unified-header';chromeHeader.innerHTML=nav;
const existingHeader=document.querySelector('header:not(.hero)');
if(existingHeader){existingHeader.replaceWith(chromeHeader)}else{const heroHeader=document.querySelector('header.hero');if(heroHeader)heroHeader.before(chromeHeader);else document.body.prepend(chromeHeader)}
// Remove only legacy horizontal navigation; replace old rails with one consistent glass quick-navigation rail.
document.querySelectorAll('body > nav, body > header nav').forEach(el=>el.remove());
document.querySelectorAll('.glass-sidebar').forEach(el=>el.remove());
document.querySelectorAll('.supplier-access').forEach(el=>el.remove());
// The shared header is the sole navigation on desktop and mobile; no duplicate floating rail.
const toggle=document.querySelector('.dme-nav-toggle'),links=document.querySelector('.dme-unified-links');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));links.classList.toggle('is-open',open)});
document.addEventListener('click',e=>{if(!chromeHeader.contains(e.target)){toggle.setAttribute('aria-expanded','false');links.classList.remove('is-open')}});
// Footer rendering is owned exclusively by assets/dmevia-footer.js.
const bodyStyle=getComputedStyle(document.body),rootStyle=getComputedStyle(document.documentElement);
let probe=(rootStyle.getPropertyValue('--bg')||'').trim();
let dark=false;
if(probe.startsWith('#')){let h=probe.slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');if(h.length>=6){const c=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];dark=(.2126*c[0]+.7152*c[1]+.0722*c[2])/255<.48}}
else if(probe.startsWith('rgb')){const raw=probe.slice(probe.indexOf('(')+1,probe.indexOf(')')).split(',').map(Number);if(raw.length>=3&&(raw.length<4||raw[3]>.05))dark=(.2126*raw[0]+.7152*raw[1]+.0722*raw[2])/255<.48;else{const tc=bodyStyle.color.slice(bodyStyle.color.indexOf('(')+1,bodyStyle.color.indexOf(')')).split(',').map(Number);dark=(.2126*tc[0]+.7152*tc[1]+.0722*tc[2])/255>.62}}
else{const bg=bodyStyle.backgroundColor;const raw=bg.slice(bg.indexOf('(')+1,bg.indexOf(')')).split(',').map(Number);if(raw.length>=3&&(raw.length<4||raw[3]>.05))dark=(.2126*raw[0]+.7152*raw[1]+.0722*raw[2])/255<.48;else{const tc=bodyStyle.color.slice(bodyStyle.color.indexOf('(')+1,bodyStyle.color.indexOf(')')).split(',').map(Number);dark=(.2126*tc[0]+.7152*tc[1]+.0722*tc[2])/255>.62}}
document.documentElement.classList.add(dark?'dme-dark-theme':'dme-light-theme');
const cityPage=/(texas|arlington|austin|dallas|el-paso|fort-worth|houston|lubbock|plano|san-antonio)-dme-suppliers\\.html$/.test(path);
if(cityPage){document.documentElement.classList.add('dme-city-page')}else{document.documentElement.classList.remove('dme-dark-theme');document.documentElement.classList.add('dme-light-theme')}
const bar=document.createElement('div');bar.className='dme-scroll-progress';document.body.prepend(bar);
const rename=new Map([['Rule Radar','Compliance Suite'],['DME Suppliers','Supplier Directory'],['Explore Rule Radar','Explore Compliance Suite'],['Visit Rule Radar →','Explore Compliance Suite →']]);
document.querySelectorAll('header a,nav a,.menu a,.glass-sidebar a,footer a').forEach(el=>{const t=(el.textContent||'').trim();if(rename.has(t))el.textContent=rename.get(t)});
const topSections=[...document.querySelectorAll('main > .hero,main > section,main > article,body > .hero,body > section')].filter(el=>!el.closest('.dme-unified-header,.dme-unified-footer'));
topSections.forEach((el,i)=>{el.classList.add('dme-depth');el.style.setProperty('--dme-side',i%2===0?'1':'-1');if(el.matches('.hero'))el.classList.add('dme-depth-hero')});
document.querySelectorAll('.card,.panel,.texas-panel,.contact-box,.trust article,.step,.form-card,.course,.lesson,.category-card,.search-panel,.results-section,.join-section,.price-card,.suite-feature').forEach(el=>el.classList.add('dme-card-3d'));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('dme-depth-in')}),{threshold:.01,rootMargin:'12% 0px 12% 0px'});topSections.forEach(el=>observer.observe(el));
document.querySelectorAll('.hero').forEach(el=>{if(!el.querySelector('.dme-floating-orb')){const orb=document.createElement('span');orb.className='dme-floating-orb';orb.setAttribute('aria-hidden','true');el.append(orb)}});
let busy=false;function frame(){const vh=innerHeight,doc=document.documentElement,max=Math.max(1,doc.scrollHeight-vh);bar.style.setProperty('--dme-scroll',scrollY/max);if(!reduce){topSections.forEach(el=>{const r=el.getBoundingClientRect(),center=r.top+r.height/2,delta=(center-vh/2)/(vh*.95),v=Math.max(-1,Math.min(1,delta));const side=Number(el.style.getPropertyValue('--dme-side'))||1;el.style.setProperty('--dme-y',(v*28)+'px');el.style.setProperty('--dme-rot',(v*-3.5)+'deg');el.style.setProperty('--dme-roty',(v*side*2)+'deg');el.style.setProperty('--dme-scale',String(1-Math.min(.025,Math.abs(v)*.02)))});document.querySelectorAll('.dme-floating-orb').forEach((el,i)=>el.style.setProperty('--dme-parallax',(scrollY*(i%2?-.12:.1))+'px'))}busy=false}
addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame();
})();