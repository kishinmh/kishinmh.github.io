(function(){const mq=window.matchMedia('(max-width:760px)');function fold(){for(const id of ['academic-career','profile-navigation'])document.getElementById(id).open=!mq.matches;}fold();if(mq.addEventListener)mq.addEventListener('change',fold);else mq.addListener(fold);})();

(function () {
  const root = document.getElementById('patel-website');
  const news = window.PATEL_NEWS || [];
const teachingEntries = [
  {date:'2024 · TTIJ, Nagoya',title:'Algorithmic Game Theory',text:'I designed and taught this graduate mini-course at the Toyota Technological Institute in Nagoya.'},
  {date:'2026 · Yale',title:'Differential privacy and private diffusion',text:'I gave this guest lecture for the Big Data Summer Immersion at Yale (BDSY) program.',href:'https://kkpatel.ttic.edu/BDSY26.pdf',linkLabel:'Lecture slides'},
  {date:'2022 & 2024 · TTIC',title:'Convex Optimization',text:'As a teaching assistant, I helped develop slides, assignments, and exams. I also taught lectures and tutorials and coordinated grading.'},
  {date:'2023 · TTIC',title:'Mathematical Toolkit',text:'As a teaching assistant, I helped design and grade assignments, led weekly tutorials, and held office hours.'},
  {date:'2023 · UAI',title:'Online Optimization Meets Federated Learning',text:'Aadirupa Saha and I taught this tutorial at the Conference on Uncertainty in Artificial Intelligence.'},
  {date:'2020–2021 · TTIC',title:'Research at TTIC Colloquium',text:'As a teaching assistant, I introduced colloquium speakers and supervised first-year PhD students as they wrote their reports.'}
];
const workshopEntries = [
  {date:'Feb 2026 · Simons Institute',title:'Learning from Heterogeneous Sources',contributors:'Co-organized with John Duchi, Virginia Smith, and Nathan Srebro.',text:'Researchers in optimization, learning theory, and statistics came together to ask which differences across data sources matter for collaborative learning. We compared what existing theory guarantees with how the methods perform in practice. I helped shape the program, invited speakers, chaired sessions, and designed and led the open-problems session.',href:'https://simons.berkeley.edu/workshops/learning-heterogeneous-sources'},
  {date:'Aug 2025 · TTIC',title:'Incentives for Collaborative Learning and Data Sharing',contributors:'Co-organized with Sarah Cen, Kate Donahue, Sai Praneeth Karimireddy, Han Shao, and Xinyi Xu.',text:'What makes sharing data worthwhile, even for competitors? We examined how buyers value data and models, what sellers should receive in return, and how privacy, ownership, and the law shape those exchanges. I helped write the proposal, plan the program, invite speakers, support participants, and lead discussions.',href:'https://sites.google.com/ttic.edu/incentivesdatasharing/home'},
  {date:'Sep 2023 · TTIC',title:'New Frontiers in Federated Learning',contributors:'Co-organized with Aadirupa Saha, Lingxiao Wang, Nathan Srebro, and Zheng Xu.',text:'We examined how well federated learning methods live up to their theoretical guarantees in practice, particularly when they must train efficiently and protect privacy. We also discussed what makes collaboration fair and which incentives give people a reason to participate. I helped write the proposal, organize invited and contributed talks and posters, support participants, and plan discussions.',href:'https://sites.google.com/view/tticfl-summerworkshop2023/home'}
];


  const mk = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function animate(el) {
    if (!reducedMotion.matches && el.animate) el.animate(
      [{opacity:.65, transform:'translateY(4px)'}, {opacity:1, transform:'translateY(0)'}],
      {duration:210, easing:'ease-out'}
    );
  }
  // One news list changes its collapsed count at the same breakpoint as the layout.
  const wide = window.matchMedia('(min-width: 1180px)');
  const newsRoot = document.getElementById('news-content'); newsRoot.replaceChildren();
  const mainNews = mk('ul','pp-news-list');
  const extra = mk('div','pp-news-extra'); extra.id = 'news-archive';
  const inner = mk('div'); const archive = mk('ul','pp-news-list');
  inner.append(archive); extra.append(inner);
  const newsButton = mk('button','pp-news-more','Show all news'); newsButton.type = 'button';
  newsButton.setAttribute('aria-controls',extra.id);
  let newsExpanded = false;
  const newsDialog = document.getElementById('full-news-dialog');
  const closeNewsButton = document.getElementById('full-news-close');
  const dialogList = newsDialog.querySelector('.pp-dialog-news-list');
  function closeNewsArchive(restoreFocus=true) {
    if (!newsDialog.hasAttribute('open')) return;
    if (typeof newsDialog.close === 'function') newsDialog.close();
    else newsDialog.removeAttribute('open');
    dialogList.replaceChildren();
    if (restoreFocus) newsButton.focus({preventScroll:true});
    showNewsState();
  }
  function openNewsArchive() {
    dialogList.replaceChildren(...news.map(newsItem));
    if (typeof newsDialog.showModal === 'function') newsDialog.showModal();
    else newsDialog.setAttribute('open','');
    dialogList.scrollTop=0;
    closeNewsButton.focus({preventScroll:true});
    showNewsState();
  }
  closeNewsButton.addEventListener('click',() => closeNewsArchive());
  newsDialog.addEventListener('cancel',e => {e.preventDefault(); closeNewsArchive();});
  newsDialog.addEventListener('keydown',e => {
    if (e.key==='Escape' && !e.defaultPrevented) {e.preventDefault(); closeNewsArchive();}
  });
  function newsItem(entry) {
    const today = new Date().toISOString().slice(0,10);
    const upcoming = entry.date.length===10 && entry.date>today;
    const li = mk('li','pp-news-item'+(upcoming ? ' pp-upcoming' : ''));
    const date = mk('time',null,entry.label);
    date.setAttribute('datetime',entry.date);
    if (upcoming) date.append(mk('span','pp-upcoming-label','Upcoming'));
    const content = mk('span');
    entry.content.forEach(part => {
      if (typeof part==='string') content.append(document.createTextNode(part));
      else {
        const a = mk('a',null,part.text);
        a.href=part.href;
        content.append(a);
      }
    });
    li.append(date,content);
    return li;
  }
  function showNewsState() {
    newsButton.setAttribute('aria-controls',wide.matches?extra.id:newsDialog.id);
    if (wide.matches) newsButton.removeAttribute('aria-haspopup');
    else newsButton.setAttribute('aria-haspopup','dialog');
    newsButton.setAttribute('aria-expanded',String(wide.matches?newsExpanded:newsDialog.hasAttribute('open')));
    extra.setAttribute('aria-hidden',String(!newsExpanded));
    extra.inert = !newsExpanded;
    extra.classList.toggle('open',newsExpanded);
    newsButton.textContent = newsExpanded ? 'Show less' : 'Show all news';
  }
  function renderNews() {
    const homeContainer = document.getElementById('home');
    const center = homeContainer.querySelector('.pp-home-center');
    const rail = newsRoot.closest('.pp-news');
    if (wide.matches) {
      if (rail.parentNode !== homeContainer) homeContainer.appendChild(rail);
    } else if (rail.parentNode !== center) {
      center.insertBefore(rail, center.querySelector('.pp-research-content'));
    }
    closeNewsArchive(false);
    newsExpanded = false;
    const limit = wide.matches ? 10 : 3;
    newsRoot.dataset.visibleCount = String(limit);
    mainNews.replaceChildren(); archive.replaceChildren();
    news.forEach((entry,i) => {
      if (i<limit) mainNews.append(newsItem(entry));
      else if (wide.matches) archive.append(newsItem(entry));
    });
    showNewsState();
  }
  newsButton.addEventListener('click',() => {
    if(!wide.matches) {openNewsArchive(); return;}
    newsExpanded = !newsExpanded; showNewsState();
  });
  newsRoot.append(mainNews,extra,newsButton);
  if (wide.addEventListener) wide.addEventListener('change',renderNews);
  else if (wide.addListener) wide.addListener(renderNews);
  renderNews();

  const hear = document.getElementById('hear-name');
  const pron = document.getElementById('pronunciation-note');
  const audio = document.getElementById('name-audio');
  const pronunciationStatus = document.getElementById('pronunciation-status');
  const hideIPA = document.getElementById('hide-ipa');
  const resetPlayer = () => {
    hear.textContent='Hear my name';
    hear.setAttribute('aria-expanded','false');
    pron.hidden=true;
    pronunciationStatus.textContent='';
  };
  const readyToReplay = () => {
    hear.textContent='Replay my name';
    pronunciationStatus.textContent='';
  };
  hear.hidden=false;
  audio.addEventListener('ended',readyToReplay);
  audio.addEventListener('error',() => {
    if (!pron.hidden) {
      readyToReplay();
      pronunciationStatus.textContent='Audio unavailable. The IPA is shown above.';
    }
  });
  hideIPA.addEventListener('click',() => {
    audio.pause(); audio.currentTime=0;
    resetPlayer(); hear.focus();
  });
  hear.addEventListener('click',async () => {
    pron.hidden=false;
    hear.setAttribute('aria-expanded','true');
    if(!audio.paused) { audio.pause(); audio.currentTime=0; readyToReplay(); return; }
    try {
      await audio.play();
      if (pron.hidden || audio.paused) return;
      hear.textContent='Stop pronunciation';
      pronunciationStatus.textContent='Playing pronunciation.';
    } catch {
      if (pron.hidden) return;
      readyToReplay();
      pronunciationStatus.textContent='Audio unavailable. The IPA is shown above.';
    }
  });
  const bio = document.getElementById('short-bio');
  const openBio = document.getElementById('open-bio');
  const closeBio = document.getElementById('close-bio');
  const copyStatus = document.getElementById('copy-status');
  openBio.addEventListener('click',() => {
    copyStatus.textContent = '';
    document.getElementById('manual-copy').hidden = true;
    if (bio.showModal) bio.showModal(); else bio.setAttribute('open','');
    closeBio.focus();
  });
  function closeDialog() {
    if (bio.close) bio.close(); else bio.removeAttribute('open');
    openBio.focus();
  }
  closeBio.addEventListener('click',closeDialog);
  bio.addEventListener('close',() => openBio.focus());
  bio.addEventListener('click',e => { if (e.target === bio) {
    const bounds = bio.getBoundingClientRect();
    if (e.clientX<bounds.left || e.clientX>bounds.right || e.clientY<bounds.top || e.clientY>bounds.bottom) closeDialog();
  }});
  document.getElementById('copy-bio').addEventListener('click',async () => {
    const text = [...document.querySelectorAll('#bio-text p')].map(p => p.textContent.trim()).join('\n\n');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = 'Bio copied.';
    } catch {
      const fallback = document.getElementById('bio-copy-text');
      fallback.value = text;
      document.getElementById('manual-copy').hidden = false;
      fallback.focus(); fallback.select();
      copyStatus.textContent = 'Please copy the selected text below.';
    }
  });

  const home = root.querySelector('.pp-home');
  const sub = root.querySelector('.pp-subpage');
  function externalLink(label, href, cls) {
    const link = mk('a',cls,label);
    link.href=href; link.target='_blank'; link.rel='noopener';
    return link;
  }
  function fillEntries(entries, kind) {
    const group=mk('div','pp-entry-list pp-'+kind+'-list');
    entries.forEach(entry => {
      const item=mk('article','pp-community-entry');
      const body=mk('div','pp-entry-body'); const heading=mk('h3');
      if(entry.href && !entry.linkLabel) heading.append(externalLink(entry.title,entry.href));
      else heading.textContent=entry.title;
      body.append(heading);
      if(entry.contributors) body.append(mk('p','pp-contributors',entry.contributors));
      body.append(mk('p',null,entry.text));
      if(entry.linkLabel) body.append(externalLink(entry.linkLabel+' ↗',entry.href,'pp-text-link'));
      item.append(mk('p','pp-eyebrow',entry.date),body); group.append(item);
    });
    sub.append(group);
  }
  function fillSubpage(page) {
    sub.replaceChildren();
    if(page==='teaching') {
      sub.append(mk('p','pp-eyebrow','Teaching'),mk('h1',null,'Courses, lectures, and tutorials.'));
      sub.append(mk('p','pp-teaching-intro','I am prepared to teach introductory machine learning, mathematical foundations for machine learning, convex optimization, and statistical learning theory. At the graduate level, I would also like to offer courses in distributed optimization, differential privacy, algorithmic game theory, and data economics.'),
        mk('h2','pp-teaching-experience','Teaching experience'));
      fillEntries(teachingEntries,'teaching');
    }
    if(page==='workshops') {
      sub.append(mk('p','pp-eyebrow','Workshop organization'),mk('h1',null,'Workshops on collaborative learning'));
      fillEntries(workshopEntries,'workshops');
    }
    if(page==='miscellany') {
      sub.append(mk('p','pp-eyebrow','Miscellany'),mk('h2',null,'Food, art, and culture.'),mk('p',null,'A place for occasional notes, discoveries, and longer reflections beyond research.'),mk('p','pp-empty-note','First notes to come.'));
    }
    const back=mk('a','pp-back','Back to home'); back.href='#home'; back.dataset.page='home';
    const backRow=mk('p','pp-back-row'); backRow.append(back); sub.append(backRow);
  }
  let activePage='';
  const pageTitles={home:'Collaborative Machine Learning',teaching:'Teaching',workshops:'Workshop organization',miscellany:'Miscellany'};
  function navigate(page, moveFocus=false) {
    const papersRequested=page==='papers';
    if(papersRequested || !Object.hasOwn(pageTitles,page)) page='home';
    const selectedRoute=papersRequested?'papers':page;
    const changed=activePage!==page;
    if(page!=='home') closeNewsArchive(false);
    if(page!=='home' && changed) fillSubpage(page);
    home.hidden=page!=='home'; sub.hidden=page==='home'; activePage=page;
    root.querySelectorAll('.r4-nav [data-page]').forEach(n => {
      const selected=n.dataset.page===selectedRoute;
      n.classList.toggle('current',selected);
      if(selected) n.setAttribute('aria-current',papersRequested?'location':'page'); else n.removeAttribute('aria-current');
    });
    document.title='Kumar Kshitij Patel | '+pageTitles[page];
    if(papersRequested) document.dispatchEvent(new Event('patel:papers-overview'));
    if(moveFocus || papersRequested) {
      if (window.matchMedia('(max-width:760px)').matches) document.getElementById('profile-navigation').open=false;
      const target=document.getElementById(papersRequested?'papers-heading':'main-content');
      target.focus({preventScroll:true});
      if(target.scrollIntoView) target.scrollIntoView({block:'start',behavior:'auto'});
    }
    if(changed) animate(page==='home'?home:sub);
  }
  function readLocation() {
    if(window.location.hash==='#main-content') return;
    const page=window.location.hash.slice(1).split('/')[0];
    navigate(page);
  }
  root.addEventListener('click',e => {
    const link=e.target.closest('[data-page]');
    if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const href=link.getAttribute('href');
    if(window.location.hash!==href) {
      try { window.history.pushState({},'',href); } catch { window.location.hash=href; }
    }
    navigate(link.dataset.page,true);
  });
  window.addEventListener('popstate',readLocation);
  window.addEventListener('hashchange',readLocation);
  readLocation();

  const notice = document.getElementById('font-state');
  if (document.fonts) Promise.all([
    document.fonts.load('400 24px "Patel Eczar"','Kumar Kshitij Patel'),
    document.fonts.load('400 24px "Patel Eczar"','कुमार क्षितिज पटेल'),
    document.fonts.load('400 18px "Patel Karma"','Learning from heterogeneous data.'),
    document.fonts.load('700 18px "Patel Karma"','The Unreasonable Effectiveness of Local Updates.'),
    document.fonts.load('700 14px "Patel Karma"','Distinguished Paper Award')
  ]).then(loaded => {
    if (!loaded.every(faces => faces.length && faces.every(f => f.status === 'loaded'))) throw new Error('Font unavailable');
  }).catch(() => { notice.hidden = false; notice.textContent = 'Some fonts could not load. Please refresh the page to try again.'; });
})();

(function () {
  'use strict';
  function start() {
    const el = id => document.getElementById(id);
    const data = JSON.parse(el('research-data').textContent);
    const tabs = el('research-tablist'), panel = el('research-topic-panel');
    const jump = el('paper-jump'), more = el('paper-more');
    const list = el('paper-list'), note = el('paper-note'), buttons = new Map();
    const make = (tag, cls, str) => {
      const elem = document.createElement(tag);
      if (cls) elem.className = cls;
      if (str != null) elem.textContent = str;
      return elem;
    };
    const link = (href, label, cls) => {
      const a = make('a', cls, label); a.href = href; return a;
    };
    const paperCount = n => n + (n === 1 ? ' paper' : ' papers');
    let topic = data.topics.find(t => t.id === 'privacy') || data.topics[0];
    let mode = 'fixed', expanded = false;
    function paperArticle(p) {
      const entry = make('article', 'pp-paper-entry');
      const venue = make('p', 'pp-paper-meta', p.venue || '');
      const heading = make('h3');
      if (p.isOverview || !p.href) heading.textContent = p.title;
      else heading.append(link(p.href, p.title));
      entry.append(venue, heading);
      if (p.authors) entry.append(make('p', 'pp-contributors', p.authors));
      if (p.authorNote) entry.append(make('p', 'pp-contribution-note', p.authorNote));
      if (p.summary) entry.append(make('p', 'pp-paper-summary', p.summary));
      if (p.award) entry.append(make('strong', 'pp-award', p.award));
      if (p.isOverview && p.href)
        entry.append(link(p.href, p.linkLabel || 'Project overview', 'pp-paper-alternate'));
      if (p.alternate && p.alternate.href)
        entry.append(link(p.alternate.href, p.alternate.label || 'Alternate version', 'pp-paper-alternate'));
      return entry;
    }
    function renderPapers() {
      const fixed = mode === 'fixed';
      const LIMIT = fixed ? 4 : 3;
      const ids = Array.from(new Set(fixed ? data.showcase : topic.papers)).filter(id => data.papers[id]);
      const visible = expanded ? ids : ids.slice(0, LIMIT);
      const scope = fixed ? 'Across all topics' : topic.short;
      el('list-label').textContent = scope + ' · ' + paperCount(ids.length);
      jump.textContent = 'View papers on ' + topic.short;
      jump.hidden = !fixed;
      list.replaceChildren(...visible.map(id => paperArticle(data.papers[id])));
      const stars = visible.some(id => !data.papers[id].authorNote && (data.papers[id].authors || '').includes('*'));
      note.textContent = stars ? '* Starred authors on the same paper contributed equally.' +
        (visible.includes('fairness') ? ' The IJCAI author list is alphabetical.' : '') : '';
      note.hidden = !stars;
      more.hidden = ids.length <= LIMIT;
      more.setAttribute('aria-expanded', String(expanded && ids.length > LIMIT));
      more.textContent = expanded ? 'Show fewer papers' :
        'Show ' + Math.max(0, ids.length - LIMIT) + ' more ' + (ids.length - LIMIT === 1 ? 'paper' : 'papers');
    }
    function renderParts(target, parts) {
      target.replaceChildren();
      for (const part of parts) {
        if (typeof part === 'string') { target.append(document.createTextNode(part)); continue; }
        if (part.strong) { target.append(make('strong','pp-guarantee',part.strong)); continue; }
        const p = data.papers[part.paper];
        target.append(link(p.href,part.text));
      }
    }
    function paintVision(t) {
      const sentence = t.description;
      if (!t.emphasis) el('topic-description').textContent = sentence;
      else {
        const offset = sentence.indexOf(t.emphasis);
        renderParts(el('topic-description'),[sentence.slice(0,offset),{strong:t.emphasis},sentence.slice(offset+t.emphasis.length)]);
      }
      renderParts(el('topic-proof'),t.proof);
    }

    function select(t, keyboard, initial = false) {
      const changed = t.id !== topic.id;
      topic = t;
      for (const [id, btn] of buttons) {
        const selected = id === t.id;
        btn.tabIndex = selected ? 0 : -1;
        btn.setAttribute('aria-selected', String(selected));
      }
      panel.setAttribute('aria-labelledby', buttons.get(t.id).id);
      el('topic-question').textContent = t.question;
      paintVision(t);
      if (changed) expanded = false;
      setMode(initial ? 'fixed' : 'topic');
      if (keyboard) buttons.get(t.id).focus();
    }
    tabs.setAttribute('role', 'tablist');
    panel.setAttribute('role', 'tabpanel');
    tabs.replaceChildren();
    for (const t of data.topics) {
      const b = make('button', 'pp-topic-tab', t.short);
      b.type = 'button'; b.id = 'research-tab-' + t.id;
      b.dataset.topic = t.id;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', panel.id);
      b.addEventListener('click', () => select(t, false));
      b.addEventListener('keydown', e => {
        const available = data.topics;
        const pos = available.findIndex(x => x.id === t.id);
        const next = {ArrowRight:(pos+1)%available.length, ArrowLeft:(pos+available.length-1)%available.length, Home:0, End:available.length-1}[e.key];
        if (next !== undefined) {e.preventDefault(); select(available[next], true);}
      });
      tabs.append(b); buttons.set(t.id,b);
    }
    function setMode(v) {
      if (mode !== v) expanded = false;
      mode = v;
      for (const name of ['topic', 'fixed']) {
        el('paper-mode-' + name).setAttribute('aria-pressed', String(v === name));
      }
      renderPapers();
    }
    for (const v of ['fixed', 'topic'])
      el('paper-mode-' + v).addEventListener('click', () => setMode(v));
    document.addEventListener('patel:papers-overview', () => {
      expanded = false;
      setMode('fixed');
    });
    more.setAttribute('aria-controls', list.id);
    more.addEventListener('click', () => {expanded = !expanded; renderPapers();});
    jump.addEventListener('click', () => {
      setMode('topic');
      const h = el('papers-heading');
      h.focus({preventScroll:true});
      if (h.scrollIntoView) h.scrollIntoView({block:'start'});
    });
    select(topic, false, true);
  }
  if (document.getElementById('research-data') && document.getElementById('paper-list')) start();
  else document.addEventListener('DOMContentLoaded', start, {once:true});
}());

(function(){
          const menu=document.getElementById('profile-navigation');
          const small=window.matchMedia('(max-width:760px)');
          document.addEventListener('click',function(e){
            if(small.matches && menu.open && (!menu.contains(e.target)||e.target.closest('a'))) menu.open=false;
          });
          document.addEventListener('keydown',function(e){
            if(e.key==='Escape' && small.matches && menu.open){
              menu.open=false; menu.querySelector('summary').focus(); e.preventDefault();
            }
          });
        })();
