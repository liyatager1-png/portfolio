(function(){
  const app = document.getElementById('app');
  const UI = {
    about:{en:'ABOUT',he:'אודות'}, talk:{en:"LET'S TALK",he:'בואו נדבר'}, back:{en:'BACK',he:'חזרה'},
    overview:{en:'(OVERVIEW)',he:'(על הפרויקט)'},
    education:{en:'(EDUCATION)',he:'(השכלה)'}, skills:{en:'(SKILLS)',he:'(כישורים)'}, contact:{en:'(CONTACT)',he:'(יצירת קשר)'}
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ICONS = {
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
    whatsapp:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.6z"/><path d="M9.2 8.6c.3-.6 1-.6 1.2 0l.5 1.3c.1.3 0 .6-.2.8l-.5.5c.6 1.2 1.6 2.2 2.8 2.8l.5-.5c.2-.2.5-.3.8-.2l1.3.5c.6.2.6.9 0 1.2-.8.5-1.9.6-2.8.1a8 8 0 0 1-3.9-3.9c-.4-.9-.3-2 .3-2.6z" fill="#fff" stroke="none"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r=".6" fill="#fff"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.6v.1M11.5 16.5v-6M11.5 13.2c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.6v3.4"/></svg>',
    cv:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M14 3.5v4h4M9.5 12.5h5M9.5 16h5"/></svg>'
  };

  // ---------- routing: #/en/ , #/he/work/echo , #/en/about ----------
  function parse(){
    const p = location.pathname.split('/').filter(Boolean);
    let lang = p[0]==='he'||p[0]==='en' ? p.shift() : (localStorage.getItem('lang')||'en');
    return {lang, page:p[0]||'home', id:p[1]};
  }
  const link = (lang,page,id) => '/'+lang+(page==='home'?'/':'/'+page+(id?'/'+id:''));

  function header(r){
    const other = r.lang==='en'?'he':'en';
    const here = r.page==='home'?link(other,'home'):link(other,r.page,r.id);
    return `<header class="hdr"><div class="hdr-row">
      <div class="hdr-side"><a class="pill ${r.page==='about'?'hidden':''}" href="${link(r.lang,'about')}">${UI.about[r.lang]}</a></div>
      <a class="hdr-name" href="${link(r.lang,'home')}">${SITE.name[r.lang]}</a>
      <div class="hdr-side end"><div class="lang ${r.lang}" dir="ltr" data-to="${here}"><span class="knob"></span>
        <a class="${r.lang==='en'?'on':''}" href="${here}">EN</a>
        <a class="${r.lang==='he'?'on':''}" href="${here}">עב</a>
      </div></div>
    </div><div class="hdr-line"></div></header>`;
  }

  function home(r){
    const L=r.lang;
    const item = (w,i)=>`<a class="item" data-cat="${w.cat}" href="${link(L,'work',w.id)}"><div class="c"><img src="${w.cover}" alt="${esc(w.short[L])}" loading="${i<16?'eager':'lazy'}"></div><span class="t">${esc(w.short[L])}</span></a>`;
    const LIST=WORKS;
    const COLS=8, rows=[];
    for(let i=0;i<LIST.length;i+=COLS) rows.push(LIST.slice(i,i+COLS));
    const legend=`<nav class="legend">${[{id:'',en:'All',he:'הכל'},...CATS].map(c=>`<button class="${(homeCat||'')===c.id?'on':''}" data-cat="${c.id}">${esc(c[L])}</button>`).join('')}</nav>`;
    const curName=homeCat?CATS.find(c=>c.id===homeCat)[L]:(L==='he'?'סינון':'Filter');
    const legendM=`<nav class="legend lm"><div class="lm-top"><button class="${homeCat?'':'on'}" data-cat="">${L==='he'?'הכל':'All'}</button><button class="lm-tg ${homeCat?'sel':''}" type="button"><span>${esc(curName)}</span><i></i></button></div><div class="lm-opts">${CATS.map(c=>`<button class="${homeCat===c.id?'on':''}" data-cat="${c.id}">${esc(c[L])}</button>`).join('')}</div></nav>`;
    const strip = rows.map((r,ri)=>`<div class="strip" style="--k:${r.length}">${r.map((w,j)=>item(w,ri*COLS+j)).join('')}</div>`).join('');
    const cards = LIST.map((w,i)=>`<a data-cat="${w.cat}" class="card ${w.cardFit==='contain'?'contain':''}" href="${link(L,'work',w.id)}"><img src="${w.card}" alt="" loading="${i<2?'eager':'lazy'}" style="${w.cardPos?'object-position:'+w.cardPos:''}"><span>${esc(w.short[L])}</span></a>`).join('');
    return `<main class="home ${homeCat?'filtered':''}">
      <div class="strip-wrap"><div class="sel-head">${legend}</div><div class="grid-home">${strip}</div></div>
      <div class="home-mobile">${legendM}<div class="cards">${cards}</div><a class="about-big" href="${link(L,'about')}">${UI.about[L]}</a></div>
    </main>`;
  }

  function backLink(L){ return `<a class="back" href="${link(L,'home')}"><span>${L==='he'?'→':'←'}</span><u>${UI.back[L]}</u></a>`; }

  function block(b,L){
    const cls = ['blk', b.width==='full'?'full':'', b.width==='half'?'half':'', b.tight?'tight':'', b.framed?'framed':''].join(' ');
    if(b.type==='image'){ const img=`<img src="${b.src}" alt="" loading="lazy">`; return `<div class="${cls}">${b.link?`<a href="${b.link}" target="_blank" rel="noopener">${img}</a>`:img}</div>`; }
    if(b.type==='pair') return `<div class="${cls} pair ${b.ratio==='natural'?'natural':''}">${b.items.map(s=>`<img src="${s}" alt="" loading="lazy">`).join('')}</div>`;
    if(b.type==='research'){ const t=b.t, g=k=>esc(t[k][L]);
      const nums=t.nums.map(n=>`<div class="rs-tile"><b style="color:${n.c}">${n.v}</b><span>${esc(n.l[L])}</span></div>`).join('');
      const fun=t.fun.map(f=>`<div class="rs-row"><span class="rs-lab">${esc(f.l[L])}</span><span class="rs-track"><span class="rs-bar" style="width:${(f.v/t.fun[0].v*100).toFixed(1)}%;background:${f.c}"></span></span><span class="rs-n" style="color:${f.c}">${f.v}</span></div>`).join('');
      const dec=t.dec.map(d=>`<div class="rs-dec"><i style="background:${d.c}"></i><div><b>${esc(d.h[L])}</b><span>${esc(d.s[L])}</span></div></div>`).join('');
      return `<div class="${cls} full rs">${b.label?`<div class="lab">${esc(b.label[L])}</div>`:''}<div class="rs-box"><div class="rs-hd"><div class="rs-eye">${g('eye')}</div><h3>${g('title')}</h3></div>
        <div class="rs-card rs-prob"><h4>${g('probH')}</h4><p>${g('probP')}</p></div>
        <div class="rs-nums">${nums}</div>
        <div class="rs-card rs-fun"><h4>${g('funH')}</h4>${fun}</div>
        <div class="rs-card rs-decs"><h4>${g('decH')}</h4>${dec}</div>
        <div class="rs-card rs-chg"><h4>${g('chgH')}</h4><p>${g('chgP')}</p><p class="rs-next">${g('next')}</p></div></div></div>`; }
    if(b.type==='text') return `<div class="${cls}">${b.label?`<div class="lab">${esc(b.label[L])}</div>`:''}<p class="txt">${esc(b.text[L])}</p></div>`;
    if(b.type==='row') return `<div class="${cls} row-imgs">${b.items.map(([src,r])=>`<img src="${typeof src==='object'?src[L]:src}" alt="" loading="lazy" style="flex:${r} 1 0;aspect-ratio:${r}">`).join('')}</div>`;
    if(b.type==='deck') return `<div class="blk full deck">
      <div class="dk-tabs">${b.decks.map((d,i)=>`<button class="${i===0?'on':''}" data-i="${i}" style="--dc:${d.color}">${esc(d.name[L].split(' - ')[0])}</button>`).join('')}</div>
      ${b.decks.map((d,i)=>`<div class="dk-pane ${i===0?'on':''}" style="--dc:${d.color}">
        <p class="dk-name">${esc(d.name[L])}</p><p class="dk-desc">${esc(d.desc[L])}</p>
        <div class="dk-cards">${d.cards.map(c=>`<button class="dk-card" aria-label="flip"><span class="in"><img class="b" src="img/deck/c${c}b.jpg" alt="" loading="lazy"><img class="f" src="img/deck/c${c}f.jpg" alt="" loading="lazy"></span></button>`).join('')}</div>
      </div>`).join('')}
      <p class="dk-hint">${esc(b.hint[L])}</p>
    </div>`;
    if(b.type==='book') return `<div class="blk full book" data-i="0">
      <div class="lab">${esc(b.label[L])}</div>
      <div class="book-stage">
        <button class="bk-prev" aria-label="previous">${L==='he'?'→':'←'}</button>
        <div class="bk-page">${b.pages.map((src,i)=>`<img src="${src}" alt="" loading="${i<2?'eager':'lazy'}" class="${i===0?'on':''}">`).join('')}</div>
        <button class="bk-next" aria-label="next">${L==='he'?'←':'→'}</button>
      </div>
      <div class="bk-count"><span>1</span> / ${b.pages.length}</div>
      <div class="bk-thumbs">${b.pages.map((src,i)=>`<button class="${i===0?'on':''}" data-i="${i}"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>
    </div>`;
    if(b.type==='link') return `<div class="${cls}"><a class="u-link" href="${b.url}" target="_blank" rel="noopener">${esc(b.text[L])}</a></div>`;
    if(b.type==='swatches') return `<div class="${cls} tight"><div class="swatches">${b.colors.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div>`;
    if(b.type==='loop' && b.srcWide){ const desk=matchMedia('(min-width:821px)').matches; return desk
      ? `<div class="${cls} loop wide"><video src="${b.srcWide}" autoplay muted loop playsinline preload="metadata"></video></div>`
      : `<div class="${cls} loop"><video src="${b.src}" autoplay muted loop playsinline preload="metadata"></video></div>`; }
    if(b.type==='loop') return `<div class="${cls} loop ${b.wide?'wide':''}"><video src="${b.src}" autoplay muted loop playsinline preload="metadata"></video></div>`;
    if(b.type==='films') return `<div class="${cls} films">${b.items.map(f=>`<div class="film" data-src="${f.src}"><img src="${f.poster}" alt=""><span class="play"></span><span class="fl">${esc(f.label[L])}</span></div>`).join('')}</div>`;
    if(b.type==='film') return `<div class="${cls}"><div class="film" data-src="${b.src}"><img src="${b.poster}" alt=""><span class="play"></span><span class="fl">${esc(b.label[L])}</span></div></div>`;
    return '';
  }

  function work(r){
    const L=r.lang, w=WORKS.find(x=>x.id===r.id); if(!w) return home(r);
    let hero='';
    if(w.heroVideos) hero=`<div class="p-hero videos">${w.heroVideos.map(v=>`<video src="${v}" autoplay muted loop playsinline preload="metadata"></video>`).join('')}</div>`;
    else if(w.heroPair) hero=`<div class="p-hero pair">${w.heroPair.map(s=>`<img src="${s}" alt="">`).join('')}</div>`;
    else hero=`<div class="p-hero"><img src="${w.hero}" alt="${esc(w.title[L])}"></div>`;
    const meta = w.meta.map(m=>`<div><dt>${esc(m.k[L])}</dt><dd>${esc(m.v[L])}</dd></div>`).join('');
    const ovLink = w.overviewLink?`<a class="ov-link" style="${w.overviewLink.color?'--lc:'+w.overviewLink.color:''}" href="${w.overviewLink.url}" target="_blank" rel="noopener">${esc(w.overviewLink.text[L])}</a>`:'';
    return `<main class="proj">
      ${backLink(L)}
      <h1 class="p-title">${esc(w.title[L])}</h1>
      <p class="p-sub">${esc(w.subtitle[L])}</p>
      <dl class="meta">${meta}</dl>
      ${hero}
      <section class="row"><div class="lab">${UI.overview[L]}</div><div class="body"><p class="ov-text">${esc(w.overview[L])}</p>${ovLink}</div></section>
      <div class="blocks">${w.blocks.map(b=>block(b,L)).join('')}</div>
      <div class="end-back">${backLink(L)}</div>
      <div class="home-mobile"><a class="about-big" href="${link(L,'about')}">${UI.about[L]}</a></div>
    </main>`;
  }

  function about(r){
    const L=r.lang, A=SITE.about;
    const c=[['mail','mailto:'+SITE.email],['whatsapp','https://wa.me/'+SITE.whatsapp],['instagram','https://www.instagram.com/'+SITE.instagram+'/'],['linkedin','https://www.linkedin.com/in/'+SITE.linkedin+'/'],['cv',SITE.cv]];
    return `<main class="about">
      <div class="ab-hero">
        <h1 class="ab-words">${A.words[L].map(esc).join('<br>')}</h1>
        <img class="ab-photo" src="${A.portrait}" alt="${esc(SITE.name[L])}">
        <p class="ab-text">${esc(A.text[L])}</p>
      </div>
      <div class="ab-cols">
        <div><h4>${UI.education[L]}</h4><p>${esc(A.education[L])}</p></div>
        <div><h4>${UI.skills[L]}</h4><p class="chips">${A.skills[L].split('\n').map(line=>line.split(' · ').map((x,i,arr)=>`<span>${esc(x)}${i<arr.length-1?'&nbsp;·':''}</span>`).join(' ')).join('<br>')}</p></div>
        <div><h4>${UI.contact[L]}</h4><div class="contact">${c.map(([k,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${k}">${ICONS[k]}</a>`).join('')}</div></div>
      </div>
    </main>`;
  }

  function start(r){
    const L=r.lang, B=SITE.brief;
    return `<main class="start">
      <h1 class="st-title">${esc(B.title[L])}</h1>
      <p class="st-intro">${esc(B.intro[L])}</p>
      <form class="st-form" novalidate>
        <div class="st-grid2">
        ${B.questions.map(q=>`<fieldset class="st-f-${q.key}" data-key="${q.key}" data-multi="${q.multi?1:0}"><div class="st-dd"><button type="button" class="st-dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="ql">${esc(q.label[L])}</span><span class="tag"><span class="v" data-ph="${esc(B.pick[L])}">${esc(B.pick[L])}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></button><ul class="st-dd-list" role="listbox"${q.multi?' aria-multiselectable="true"':''}>${q.options.map((o,i)=>`<li role="option" data-i="${i}" aria-selected="false">${esc(o[L])}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></li>`).join('')}</ul></div></fieldset>`).join('')}
          <input class="st-in" name="name" autocomplete="name" required placeholder="${esc(B.name[L])} *" aria-label="${esc(B.name[L])}">
          <input class="st-in" name="contact" autocomplete="email" required placeholder="${esc(B.contact[L])} *" aria-label="${esc(B.contact[L])}">
          <textarea class="st-in st-f-about" name="about" rows="2" placeholder="${esc(B.about[L])}" aria-label="${esc(B.about[L])}"></textarea>
        </div>
        <p class="st-msg" role="status"></p>
        <button class="st-btn" type="submit">${esc(B.submit[L])}</button>
      </form>
      <div class="st-thanks" hidden><p class="t1">${esc(B.thanks[L])}</p><p class="t2">${esc(B.thanks2[L])}</p></div>
    </main>`;
  }

  let homeCat='';
  const scrollMem = {};
  let switching = false;
  let last = null;
  function render(){
    const r=parse();
    if(last && last.page==='home') scrollMem[last.lang]=window.scrollY;
    localStorage.setItem('lang',r.lang);
    document.documentElement.lang=r.lang; document.documentElement.dir=r.lang==='he'?'rtl':'ltr';
    const view = r.page==='work'?work(r):r.page==='about'?about(r):r.page==='start'?start(r):home(r);
    app.innerHTML = header(r)+view+`<div class="fs"><button class="x" aria-label="close">✕</button><video controls playsinline></video></div>`;
    const w = r.page==='work'&&WORKS.find(x=>x.id===r.id);
    document.title = (w? w.title[r.lang]+' - ':r.page==='start'?SITE.brief.title[r.lang]+' - ':'')+SITE.name[r.lang];
    const can=document.querySelector('link[rel=canonical]'); if(can) can.href='https://liyatager.com'+location.pathname;
    const md=document.querySelector('meta[name=description]'); if(md&&w) md.content=w.subtitle[r.lang]+' - '+w.overview[r.lang];
    window.scrollTo(0, r.page==='home' && scrollMem[r.lang] ? scrollMem[r.lang] : 0);
    bind(); last=r;
    if(switching){ switching=false; document.body.classList.remove('switching'); document.body.classList.add('switched'); requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('switched'))); }
  }

  function bind(){
    app.querySelectorAll('.p-hero img,.blk img').forEach(im=>{ const go=()=>{ try{ if(im.naturalWidth/im.naturalHeight>=im.clientWidth/im.clientHeight-0.01) return; const N=24,c=document.createElement('canvas'); c.width=c.height=N; const x=c.getContext('2d'); x.drawImage(im,0,0,N,N); const d=x.getImageData(0,0,N,N).data; const px=[]; for(let y=0;y<N;y++) for(const cx of [0,N-1]){ const k=(y*N+cx)*4; px.push([d[k],d[k+1],d[k+2]]); } const m=[0,1,2].map(q=>px.reduce((a,p)=>a+p[q],0)/px.length); const dev=Math.max(...px.map(p=>Math.abs(p[0]-m[0])+Math.abs(p[1]-m[1])+Math.abs(p[2]-m[2]))); if(dev<30){ im.style.objectFit='contain'; im.style.backgroundColor=`rgb(${m.map(Math.round).join(',')})`; } else im.style.objectFit='cover'; }catch(e){} }; im.complete?go():im.addEventListener('load',go,{once:true}); });
    const applyCat=()=>{ const m=app.querySelector('main'); if(!m) return; m.classList.toggle('filtered',!!homeCat); m.querySelectorAll('[data-cat]').forEach(e=>{ if(e.tagName==='BUTTON') e.classList.toggle('on',(e.dataset.cat||'')===homeCat); else e.classList.toggle('dim',!!homeCat&&e.dataset.cat!==homeCat); }); };
    app.querySelectorAll('.lm-tg').forEach(t=>t.addEventListener('click',()=>t.closest('.lm').classList.toggle('open')));
    app.querySelectorAll('.legend button[data-cat]').forEach(b=>b.addEventListener('click',()=>{ homeCat=b.dataset.cat; applyCat(); const lm=app.querySelector('.lm'); if(lm){ lm.classList.remove('open'); const t=lm.querySelector('.lm-tg'); t.classList.toggle('sel',!!homeCat); t.querySelector('span').textContent=homeCat?CATS.find(c=>c.id===homeCat)[document.documentElement.lang]:(document.documentElement.lang==='he'?'סינון':'Filter'); } const c=app.querySelector('.home-mobile .cards'); if(c&&c.offsetParent&&homeCat){ const t=c.getBoundingClientRect().top+window.scrollY-110; if(window.scrollY>t) window.scrollTo({top:t,behavior:'smooth'}); } }));
    applyCat();
    app.querySelectorAll('.strip').forEach(strip=>{
      {
      strip.querySelectorAll('.item').forEach(it=>{
        it.addEventListener('mouseenter',()=>{ strip.querySelectorAll('.item.on').forEach(x=>x.classList.remove('on')); it.classList.add('on'); strip.classList.add('hov'); });
        it.addEventListener('mouseleave',()=>{ it.classList.remove('on'); strip.classList.remove('hov'); });
      });
      }
    });
    const st=app.querySelector('.start');
    if(st){
      const L=document.documentElement.lang, B=SITE.brief, sel={}, f=st.querySelector('form'), msg=st.querySelector('.st-msg'), btn=st.querySelector('.st-btn');
      const closeAll=except=>st.querySelectorAll('.st-dd.open').forEach(d=>{ if(d!==except){ d.classList.remove('open'); d.querySelector('.st-dd-btn').setAttribute('aria-expanded','false'); } });
      st.querySelectorAll('fieldset').forEach(fs=>{
        const k=fs.dataset.key, multi=fs.dataset.multi==='1', q=B.questions.find(x=>x.key===k), dd=fs.querySelector('.st-dd'), btn=dd.querySelector('.st-dd-btn'), v=btn.querySelector('.v'), lis=[...dd.querySelectorAll('li')];
        btn.onclick=e=>{ e.stopPropagation(); const o=!dd.classList.contains('open'); closeAll(dd); dd.classList.toggle('open',o); btn.setAttribute('aria-expanded',o); };
        lis.forEach(li=>li.onclick=e=>{ e.stopPropagation(); const i=+li.dataset.i; let s=sel[k]||[];
          if(multi) s=s.includes(i)?s.filter(x=>x!==i):[...s,i]; else s=[i];
          sel[k]=s; lis.forEach(x=>x.setAttribute('aria-selected',s.includes(+x.dataset.i)));
          v.textContent=s.length?s.map(j=>q.options[j][L]).join(', '):v.dataset.ph; dd.classList.toggle('has',s.length>0);
          dd.classList.remove('open'); btn.setAttribute('aria-expanded','false'); });
      });
      if(!window.__stdd){ window.__stdd=1; document.addEventListener('click',()=>document.querySelectorAll('.st-dd.open').forEach(d=>{ d.classList.remove('open'); d.querySelector('.st-dd-btn').setAttribute('aria-expanded','false'); })); }
      f.querySelectorAll('input').forEach(x=>x.addEventListener('input',()=>{ msg.textContent=''; }));
      f.onsubmit=async e=>{
        e.preventDefault();
        const name=f.name.value.trim(), contact=f.contact.value.trim();
        if(!name||!contact){ msg.textContent=B.required[L]; (name?f.contact:f.name).focus(); return; }
        const data={ _subject:B.subject.he+' - '+name, _template:'table', _captcha:'false', 'שם':name, 'טלפון / מייל':contact };
        B.questions.forEach(q=>{ const v=(sel[q.key]||[]).map(i=>q.options[i].he); if(v.length) data[q.label.he.replace('?','')]=v.join(', '); });
        if(f.about.value.trim()) data['על הפרויקט']=f.about.value.trim();
        data['שפת האתר']=L==='he'?'עברית':'אנגלית';
        if(/@/.test(contact)) data._replyto=contact;
        msg.textContent=''; btn.disabled=true; btn.textContent=B.sending[L];
        const done=()=>{ f.hidden=true; st.querySelector('.st-intro').hidden=true; st.querySelector('.st-thanks').hidden=false; window.scrollTo({top:0,behavior:'smooth'}); };
        const text=Object.entries(data).filter(([k])=>k[0]!=='_').map(([k,v])=>k+': '+v).join('\n');
        const post=async(url,body)=>{ const c=new AbortController(), t=setTimeout(()=>c.abort(),10000);
          try{ const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body),signal:c.signal}); const j=await r.json().catch(()=>({})); return r.ok && String(j.success)!=='false'; } catch(_){ return false; } finally{ clearTimeout(t); } };
        let ok=false;
        if(SITE.web3formsKey) ok=await post('https://api.web3forms.com/submit',{access_key:SITE.web3formsKey,subject:data._subject,from_name:name,replyto:data._replyto||'',message:text});
        if(!ok) ok=await post('https://formsubmit.co/ajax/'+SITE.email,data);
        if(ok){ done(); return; }
        // service down: offer ready-made message by email / WhatsApp so no inquiry is lost
        btn.disabled=false; btn.textContent=B.submit[L];
        msg.innerHTML=esc(B.fallback[L])+` <a href="mailto:${SITE.email}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(text)}">${esc(B.viaMail[L])}</a> · <a target="_blank" rel="noopener" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}">${esc(B.viaWa[L])}</a>`;
      };
      if(new URLSearchParams(location.search).get('sent')==='1'){ f.hidden=true; st.querySelector('.st-intro').hidden=true; st.querySelector('.st-thanks').hidden=false; }
    }
    app.querySelectorAll('.deck').forEach(dk=>{
      const tabs=[...dk.querySelectorAll('.dk-tabs button')], panes=[...dk.querySelectorAll('.dk-pane')];
      tabs.forEach((t,i)=>t.onclick=()=>{ tabs.forEach((x,j)=>x.classList.toggle('on',i===j)); panes.forEach((p,j)=>p.classList.toggle('on',i===j)); });
      dk.querySelectorAll('.dk-card').forEach(c=>c.onclick=()=>c.classList.toggle('flip'));
    });
    app.querySelectorAll('.book').forEach(bk=>{
      const imgs=[...bk.querySelectorAll('.bk-page img')], th=[...bk.querySelectorAll('.bk-thumbs button')], n=imgs.length, cnt=bk.querySelector('.bk-count span');
      let i=0;
      const show=k=>{ i=(k+n)%n; imgs.forEach((im,j)=>im.classList.toggle('on',j===i)); th.forEach((t,j)=>t.classList.toggle('on',j===i)); cnt.textContent=i+1; const t=th[i]; t.parentNode.scrollTo({left:t.offsetLeft-t.parentNode.clientWidth/2+t.clientWidth/2,behavior:'smooth'}); };
      bk.querySelector('.bk-prev').onclick=()=>show(i-1);
      bk.querySelector('.bk-next').onclick=()=>show(i+1);
      bk.querySelector('.bk-page').onclick=()=>show(i+1);
      th.forEach((t,j)=>t.onclick=()=>show(j));
      let x0=null; const pg=bk.querySelector('.bk-page');
      pg.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
      pg.addEventListener('touchend',e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)<40) return; const rtl=document.documentElement.dir==='rtl'; show(i+((dx<0)!==rtl?1:-1)); });
    });
    const fs=app.querySelector('.fs'), v=fs.querySelector('video');
    app.querySelectorAll('.film').forEach(f=>f.addEventListener('click',()=>{
      v.src=f.dataset.src; v.currentTime=0; fs.classList.add('on'); v.muted=false; v.play().catch(()=>{});
    }));
    const close=()=>{v.pause(); fs.classList.remove('on');};
    fs.querySelector('.x').addEventListener('click',close);
    document.onkeydown=e=>{ if(e.key==='Escape') close(); };
    const lang=app.querySelector('.lang');
    lang.addEventListener('click',e=>{
      e.preventDefault();
      if(lang.classList.contains('busy')) return;
      lang.classList.add('busy');
      const toHe=lang.classList.contains('en');
      lang.classList.toggle('en',!toHe); lang.classList.toggle('he',toHe);
      document.body.classList.add('switching');
      setTimeout(()=>{ switching=true; go(lang.dataset.to); },320);
    });
  }

  function go(url){ history.pushState(null,'',url); render(); }
  window.addEventListener('popstate',render);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a'); if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank') return;
    const h=a.getAttribute('href')||''; if(!/^\/(en|he)(\/|$)/.test(h)) return;
    if(a.closest('.lang')) return;
    e.preventDefault(); go(h);
  });
  // old #/ links keep working
  if(location.hash.startsWith('#/')) history.replaceState(null,'',location.hash.slice(1));
  if(!/^\/(en|he)(\/|$)/.test(location.pathname)) history.replaceState(null,'',link(localStorage.getItem('lang')||'en','home'));
  render();
})();
