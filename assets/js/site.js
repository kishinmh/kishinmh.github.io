(function () {
  const root = document.getElementById('patel-website-preview');
  const topics=[
    {short:'Optimization',title:'Efficient optimization at scale',text:"How can we train machine learning models more efficiently as datasets, models, and computing systems grow? I study optimization algorithms that make better use of computation, communication, and the information available during training. One strand of this work develops and analyzes local update methods for distributed and federated learning. More broadly, I explore how curvature, higher-order information, and model architecture can guide algorithm design, including optimizers for large language models."},
    {short:'Heterogeneity',title:'Learning across heterogeneous populations',text:"Data from different hospitals, devices, or communities often reflect different populations and goals. I study how learning methods should adapt to these differences: which objective to optimize, what information to share, and when to learn a shared model or personalize it. My work includes balancing overall performance with group fairness, optimizing worst-group performance, correcting selection bias across clinical sites, and learning personalized models with shared structure. The aim is to make collaboration useful without assuming that all participants have similar data or need the same model."},
    {short:'Privacy',title:'Private learning and generation',text:'How can sensitive data support useful learning without exposing individual records? I study how the structure of a learning problem can improve the trade-off between privacy and utility. My work includes personalized diffusion models that combine shared and local denoisers with formal privacy guarantees, private regression methods whose accuracy adapts to the geometry of the data, and private optimization across distributed clients. Ongoing projects examine gradient clipping, the privacy of medical generative models, and how to evaluate the value of data without revealing the records themselves.'},
    {short:'Data & incentives',title:'The economics of collaboration',text:'What makes data worth acquiring, and what makes collaboration worth sustaining? I study the foundations of data valuation, including when individual scores help us select useful datasets and when redundancy or complementary information makes those scores misleading. I also examine how to assess the value of sensitive data while protecting it. On the participation side, my work asks why clients might leave a collaboration or misreport information, how these decisions affect accuracy and fairness, and when personalization and algorithm design can encourage honest, sustained participation.'}
  ];
  const news = window.PATEL_NEWS || [];
// Public paper metadata checked against the supplied CV and publisher records.
const publications = {
  diffusion: {
    venue:'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) · 2026',
    title:'Personalized Federated Training of Diffusion Models with Privacy Guarantees',
    authors:'Kumar Kshitij Patel*, Bingqing Jiang*, A F M Mahfuzul Kabir*, Weitong Zhang, Difan Zou, Lingxiao Wang',
    summary:'Combining shared and local models to generate personalized images while protecting training records.',
    href:'https://openaccess.thecvf.com/content/CVPR2026/html/Patel_Personalized_Federated_Training_of_Diffusion_Models_with_Privacy_Guarantees_CVPR_2026_paper.html',
    alternate:{label:'Earlier preprint',href:'https://arxiv.org/abs/2504.00952'}
  },
  jamia: {
    venue:'Journal of the American Medical Informatics Association (JAMIA) · 2026',
    title:'Privacy-Enhancing Sequential Learning under Heterogeneous Selection Bias in Multi-Site Electronic Health Records Data',
    authors:'Ritoban Kundu, Maxwell Salvatore, Kumar Kshitij Patel, Lucila Ohno-Machado, Hyunghoon Cho, Xu Shi, Bhramar Mukherjee',
    summary:'Learning across health-record sites while correcting selection bias and sharing summary statistics rather than individual patient records.',
    href:'https://doi.org/10.1093/jamia/ocag083',
    alternate:{label:'Earlier preprint',href:'https://pubmed.ncbi.nlm.nih.gov/41040699/'}
  },
  consensus: {
    venue:'Conference on Neural Information Processing Systems (NeurIPS) · 2025',
    title:'Revisiting Consensus Error: A Fine-Grained Analysis of Local SGD under Second-Order Data Heterogeneity',
    authors:'Kumar Kshitij Patel, Ali Zindari, Sebastian U. Stich, Lingxiao Wang',
    summary:'How second-order differences between data sources affect the convergence of Local SGD.',
    href:'https://proceedings.neurips.cc/paper_files/paper/2025/hash/54cee855c7eb9429b4b3668d06bf670f-Abstract-Conference.html'
  },
  limits: {
    venue:'Conference on Learning Theory (COLT) · 2024',
    title:'The Limits and Potentials of Local SGD for Distributed Heterogeneous Learning with Intermittent Communication',
    authors:'Kumar Kshitij Patel, Margalit Glasgow, Ali Zindari, Lingxiao Wang, Sebastian U. Stich, Ziheng Cheng, Nirmit Joshi, Nathan Srebro',
    summary:'The limits of standard heterogeneity assumptions, and conditions under which local updates improve distributed learning.',
    award:'Earlier version: Best Student Paper Honorable Mention · ICML Federated Learning Workshop 2023',
    href:'https://proceedings.mlr.press/v247/patel24a.html'
  },
  fairness: {
    venue:'International Joint Conference on Artificial Intelligence (IJCAI) · 2024',
    title:'Online Combinatorial Optimization with Group Fairness Constraints',
    authors:'Negin Golrezaei*, Rad Niazadeh*, Kumar Kshitij Patel*, Fransisca Susan*',
    summary:'A framework for navigating the trade-off between overall utility and group fairness.',
    award:'Distinguished Paper Award',
    href:'https://www.ijcai.org/proceedings/2024/44'
  },
  bandit: {
    venue:'International Conference on Machine Learning (ICML) · 2023',
    title:'Federated Online and Bandit Convex Optimization',
    authors:'Kumar Kshitij Patel, Lingxiao Wang, Aadirupa Saha, Nathan Srebro',
    summary:'When collaboration helps online learning with limited communication and gradient or bandit feedback.',
    href:'https://proceedings.mlr.press/v202/patel23a.html'
  },
  minibatch: {
    venue:'Conference on Neural Information Processing Systems (NeurIPS) · 2020',
    title:'Minibatch vs Local SGD for Heterogeneous Distributed Learning',
    authors:'Blake Woodworth, Kumar Kshitij Patel, Nathan Srebro',
    href:'https://arxiv.org/abs/2006.04735'
  },
  smoothness: {
    venue:'Conference on Neural Information Processing Systems (NeurIPS) · 2026',
    title:'What’s in a Smoothness Constant? Tighter Rates for Local SGD with Bounded Second-Order Heterogeneity',
    authors:'Kumar Kshitij Patel*, Rustem Islamov*, Sebastian U. Stich, Aurelien Lucchi, Eduard Gorbunov, Lingxiao Wang',
    href:'https://arxiv.org/abs/2607.14731'
  },
  nonconvex: {
    venue:'Conference on Neural Information Processing Systems (NeurIPS) · 2022',
    title:'Towards Optimal Communication Complexity in Distributed Non-Convex Optimization',
    authors:'Kumar Kshitij Patel, Lingxiao Wang, Blake Woodworth, Brian Bullins, Nathan Srebro',
    href:'https://kkpatel.ttic.edu/CELSGD.pdf'
  },
  newton: {
    venue:'Conference on Neural Information Processing Systems (NeurIPS) · 2021',
    title:'A Stochastic Newton Algorithm for Distributed Convex Optimization',
    authors:'Brian Bullins, Kumar Kshitij Patel, Ohad Shamir, Nathan Srebro, Blake Woodworth',
    href:'https://arxiv.org/abs/2110.02954'
  },
  spectral: {
    venue:'Preprint · 2024',
    title:'Approaching Deep Learning through the Spectral Dynamics of Weights',
    authors:'David Yunis, Kumar Kshitij Patel, Samuel Wheeler, Pedro Savarese, Gal Vardi, Karen Livescu, Michael Maire, Matthew R. Walter',
    href:'https://arxiv.org/abs/2408.11804'
  },
  robust: {
    venue:'International Conference on Learning Representations (ICLR) · 2026',
    title:'Distributionally Robust Linear Regression with Block Lewis Weights',
    authors:'Naren Sarayu Manoj, Kumar Kshitij Patel',
    href:'https://proceedings.iclr.cc/paper_files/paper/2026/hash/0a476350c56c221dc97fc024f4796e87-Abstract-Conference.html'
  },
  personalization: {
    venue:'Preprint · 2023',
    title:'Personalization Mitigates the Perils of Local SGD for Heterogeneous Distributed Learning',
    authors:'Kumar Kshitij Patel, Nidham Gazagnadou, Lingxiao Wang, Lingjuan Lyu',
    href:'https://openreview.net/forum?id=LPFxzTSZtR'
  },
  regression: {
    venue:'Preprint · 2024',
    title:'Private Overparameterized Linear Regression Without Suffering in High Dimensions',
    authors:'Lingxiao Wang, Difan Zou, Kumar Kshitij Patel, Jingfeng Wu, Nathan Srebro',
    href:'https://openreview.net/forum?id=DxM73sxtna'
  },
  shuffled: {
    venue:'Privacy Regulation and Protection in Machine Learning Workshop at ICLR · 2024',
    title:'Efficient Private Federated Non-Convex Optimization with Shuffled Model',
    authors:'Lingxiao Wang, Xingyu Zhou, Kumar Kshitij Patel, Lawrence Tang, Aadirupa Saha',
    href:'https://openreview.net/forum?id=t7mv0y8OPE'
  },
  combineData: {
    venue:'Preprint · 2026',
    title:'Should We Combine Our Data? Algorithms and Limits for Privately Assessing Data Sharing',
    authors:'Mahdi Haghifam, Kumar Kshitij Patel, Avrim Blum, Giulia Fanti, Juba Ziani',
    summary:'Algorithms and limits for privately testing whether a single classifier can fit two parties’ datasets.',
    href:'https://arxiv.org/abs/2611.03599'
  },
  valuation: {
    venue:'Conference on Neural Information Processing Systems (NeurIPS) · 2026',
    title:'Limits and Potential of Score-Based Data Valuation: Redundancy, Complementarity, and Non-Monotonicity',
    authors:'Kumar Kshitij Patel, Sai Praneeth Karimireddy, Raul Castro Fernandez, Manolis Zampetakis',
    summary:'When scores such as Shapley value and leave-one-out can guide data selection, and how redundancy and complementarity can make them fail.',
    href:'https://openreview.net/pdf?id=r5I5zWXtOq',
    alternate:{label:'Earlier workshop version',href:'https://openreview.net/forum?id=izu3azyS1O'}
  },
  defections: {
    venue:'Preprint · 2023; presented at the FL@FM Workshop at IJCAI · 2024',
    title:'On the Effect of Defections in Federated Learning and How to Prevent Them',
    authors:'Minbiao Han, Kumar Kshitij Patel, Han Shao, Lingxiao Wang',
    href:'https://arxiv.org/abs/2311.16459'
  },
  truthfulness: {
    venue:'AI for Mechanism Design and Strategic Decision Making (AIMS) Workshop at ICLR · 2026',
    title:'Performative Personalization Incentivizes Truthfulness in Federated Learning',
    authors:'Kumar Kshitij Patel, Aniket Murhekar',
    href:'https://openreview.net/forum?id=OZVEmC0ZqO'
  }
};
const selectedPaperIds = ['diffusion','jamia','combineData','valuation','consensus','limits','fairness','bandit'];

const teachingEntries = [
  {date:'2026 · Yale',title:'Differential privacy and private diffusion',text:'Guest lecture for the Big Data Summer Immersion at Yale (BDSY) program.',href:'https://kkpatel.ttic.edu/BDSY26.pdf',linkLabel:'Lecture slides'},
  {date:'2024 · TTIJ, Nagoya',title:'Algorithmic Game Theory',text:'Designed and delivered a graduate mini-course.'},
  {date:'2022 & 2024 · TTIC',title:'Convex Optimization',text:'Teaching assistant; co-developed lecture slides, assignments, and exams, coordinated grading, and taught lectures and tutorials.'},
  {date:'2023 · TTIC',title:'Mathematical Toolkit',text:'Teaching assistant; co-developed and graded assignments, led weekly tutorials, and held office hours.'},
  {date:'2023 · UAI',title:'Online Optimization Meets Federated Learning',contributors:'Tutorial co-taught with Aadirupa Saha.',text:'A tutorial connecting online optimization and federated learning.'},
  {date:'2020–2021 · TTIC',title:'Research at TTIC Colloquium',text:'Teaching assistant; supervised reports from first-year PhD students and introduced colloquium speakers.'}
];
const workshopEntries = [
  {date:'Feb 2026 · Simons Institute',title:'Learning from Heterogeneous Sources',contributors:'Co-organized with John Duchi, Virginia Smith, and Nathan Srebro.',text:'This workshop brought together researchers in optimization, learning theory, and statistics to study how differences among data sources affect collaborative learning. We examined realistic ways to describe heterogeneity and the gap between existing guarantees and the performance of methods used in practice. I helped shape the program, invited speakers, chaired sessions, and designed and led the open-problems session.',href:'https://simons.berkeley.edu/workshops/learning-heterogeneous-sources'},
  {date:'Aug 2025 · TTIC',title:'Incentives for Collaborative Learning and Data Sharing',contributors:'Co-organized with Sarah Cen, Kate Donahue, Sai Praneeth Karimireddy, Han Shao, and Xinyi Xu.',text:'How can we encourage people and organizations to share valuable data while respecting privacy, ownership, and fair compensation? This workshop explored data valuation, data and model markets, collaboration among competitors, and legal perspectives on data sharing. I co-developed the workshop proposal and helped lead the program, speaker invitations, participant support, and discussions.',href:'https://sites.google.com/ttic.edu/incentivesdatasharing/home'},
  {date:'Sep 2023 · TTIC',title:'New Frontiers in Federated Learning',contributors:'Co-organized with Aadirupa Saha, Lingxiao Wang, Nathan Srebro, and Zheng Xu.',text:'This workshop examined the gap between federated learning theory and practice, with a focus on efficient optimization and meaningful privacy guarantees. Discussions also covered participation incentives, mechanism design, and fairness. I co-developed the workshop proposal and helped organize invited and contributed talks, posters, participant support, and discussions.',href:'https://sites.google.com/view/tticfl-summerworkshop2023/home'}
];

  const papers = selectedPaperIds.map(id => publications[id]);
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
  function fillPapers(container) {
    papers.forEach(p => {
      const item = mk('article','pp-paper-entry');
      const meta = mk('p','pp-paper-meta',p.venue);
      const h = mk('h3');
      const a = mk('a',null,p.title);
      a.href = p.href; a.target = '_blank'; a.rel = 'noopener';
      h.append(a);
      item.append(meta,h,mk('p','pp-contributors',p.authors),mk('p','pp-paper-summary',p.summary));
      if (p.alternate) {
        const alternate = mk('a','pp-paper-alternate',p.alternate.label+' ↗');
        alternate.href=p.alternate.href; alternate.target='_blank'; alternate.rel='noopener'; item.append(alternate);
      }
      if (p.award) item.append(mk('strong','pp-award',p.award));
      container.append(item);
    });
  }
  root.querySelectorAll('[data-papers]').forEach(fillPapers);

  const topicRoot = document.getElementById('research-topics');
  const tabs = mk('div','pp-topic-tabs');
  tabs.setAttribute('role','tablist'); tabs.setAttribute('aria-label','Research directions');
  const panel = mk('div','pp-topic-panel');
  panel.id = 'research-topic-panel'; panel.setAttribute('role','tabpanel'); panel.tabIndex = 0;
  function selectTopic(i, focus = false) {
    const buttons = [...tabs.children];
    buttons.forEach((b,j) => { b.setAttribute('aria-selected',String(i===j)); b.tabIndex = i===j ? 0 : -1; });
    panel.replaceChildren(mk('h3',null,topics[i].title),mk('p',null,topics[i].text));
    panel.setAttribute('aria-labelledby',buttons[i].id);
    if (focus) buttons[i].focus();
    animate(panel);
  }
  topics.forEach((t,i) => {
    const b = mk('button','pp-topic-tab',t.short);
    b.type = 'button'; b.id = 'research-topic-'+i;
    b.setAttribute('role','tab'); b.setAttribute('aria-controls',panel.id);
    b.addEventListener('click',() => selectTopic(i));
    b.addEventListener('keydown',e => {
      const next = {ArrowRight:(i+1)%topics.length,ArrowLeft:(i+topics.length-1)%topics.length,Home:0,End:topics.length-1}[e.key];
      if (next !== undefined) { e.preventDefault(); selectTopic(next,true); }
    });
    tabs.append(b);
  });
  topicRoot.append(tabs,panel); selectTopic(0);

  // One news list changes its collapsed count at the same breakpoint as the layout.
  const wide = window.matchMedia('(min-width: 1180px)');
  const newsRoot = document.getElementById('news-content');
  const mainNews = mk('ul','pp-news-list');
  const extra = mk('div','pp-news-extra'); extra.id = 'news-archive';
  const inner = mk('div'); const archive = mk('ul','pp-news-list');
  inner.append(archive); extra.append(inner);
  const newsButton = mk('button','pp-news-more','Show all news'); newsButton.type = 'button';
  newsButton.setAttribute('aria-controls',extra.id);
  let newsExpanded = false;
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
    newsButton.setAttribute('aria-expanded',String(newsExpanded));
    extra.setAttribute('aria-hidden',String(!newsExpanded));
    extra.inert = !newsExpanded;
    extra.classList.toggle('open',newsExpanded);
    newsButton.textContent = newsExpanded ? 'Show less' : 'Show all news';
  }
  function renderNews() {
    const limit = wide.matches ? 10 : 3;
    newsRoot.dataset.visibleCount = String(limit);
    mainNews.replaceChildren(); archive.replaceChildren();
    news.forEach((entry,i) => (i<limit ? mainNews : archive).append(newsItem(entry)));
    showNewsState();
  }
  newsButton.addEventListener('click',() => { newsExpanded = !newsExpanded; showNewsState(); });
  newsRoot.append(mainNews,extra,newsButton);
  if (wide.addEventListener) wide.addEventListener('change',renderNews);
  else if (wide.addListener) wide.addListener(renderNews);
  renderNews();

  const hear = document.getElementById('hear-name');
  const pron = document.getElementById('pronunciation-note');
  const audio = document.getElementById('name-audio');
  const pronunciationStatus = document.getElementById('pronunciation-status');
  const resetPlayer = () => {
    hear.textContent='Hear my name';
    hear.setAttribute('aria-expanded','false');
    pron.hidden=true;
    pronunciationStatus.textContent='';
  };
  const revealPlayer = () => { hear.hidden=false; };
  audio.addEventListener('loadedmetadata',revealPlayer);
  if(audio.readyState>=1) revealPlayer();
  audio.addEventListener('ended',resetPlayer);
  audio.addEventListener('error',() => { resetPlayer(); hear.hidden=true; });
  hear.addEventListener('click',async () => {
    if(!audio.paused) { audio.pause(); audio.currentTime=0; resetPlayer(); return; }
    try {
      await audio.play();
      hear.textContent='Stop pronunciation';
      hear.setAttribute('aria-expanded','true');
      pron.hidden=false;
      pronunciationStatus.textContent='Playing pronunciation.';
    } catch {
      resetPlayer();
      if(!audio.error) {
        pron.hidden=false;
        hear.setAttribute('aria-expanded','true');
        pronunciationStatus.textContent='Unable to play the pronunciation. Please try again.';
      }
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
      sub.append(mk('p','pp-eyebrow','Teaching'),mk('h2',null,'Courses, lectures, and tutorials.'));
      fillEntries(teachingEntries,'teaching');
    }
    if(page==='workshops') {
      sub.append(mk('p','pp-eyebrow','Workshop organization'),mk('h2',null,'Bringing researchers together.'));
      fillEntries(workshopEntries,'workshops');
    }
    if(page==='miscellany') {
      sub.append(mk('p','pp-eyebrow','Miscellany'),mk('h2',null,'Food, art, and culture.'),mk('p',null,'A place for occasional notes, discoveries, and longer reflections beyond research.'),mk('p','pp-empty-note','First notes to come.'));
    }
    const back=mk('a','pp-back','Back to home'); back.href='#home'; back.dataset.page='home';
    const backRow=mk('p','pp-back-row'); backRow.append(back); sub.append(backRow);
  }
  let activePage='';
  const pageTitles={home:'Machine learning',teaching:'Teaching',workshops:'Workshop organization',miscellany:'Miscellany'};
  function navigate(page, moveFocus=false) {
    if(!Object.hasOwn(pageTitles,page)) page='home';
    const changed=activePage!==page;
    if(page!=='home' && changed) fillSubpage(page);
    home.hidden=page!=='home'; sub.hidden=page==='home'; activePage=page;
    root.querySelectorAll('.pp-margin nav [data-page]').forEach(n => {
      const selected=n.dataset.page===page;
      n.classList.toggle('current',selected);
      if(selected) n.setAttribute('aria-current','page'); else n.removeAttribute('aria-current');
    });
    document.title='Kumar Kshitij Patel — '+pageTitles[page];
    if(moveFocus) {
      const main=document.getElementById('main-content'); main.focus({preventScroll:true});
      if(main.scrollIntoView) main.scrollIntoView({block:'start',behavior:'auto'});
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
    if(window.history?.pushState) window.history.pushState({},'',link.getAttribute('href'));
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
