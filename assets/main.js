/* eonurk.com: small, dependency-free interactions */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var nav = $('#nav'), menuBtn = $('#menuBtn');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  /* ---------- Highlight the section in view ---------- */
  if ('IntersectionObserver' in window) {
    var links = $$('a', nav);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-20% 0px -75% 0px' });
    $$('main section[id], #papers').forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Typed word in the subtitle (like DuoBook's hero) ---------- */
  var typed = $('#typed');
  if (typed && !reduceMotion) {
    var words = JSON.parse(typed.dataset.words), wi = 0, ci = words[0].length, deleting = true;
    var tick = function () {
      if (deleting) {
        ci--;
        if (ci <= 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
      } else {
        ci++;
        if (ci >= words[wi].length) { typed.textContent = words[wi]; deleting = true; return setTimeout(tick, 2000); }
      }
      typed.textContent = words[wi].slice(0, ci) || '\u200b';
      setTimeout(tick, deleting ? 45 : 85);
    };
    setTimeout(tick, 2000);
  }

  /* ---------- Papers: one list drives the shelf, the Papers section and the pop-up ----------
     To add a paper, add an entry here (newest first). `j` picks the cover design from JOURNALS.
     `fig` (optional) is shown in the pop-up only. Citation counts are from Google Scholar, Dec 2026. */
  var SCHOLAR = 'https://scholar.google.com/citations?user=t7dCt_gAAAAJ&hl=en&view_op=list_works&sortby=pubdate';
  var PAPERS = [
    { id: 'thesis', j: 'thesis', year: 2026, type: 'PhD thesis', venue: 'Leiden University', first: true,
      title: 'Single-cell dissection of immune system aging and acute myeloid leukemia',
      authors: 'EO Karakaslar', fig: 'assets/img/thesis.jpg',
      summary: 'Single-cell multi-omics and machine learning frameworks to dissect the molecular heterogeneity of AML, toward new biomarkers and therapeutic targets. Defended on 16 June 2026.',
      href: 'https://scholarlypublications.universiteitleiden.nl/handle/1887/4306748' },
    { id: 'cebpa', j: 'biorxiv', year: 2026, type: 'Preprint', venue: 'bioRxiv', note: 'Also an ASH 2026 abstract in Blood',
      title: 'Human CEBPA-N AML exhibits enhanced engraftment and a C/EBPα-p30-driven leukemic stem cell program',
      authors: 'PS Peramangalam, M Konde, O Karakaslar, S Wolf, S Zheng, A Salimov, et al.',
      href: 'https://doi.org/10.64898/2026.08.03.742558' },
    { id: 'leuk25', j: 'leukemia', year: 2025, type: 'Journal article', venue: 'Leukemia', first: true, cites: 10,
      title: 'Resolving inter- and intra-patient heterogeneity in NPM1-mutated AML at single-cell resolution',
      authors: 'EO Karakaslar, EM Argiro, NE Struckman, R Shirali HZ, JF Severens, et al.', fig: 'assets/img/leukemia-2025.jpg',
      summary: 'We dissect NPM1-mutated AML into finer subtypes and show they hold across mRNA and cell-surface proteins using single-cell technologies. We also identify rare healthy and leukemic hematopoietic stem cells, shedding light on the earliest events in leukemogenesis.',
      href: 'https://www.nature.com/articles/s41375-025-02745-w' },
    { id: 'bloodadv', j: 'bloodadv', year: 2024, type: 'Journal article', venue: 'Blood Advances', cites: 6,
      title: 'Utilizing epigenetic regulators to improve HSC-based lentiviral gene therapy',
      authors: 'P Tajer, EO Karakaslar, K Cante-Barrett, BAE Naber, SA Vloemans, et al.', fig: 'assets/img/blood-advances.jpg',
      href: 'https://ashpublications.org/bloodadvances/article/8/18/4936/516712' },
    { id: 'npj', j: 'npj', year: 2024, type: 'Journal article', venue: 'npj Precision Oncology', first: true, cites: 21,
      title: 'A transcriptomic based deconvolution framework for assessing differentiation stages and drug responses of AML',
      authors: 'EO Karakaslar, JF Severens, E Sánchez-López, PA van Veelen, M Zlei, et al.', fig: 'assets/img/npj.jpg',
      summary: 'A framework that reconstructs AML differentiation states and predicts drug response, linking cellular composition to therapy resistance.',
      href: 'https://www.nature.com/articles/s41698-024-00596-9' },
    { id: 'leuk24', j: 'leukemia', year: 2024, type: 'Journal article', venue: 'Leukemia', cites: 49,
      title: 'Mapping AML heterogeneity: multi-cohort transcriptomic analysis identifies novel clusters and divergent ex-vivo drug responses',
      authors: 'JF Severens, EO Karakaslar, BA van der Reijden, E Sánchez-López, et al.', fig: 'assets/img/leukemia-2024.jpg',
      href: 'https://www.nature.com/articles/s41375-024-02137-6' },
    { id: 'natimm', j: 'natimm', year: 2024, type: 'Journal article', venue: 'Nature Immunology', cites: 54,
      title: 'Distinct baseline immune characteristics associated with responses to conjugated and unconjugated pneumococcal polysaccharide vaccines in older adults',
      authors: 'S Ravichandran, F Erra-Diaz, OE Karakaslar, R Marches, et al.', fig: 'assets/img/nature-immunology.jpg',
      href: 'https://www.nature.com/articles/s41590-023-01717-5' },
    { id: 'cell23', j: 'cell', year: 2023, type: 'Journal article', venue: 'Cell', cites: 379,
      title: 'Epigenetic memory of coronavirus infection in innate immune cells and their progenitors',
      authors: 'JG Cheong, A Ravishankar, S Sharma, CN Parkhurst, SA Grassmann, et al.',
      href: 'https://doi.org/10.1016/j.cell.2023.07.019' },
    { id: 'aging', j: 'aging', year: 2023, type: 'Journal article', venue: 'Aging Cell', first: true, cites: 124, note: 'Top cited article',
      title: 'Transcriptional activation of Jun and Fos members of the AP-1 complex is a conserved signature of immune aging that contributes to inflammaging',
      authors: 'EO Karakaslar, N Katiyar, M Hasham, A Youn, S Sharma, C Chung, et al.', fig: 'assets/img/aging-cell.jpg',
      href: 'https://onlinelibrary.wiley.com/doi/full/10.1111/acel.13792' },
    { id: 'cinar', j: 'biorxiv', year: 2021, type: 'Preprint', venue: 'bioRxiv', first: true, cites: 7,
      title: 'cinaR: A comprehensive R package for the differential analyses and functional interpretation of ATAC-seq data',
      authors: 'EO Karakaslar, D Ucar',
      href: 'https://doi.org/10.1101/2021.03.05.434143' },
    { id: 'plos20', j: 'plos', year: 2020, type: 'Journal article', venue: 'PLOS Computational Biology', cites: 37,
      title: 'Machine learning assisted intraoperative assessment of brain tumor margins using HRMAS NMR spectroscopy',
      authors: 'D Cakmakci, EO Karakaslar, E Ruhland, MP Chenard, F Proust, M Piotto, et al.',
      href: 'https://doi.org/10.1371/journal.pcbi.1008184' },
    { id: 'tcbb19', j: 'ieee', year: 2019, type: 'Journal article', venue: 'IEEE/ACM TCBB', first: true, cites: 6,
      title: 'Predicting carbon spectrum in heteronuclear single quantum coherence spectroscopy for online feedback during surgery',
      authors: 'EO Karakaslar, B Coskun, H Outilaft, IJ Namer, AE Cicek',
      href: 'https://doi.org/10.1109/TCBB.2019.2920646' }
  ];

  // Cover designs: CSS class, masthead, and the palette for the generated "cell" art.
  var JOURNALS = {
    natimm:   { cls: 'j-nature',  mast: '<b>nature</b><i>immunology</i>', pal: ['#e11d48', '#fb7185', '#f59e0b', '#fde68a'] },
    cell:     { cls: 'j-cell',    mast: '<b>Cell</b>', pal: ['#2563eb', '#0ea5e9', '#f59e0b', '#ef4444'] },
    leukemia: { cls: 'j-leuk',    mast: '<b>LEUKEMIA</b>', pal: ['#ef4444', '#fca5a5', '#f59e0b', '#a855f7'] },
    bloodadv: { cls: 'j-blood',   mast: '<b>blood</b><i>advances</i>', pal: ['#c8102e', '#f87171', '#fda4af', '#7f1d1d'] },
    npj:      { cls: 'j-npj',     mast: '<b>npj</b><i>precision oncology</i>', pal: ['#14b8a6', '#5eead4', '#f59e0b', '#38bdf8'] },
    aging:    { cls: 'j-aging',   mast: '<b>Aging</b><b>Cell</b>', pal: ['#5eead4', '#99f6e4', '#fbbf24', '#f0fdfa'] },
    biorxiv:  { cls: 'j-biorxiv', mast: '<b>bio</b><b>Rxiv</b>', pal: ['#f87171', '#fbbf24', '#e2e8f0', '#b31b1b'] },
    bmt:      { cls: 'j-bmt',     mast: '<b>BONE MARROW</b><i>TRANSPLANTATION</i>', pal: ['#93c5fd', '#60a5fa', '#fbbf24', '#e0e7ff'] },
    plos:     { cls: 'j-plos',    mast: '<b>PLOS</b><i>computational biology</i>', pal: ['#22c55e', '#86efac', '#facc15', '#dcfce7'] },
    ieee:     { cls: 'j-ieee',    mast: '<b>IEEE/ACM</b><i>TCBB</i>', pal: ['#38bdf8', '#7dd3fc', '#fbbf24', '#e0f2fe'] }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // Generated cover art: a little cluster of cells in the journal's colors, unique per paper.
  function cellArt(p) {
    var r = rng(hash(p.id)), pal = JOURNALS[p.j].pal, out = '';
    for (var i = 0; i < 26; i++) {
      out += '<circle cx="' + (r() * 60).toFixed(1) + '" cy="' + (r() * 100).toFixed(1) + '" r="' + (0.5 + r() * 0.9).toFixed(2) + '" fill="#fff" opacity="' + (0.15 + r() * 0.25).toFixed(2) + '"/>';
    }
    var n = 6 + Math.floor(r() * 4), cx0 = 18 + r() * 24, cy0 = 38 + r() * 28;
    for (var k = 0; k < n; k++) {
      var a = r() * Math.PI * 2, d = r() * 20, rad = 6 + r() * 9;
      var x = cx0 + Math.cos(a) * d, y = cy0 + Math.sin(a) * d * 1.3, c = pal[Math.floor(r() * pal.length)];
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rad.toFixed(1) + '" fill="' + c + '" fill-opacity="0.88" stroke="#fff" stroke-opacity="0.55" stroke-width="0.8"/>';
      out += '<circle cx="' + (x + (r() - 0.5) * rad * 0.5).toFixed(1) + '" cy="' + (y + (r() - 0.5) * rad * 0.5).toFixed(1) + '" r="' + (rad * 0.34).toFixed(1) + '" fill="#0f172a" fill-opacity="0.28"/>';
    }
    return '<svg class="art-svg" viewBox="0 0 60 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + out + '</svg>';
  }
  function coverHTML(p, withIssue) {
    if (p.j === 'thesis') return '<span class="art"><img src="assets/img/thesis.jpg" alt=""></span>';
    var J = JOURNALS[p.j];
    return '<span class="art"><span class="jcover ' + J.cls + '"><span class="mast" aria-hidden="true">' + J.mast + '</span>' + cellArt(p) +
      (withIssue ? '<span class="issue">' + p.year + '</span>' + (p.first ? '<span class="first" title="First author">★</span>' : '') : '') + '</span></span>';
  }
  function authorsHTML(a) { return esc(a).replace(/\b(E ?O|O ?E|O) Karakaslar\b/g, '<b>$&</b>'); }
  function label(p) { return p.venue + ', ' + p.year + ': ' + p.title; }

  // Bookshelf, split into balanced rows on wider screens (one scrolling row on phones).
  var shelves = $('#shelves'), lastCols = 0;
  function layoutShelf() {
    var w = shelves.clientWidth, cols;
    if (w < 600) cols = PAPERS.length;
    else { var cap = Math.max(4, Math.floor((w - 130) / 56)); var rows = Math.ceil(PAPERS.length / cap); cols = Math.ceil(PAPERS.length / rows); }
    var roomForPlant = w < 600 || w - 130 - cols * 56 > 40;
    if (cols === lastCols) return; lastCols = cols;
    var html = '';
    for (var i = 0; i < PAPERS.length; i += cols) {
      var row = PAPERS.slice(i, i + cols), last = i + cols >= PAPERS.length;
      html += '<div class="shelf-row"><div class="shelf"><span class="bookend" aria-hidden="true"></span>';
      row.forEach(function (p) {
        var h = p.j === 'thesis' ? 136 : 116 + (hash(p.id) % 18);
        html += '<button class="book' + (p.j === 'thesis' ? ' face' : ' jbook') + '" type="button" data-paper="' + p.id + '" style="--h:' + h + 'px" aria-label="' + esc(label(p)) + '">' + coverHTML(p, true) + '</button>';
      });
      if (last && roomForPlant) html += '<span class="companion" aria-hidden="true">🪴</span>';
      html += '<span class="bookend end" aria-hidden="true"></span></div><div class="plank" aria-hidden="true"></div></div>';
    }
    shelves.innerHTML = html;
  }
  layoutShelf();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layoutShelf, 120); });
  $('#paperCount').innerHTML = PAPERS.length + ' · <span class="star">★</span> first author';
  // Clicking the shelf itself (not a book) goes to Google Scholar, like DuoBook's "My stories".
  shelves.addEventListener('click', function (e) {
    var b = e.target.closest('.book');
    if (b) openPaper(b.dataset.paper); else if (e.target.closest('.shelf')) location.href = SCHOLAR;
  });

  // Pop-up: masthead + the paper's figure (if any) + details
  var dlg = $('#bookDialog');
  function openPaper(id) {
    var p = PAPERS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var cover = $('#bdCover'), html = '';
    if (p.j !== 'thesis') {
      var J = JOURNALS[p.j];
      html = '<span class="jcover ' + J.cls + '"><span class="mast" aria-hidden="true">' + J.mast + '</span>' +
        (p.fig ? '<img class="fig" src="' + p.fig + '" alt="Figure from the paper">' : cellArt(p).replace('slice', 'meet')) + '</span>';
    } else {
      html = '<img class="fig" src="' + p.fig + '" alt="Thesis cover">';
    }
    cover.innerHTML = html;
    $('#bdTag').textContent = p.venue + ' · ' + p.year + (p.type !== 'Journal article' ? ' · ' + p.type : '');
    $('#bdTitle').textContent = p.title;
    $('#bdAuthors').innerHTML = authorsHTML(p.authors);
    var meta = [];
    if (p.first) meta.push('<span class="badge">★ First author</span>');
    if (p.cites) meta.push('<span class="badge gray">Cited by ' + p.cites + '</span>');
    if (p.note) meta.push('<span class="badge gray">' + esc(p.note) + '</span>');
    $('#bdMeta').innerHTML = meta.join('');
    $('#bdText').textContent = p.summary || '';
    var a = $('#bdLink'); a.href = p.href; a.textContent = p.j === 'thesis' ? 'Read the thesis' : 'Read the paper';
    if (typeof dlg.showModal !== 'function') { location.href = p.href; return; }
    if (!dlg.open) dlg.showModal();
    history.replaceState(null, '', '#paper=' + p.id);
  }
  $$('[data-close]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  // Shareable links: eonurk.com/#paper=cell23 opens that book.
  dlg.addEventListener('close', function () { if (/^#paper=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); });
  function fromHash() { var m = /^#paper=([\w-]+)/.exec(location.hash); if (m) openPaper(m[1]); }
  window.addEventListener('hashchange', fromHash);

  /* ---------- News: rows that open in place, older ones behind a button ---------- */
  var items = $$('#timeline > li'), moreBtn = $('#moreNews'), showOlder = false;
  function renderNews() {
    items.forEach(function (li) { if (li.hasAttribute('data-older')) li.hidden = !showOlder; });
    moreBtn.textContent = showOlder ? 'Show less' : 'Show older news';
  }
  moreBtn.addEventListener('click', function () { showOlder = !showOlder; renderNews(); });
  renderNews();

  /* ---------- Site search ---------- */
  var q = $('#q'), results = $('#results'), index = [];
  items.forEach(function (li, i) {
    li.id = 'news-' + i;
    var h3 = $('h3', li), alts = $$('img[alt]', h3).map(function (im) { return im.alt; }).join(' ');
    index.push({ kind: 'News', title: (h3.textContent + alts).replace(/\s+/g, ' ').trim(), text: li.textContent + ' ' + alts, href: '#news-' + i, li: li });
  });
  PAPERS.forEach(function (p) { index.push({ kind: 'Paper', title: p.title, text: p.venue + ' ' + p.year + ' ' + p.authors + ' ' + (p.summary || ''), href: '#paper=' + p.id }); });
  $$('.pcard, .post').forEach(function (el) {
    index.push({ kind: el.classList.contains('post') ? 'Post' : 'Project', title: ($('b', el) || $('h3', el)).textContent, text: el.textContent, href: el.href });
  });
  var searchBtn = $('#searchBtn'), pop = $('#searchPop');
  function setSearch(open) {
    pop.hidden = !open; searchBtn.setAttribute('aria-expanded', String(open));
    if (open) { setMenu(false); q.focus(); } else { q.value = ''; results.innerHTML = ''; }
  }
  searchBtn.addEventListener('click', function () { setSearch(pop.hidden); });
  document.addEventListener('click', function (e) {
    if (!pop.hidden && !pop.contains(e.target) && !searchBtn.contains(e.target)) setSearch(false);
  });

  function highlight(s, terms) {
    var out = esc(s);
    terms.forEach(function (t) { out = out.replace(new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
    return out;
  }
  q.addEventListener('input', function () {
    var v = q.value.trim().toLowerCase();
    results.innerHTML = '';
    if (v.length < 2) return;
    var terms = v.split(/\s+/);
    var hits = index.filter(function (it) {
      var hay = (it.title + ' ' + it.text).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) > -1; });
    }).slice(0, 8);
    if (!hits.length) { results.innerHTML = '<li class="none">Nothing found. Try “AML”, “aging” or “DuoBook”.</li>'; return; }
    hits.forEach(function (it) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = it.href;
      a.innerHTML = '<span class="kind">' + it.kind + '</span><span>' + highlight(it.title, terms) + '</span>';
      a.addEventListener('click', function () {
        if (it.li) { if (it.li.hidden) { showOlder = true; renderNews(); } $('details', it.li).open = true; }
        setSearch(false);
      });
      li.appendChild(a); results.appendChild(li);
    });
  });
  q.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setSearch(false);
    if (e.key === 'Enter') { var first = $('a', results); if (first) first.click(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); setSearch(true); }
  });



  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
  fromHash();
})();
