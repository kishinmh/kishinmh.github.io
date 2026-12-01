(function () {
  const root = document.getElementById('patel-website');
  const news = window.PATEL_NEWS || [];
  const phoneLayout = window.matchMedia('(max-width:760px)');

  // The native checkbox also reveals the same entries when scripting is off.
  const careerCheck = document.getElementById('show-earlier-career');
  if (careerCheck) {
    const label = careerCheck.labels[0];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = label.className;
    button.setAttribute('aria-controls', careerCheck.getAttribute('aria-controls'));
    button.append(...label.childNodes);
    label.replaceWith(button);
    careerCheck.hidden = true;
    const syncCareerToggle = () => {
      button.setAttribute('aria-expanded', String(careerCheck.checked));
      button.setAttribute('aria-label', careerCheck.checked ? 'Less of the academic timeline' : 'More of the academic timeline');
    };
    syncCareerToggle();
    button.addEventListener('click', event => {
      careerCheck.checked = !careerCheck.checked;
      syncCareerToggle();
      if (careerCheck.checked && event.detail === 0) {
        const firstNew = phoneLayout.matches ? 'career-simons' : 'career-iit';
        document.getElementById(firstNew).querySelector('.pp-school').focus();
      }
    });
  }

const teachingEntries = [
  {date:'2024 · TTIJ, Nagoya',title:'Algorithmic Game Theory',text:'I designed and taught this graduate mini-course at the Toyota Technological Institute in Nagoya.'},
  {date:'2026 · Yale',title:'Differential Privacy and Private Diffusion',text:'I gave this introductory guest lecture to undergraduates in the Big Data Summer Immersion at Yale (BDSY) program.',href:'https://kkpatel.ttic.edu/BDSY26.pdf',linkLabel:'Lecture slides'},
  {date:'2022 & 2024 · TTIC',title:'Convex Optimization',text:'As a teaching assistant, I helped develop slides, assignments, and exams. I also taught lectures and tutorials and coordinated grading.'},
  {date:'2023 · TTIC',title:'Mathematical Toolkit',text:'As a teaching assistant, I helped design and grade assignments, led weekly tutorials, and held office hours.'},
  {date:'2023 · UAI',title:'Online Optimization Meets Federated Learning',text:'Aadirupa Saha and I taught this tutorial at the Conference on Uncertainty in Artificial Intelligence.'},
  {date:'2020–2021 · TTIC',title:'Research at TTIC Colloquium',text:'As a teaching assistant, I introduced colloquium speakers and supervised first-year PhD students as they wrote their reports.'}
];
const workshopEntries = [
  {date:'Feb 2026 · Simons Institute',title:'Learning from Heterogeneous Sources',contributors:'Co-organized with John Duchi, Virginia Smith, and Nathan Srebro.',text:'I designed and led the open-problems session. The workshop brought researchers in optimization, learning theory, and statistics together to ask which differences across data sources matter for collaborative learning and how well theory predicts what happens in practice.',href:'https://simons.berkeley.edu/workshops/learning-heterogeneous-sources'},
  {date:'Aug 2025 · TTIC',title:'Incentives for Collaborative Learning and Data Sharing',contributors:'Co-organized with Sarah Cen, Kate Donahue, Sai Praneeth Karimireddy, Han Shao, and Xinyi Xu.',text:'My co-organizers and I proposed the workshop and built its program around a question: when is sharing data worthwhile, even for competitors? We led discussions on how buyers value data and models, what sellers should receive, and how privacy, ownership, and the law shape those exchanges.',href:'https://sites.google.com/ttic.edu/incentivesdatasharing/home'},
  {date:'Sep 2023 · TTIC',title:'New Frontiers in Federated Learning',contributors:'Co-organized with Aadirupa Saha, Lingxiao Wang, Nathan Srebro, and Zheng Xu.',text:'I helped organize the invited talks, contributed talks, and poster session. We examined how well federated learning methods protect privacy and train efficiently in practice, how participants can share the benefits fairly, and what gives them a reason to collaborate.',href:'https://sites.google.com/view/tticfl-summerworkshop2023/home'}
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
    closeNewsArchive(false);
    newsExpanded = false;
    const limit = wide.matches ? 4 : 3;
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
  const hidePronunciation = document.getElementById('hide-pronunciation');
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
      pronunciationStatus.textContent='Audio unavailable. Both spellings are shown above.';
    }
  });
  hidePronunciation.addEventListener('click',() => {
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
      pronunciationStatus.textContent='Audio unavailable. Both spellings are shown above.';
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
      sub.append(mk('p','pp-eyebrow','Teaching'),mk('h1',null,'Courses, Lectures, and Tutorials'));
      sub.append(mk('p','pp-teaching-intro','I am prepared to teach introductory machine learning, mathematical foundations for machine learning, convex optimization, and statistical learning theory. At the graduate level, I would also like to offer courses in distributed optimization, differential privacy, algorithmic game theory, and data economics.'),
        mk('h2','pp-teaching-experience','Teaching Experience'));
      fillEntries(teachingEntries,'teaching');
    }
    if(page==='workshops') {
      sub.append(mk('p','pp-eyebrow','Workshop Organization'),mk('h1',null,'Workshops on Collaborative Learning'));
      fillEntries(workshopEntries,'workshops');
    }
    if(page==='miscellany') {
      sub.append(mk('p','pp-eyebrow','Miscellany'),mk('h2',null,'Food, Art, and Culture'),mk('p',null,'A place for occasional notes, discoveries, and longer reflections beyond research.'),mk('p','pp-empty-note','First notes to come.'));
    }
    const back=mk('a','pp-back','Back to home'); back.href='#home'; back.dataset.page='home';
    const backRow=mk('p','pp-back-row'); backRow.append(back); sub.append(backRow);
  }

  const pubIndex = document.getElementById('papers');
  // Without JS these IDs select the static pages. With routing enabled, the
  // hash names a page, so the browser should not also scroll to a nested anchor.
  pubIndex.id = 'publication-index';
  home.id = 'home-page';
  // The mobile router positions the new section below the sticky navigation.
  // Do not let native history restoration overwrite that position on Back/Forward.
  const syncScrollRestoration = () => {
    if ('scrollRestoration' in history) history.scrollRestoration = phoneLayout.matches ? 'manual' : 'auto';
  };
  syncScrollRestoration();
  if (phoneLayout.addEventListener) phoneLayout.addEventListener('change', syncScrollRestoration);
  else if (phoneLayout.addListener) phoneLayout.addListener(syncScrollRestoration);
  const pubFilters = pubIndex.querySelector('.pub-filter');
  const pubButtons = Array.from(pubFilters.querySelectorAll('button[data-theme]'));
  const pubGroups = Array.from(pubIndex.querySelectorAll('[data-publication-group]'));
  function filterPublications(topic='all') {
    let count=0;
    pubButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===topic)));
    pubGroups.forEach(group=>{
      let found=0;
      group.querySelectorAll('[data-academic-paper]').forEach(p=>{
        // Use the chips printed on the paper, so the filter always agrees with them.
        p.hidden=topic!=='all' && !p.querySelector('.pp-theme-name[data-theme="'+topic+'"]');
        if(!p.hidden) found++;
      });
      group.hidden=found===0; count+=found;
    });
    document.getElementById('publication-index-count').textContent='Showing '+count+(count===1?' paper.':' papers.');
  }
  pubFilters.hidden=false;
  pubButtons.forEach(b=>b.addEventListener('click',()=>filterPublications(b.dataset.theme)));
  let activePage='';
  const pageTitles={home:'Collaborative Machine Learning',papers:'Papers',teaching:'Teaching',workshops:'Workshop Organization',miscellany:'Miscellany'};
  function navigate(page, moveFocus=false) {
    const papersRequested=page==='papers';
    if(!Object.hasOwn(pageTitles,page)) page='home';
    const selectedRoute=page;
    const changed=activePage!==page;
    const initial=!activePage;
    if(page!=='home') closeNewsArchive(false);
    if(page!=='home' && !papersRequested && changed) fillSubpage(page);
    pubIndex.classList.toggle('pp-route-open',papersRequested);
    if(papersRequested && changed) filterPublications();
    home.hidden=page!=='home'; sub.hidden=page==='home' || papersRequested; activePage=page;
    root.querySelectorAll('.r4-nav [data-page]').forEach(n => {
      const selected=n.dataset.page===selectedRoute;
      n.classList.toggle('current',selected);
      if(selected) n.setAttribute('aria-current','page'); else n.removeAttribute('aria-current');
    });
    document.title='Kumar Kshitij Patel | '+pageTitles[page];
    if(page==='home') document.dispatchEvent(new Event('patel:papers-overview'));
    const phoneName=document.getElementById('phone-name');
    if(page==='home') { phoneName.setAttribute('role','heading'); phoneName.setAttribute('aria-level','1'); }
    else { phoneName.removeAttribute('role'); phoneName.removeAttribute('aria-level'); }
    if(moveFocus || (changed && phoneLayout.matches && (!initial || page!=='home'))) {
      const atHome=page==='home';
      const target=papersRequested ? document.getElementById('publication-index-heading') :
        atHome ? document.getElementById(phoneLayout.matches ? 'phone-name' : 'name-heading') :
        sub.querySelector('h1,h2');
      if(!target.hasAttribute('tabindex')) target.tabIndex=-1;
      target.focus({preventScroll:true});
      // The desktop pages share a profile column; phones stack it above the content.
      if(atHome || !phoneLayout.matches) window.scrollTo({top:0,behavior:'auto'});
      else (papersRequested ? target : document.getElementById('main-content')).scrollIntoView({block:'start',behavior:'auto'});
    }
    if(changed) animate(page==='home'?home:papersRequested?pubIndex:sub);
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
    const all = el('paper-mode-all'), more = el('paper-more');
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
    const byId = new Map(data.topics.map(t => [t.id,t]));
    const jump = el('topic-papers');
    let topic = null, paperTopic = null, expanded = false;
    function paperArticle(p) {
      const entry = make('article', 'pp-paper-entry');
      const venue = make('p', 'pp-paper-meta');
      // Give only the acronym visual emphasis; venue names and dates stay regular.
      const parts = (p.venue || '').split(/(\([A-Z][A-Za-z0-9&@.-]*[A-Z][A-Za-z0-9&@.-]*\))/);
      parts.forEach((part, i) => {
        if (i % 2) venue.append('(', make('b', null, part.slice(1, -1)), ')');
        else venue.append(part);
      });
      const heading = make('h3');
      if (p.isOverview || !p.href) heading.textContent = p.title;
      else heading.append(link(p.href, p.title));
      entry.append(venue, heading);
      if (p.authors) entry.append(make('p', 'pp-contributors', p.authors));
      if (p.authorNote) entry.append(make('p', 'pp-contribution-note', p.authorNote));
      if (p.summary) entry.append(make('p', 'pp-paper-summary', p.summary));
      if (p.award) entry.append(make('strong', 'pp-award', p.award));
      if (p.href && !p.isOverview) {
        const paperLink = link(p.href, 'Paper', 'pp-mobile-paper');
        paperLink.setAttribute('aria-label', 'Paper: ' + p.title);
        entry.append(paperLink);
      }
      if (p.isOverview && p.href)
        entry.append(link(p.href, p.linkLabel || 'Project overview', 'pp-paper-alternate'));
      if (p.alternate && p.alternate.href)
        entry.append(link(p.alternate.href, p.alternate.label || 'Alternate version', 'pp-paper-alternate'));
      const tags = make('p', 'pp-paper-tags');
      tags.append(make('span', 'pp-sr-only', 'Research Themes: '));
      p.tags.forEach((id, i) => {
        if (i) {
          const separator = make('span', '', ' · ');
          separator.setAttribute('aria-hidden','true'); tags.append(separator,make('span','pp-sr-only',', '));
        }
        const name = make('span','pp-theme-name',byId.get(id).short);
        name.dataset.theme = id;
        tags.append(name);
      });
      entry.append(tags);
      return entry;
    }
    function renderPapers() {
      const fixed = paperTopic === null;
      const LIMIT = fixed ? 4 : Infinity;
      // Tags decide eligibility. The per-theme list only ranks the selected papers.
      const ids = fixed ? data.showcase : [...new Set([...paperTopic.papers, ...Object.keys(data.papers)])]
        .filter(id => data.papers[id]?.tags.includes(paperTopic.id));
      const visible = expanded ? ids : ids.slice(0, LIMIT);
      el('list-label').textContent = 'Showing ' + visible.length + ' of ' + paperCount(ids.length) +
        (fixed ? ' across all topics.' : ' in ' + paperTopic.short + '.');
      el('paper-topic-label').textContent = fixed ? '' : ' · ' + paperTopic.short;
      if (fixed) delete el('paper-topic-label').dataset.theme;
      else el('paper-topic-label').dataset.theme = paperTopic.id;
      all.setAttribute('aria-pressed', String(fixed));
      list.replaceChildren(...visible.map(id => paperArticle(data.papers[id])));
      const stars = visible.some(id => !data.papers[id].authorNote && (data.papers[id].authors || '').includes('*'));
      note.textContent = stars ? '* Starred authors on the same paper contributed equally.' : '';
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

    function select(next) {
      topic = next;
      for (const [id, button] of buttons)
        button.setAttribute('aria-pressed', String(!!next && next.id === id));
      if (next) {
        el('topic-question').textContent = next.question;
        paintVision(next);
        panel.hidden = false;
        jump.textContent = 'Show papers on ' + next.short.toLowerCase().replace(' & ', ' and ');
      }
    }
    for (const t of data.topics) {
      const b = make('button','pp-topic-tab',t.short);
      b.type='button';
      b.dataset.theme=t.id;
      b.setAttribute('aria-pressed','false');
      b.setAttribute('aria-controls','research-topic-panel');
      b.addEventListener('click',() => select(t));
      tabs.append(b); buttons.set(t.id,b);
    }
    tabs.hidden=false; all.hidden=false;
    function setPapers(t) { paperTopic=t; expanded=false; renderPapers(); }
    jump.addEventListener('click', () => {
      setPapers(topic);
      const heading=el('papers-heading');
      heading.focus({preventScroll:true}); heading.scrollIntoView({block:'start',behavior:'auto'});
    });
    all.addEventListener('click', () => setPapers(null));
    function defaultOverview() { select(byId.get('privacy')); setPapers(null); }
    document.addEventListener('patel:papers-overview',defaultOverview);
    more.addEventListener('click',() => { expanded=!expanded; renderPapers(); });
    defaultOverview();
  }
  if (document.getElementById('research-data') && document.getElementById('paper-list')) start();
  else document.addEventListener('DOMContentLoaded', start, {once:true});
}());
