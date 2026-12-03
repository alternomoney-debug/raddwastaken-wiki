/*
  Raddwiki: adds the top bar, search, contents list and footer to every page.
  An article page only needs:
    <main> ...the article... </main>
    <script src="articles.js"></script><script src="wiki.js"></script>
  To add an article, make NewName.html and add one line to articles.js.
*/
(function(){
  var list = window.ARTICLES || [];
  var main = document.querySelector('main');
  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function slug(u){ return (u || '').replace(/^\.\//, '').replace(/\.html$/, '').split(/[?#]/)[0]; }
  var known = {}; list.forEach(function(a){ known[a.u] = a; });

  // top bar: logo and search
  var top = el('header', 'wk-top');
  var logo = el('a', 'wk-logo', 'Raddwiki'); logo.href = './';
  logo.appendChild(el('small', '', 'The Long Shot Initiative and Was It Really Worth It? wiki'));
  top.appendChild(logo);
  var search = el('div', 'wk-search'), box = el('input'), hits = el('ul');
  box.type = 'search'; box.placeholder = 'Search Raddwiki'; box.setAttribute('aria-label', 'Search Raddwiki'); box.autocomplete = 'off';
  hits.hidden = true; search.appendChild(box); search.appendChild(hits); top.appendChild(search);
  document.body.insertBefore(top, document.body.firstChild);

  // menu bar under the logo, one dropdown per group, like a fandom wiki
  var groups = window.GROUPS || [];
  if (groups.length){
    var menu = el('nav', 'wk-nav'); menu.setAttribute('aria-label', 'Sections');
    groups.forEach(function(g){
      var d = el('details'), s = el('summary', '', g.name), dd = el('div', 'dd');
      var over = el('a', 'over', g.name + ' overview'); over.href = './#g-' + g.key; dd.appendChild(over);
      g.cats.forEach(function(c){
        var items = list.filter(function(a){ return a.cat === c[0]; }); if (!items.length) return;
        if (g.cats.length > 1) dd.appendChild(el('b', '', c[1]));
        items.forEach(function(a){ var l = el('a', '', a.t); l.href = a.u; dd.appendChild(l); });
      });
      d.appendChild(s); d.appendChild(dd); menu.appendChild(d);
      d.addEventListener('toggle', function(){ if (d.open) menu.querySelectorAll('details[open]').forEach(function(o){ if (o !== d) o.open = false; }); });
    });
    document.body.insertBefore(menu, top.nextSibling);
    document.addEventListener('click', function(e){ if (!menu.contains(e.target)) menu.querySelectorAll('details[open]').forEach(function(o){ o.open = false; }); });
  }

  var picked = 0, found = [];
  function find(q){
    q = q.trim().toLowerCase(); if (!q) return [];
    return list.map(function(a){
      var hay = (a.t + ' ' + (a.also || []).join(' ')).toLowerCase(), s = -1;
      if (a.t.toLowerCase().indexOf(q) === 0) s = 3; else if (hay.indexOf(q) >= 0) s = 2; else if ((a.d || '').toLowerCase().indexOf(q) >= 0) s = 1;
      return { a: a, s: s };
    }).filter(function(x){ return x.s > 0; }).sort(function(x, y){ return y.s - x.s || x.a.t.localeCompare(y.a.t); }).slice(0, 8).map(function(x){ return x.a; });
  }
  function draw(){
    hits.innerHTML = '';
    found.forEach(function(a, i){
      var li = el('li'), l = el('a', i === picked ? 'on' : '', a.t); l.href = a.u;
      if (a.d) l.appendChild(el('small', '', a.d)); li.appendChild(l); hits.appendChild(li);
    });
    hits.hidden = !found.length;
  }
  box.addEventListener('input', function(){ found = find(box.value); picked = 0; draw(); });
  box.addEventListener('keydown', function(e){
    if (e.key === 'ArrowDown'){ picked = Math.min(picked + 1, found.length - 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp'){ picked = Math.max(picked - 1, 0); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && found[picked]){ location.href = found[picked].u; }
    else if (e.key === 'Escape'){ hits.hidden = true; }
  });
  document.addEventListener('click', function(e){ if (!search.contains(e.target)) hits.hidden = true; });

  if (!main) return;

  // links to articles that don't exist yet show in red, like a real wiki
  main.querySelectorAll('a[href]').forEach(function(a){
    var h = a.getAttribute('href');
    if (/^(https?:|mailto:|#|\.\/$|\/)/.test(h) || h === './') return;
    if (!known[slug(h)]) { a.classList.add('new'); a.title = 'No article yet'; }
  });

  var file = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  var REPO = 'https://github.com/alternomoney-debug/raddwastaken-wiki';
  var me = known[file];

  // tabs above the title, like Wikipedia. Talk goes to the Discord, Edit and View history go to GitHub.
  if (!main.hasAttribute('data-no-tabs')){
    var tabs = el('nav', 'wk-tabs'); tabs.setAttribute('aria-label', 'Page tools');
    var left = el('div'), right = el('div');
    function tab(group, label, href, on){ var a = el('a', on ? 'on' : '', label); a.href = href; if (/^https?:/.test(href)){ a.target = '_blank'; a.rel = 'noopener'; } group.appendChild(a); }
    tab(left, file === 'index' ? 'Main page' : 'Article', '#top', true);
    tab(left, 'Talk', 'https://discord.gg/j6ZrNMdA63');
    tab(right, 'Read', '#top', true);
    tab(right, 'Edit', REPO + '/edit/main/' + file + '.html');
    tab(right, 'View history', REPO + '/commits/main/' + file + '.html');
    tabs.appendChild(left); tabs.appendChild(right);
    main.insertBefore(tabs, main.firstChild);
  }

  // footnotes: write <span class="cite">where it comes from</span> and it becomes a numbered [1]
  var cites = main.querySelectorAll('span.cite');
  if (cites.length){
    var refs = [], index = {};
    cites.forEach(function(c){
      var text = c.innerHTML.trim(), n = index[text];
      if (!n){ refs.push(text); n = index[text] = refs.length; }
      var sup = el('sup', 'ref'), a = el('a', '', '[' + n + ']'); a.href = '#cite-' + n; sup.appendChild(a);
      c.parentNode.replaceChild(sup, c);
    });
    var rh = el('h2', '', 'References'); rh.id = 'References';
    var ol = el('ol', 'refs');
    refs.forEach(function(r, i){ var li = el('li'); li.id = 'cite-' + (i + 1); li.innerHTML = r; ol.appendChild(li); });
    main.appendChild(rh); main.appendChild(ol);
  }

  // spoilers. A "Story events" section stays hidden until the reader taps the button.
  // Inside any paragraph, <span class="spoiler">text</span> is blacked out until tapped.
  main.querySelectorAll('h2').forEach(function(h){
    if (!/^Story events/.test(h.textContent)) return;
    var parts = [], n = h.nextElementSibling;
    while (n && n.tagName !== 'H2' && !n.classList.contains('catlinks')){ parts.push(n); n = n.nextElementSibling; }
    if (!parts.length) return;
    var box = el('div', 'spoil-box'), btn = el('button', 'spoil-btn', 'Show story events'), hidden = el('div', 'spoil-in');
    btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
    box.appendChild(el('p', '', 'This section reveals what happens in the episodes.'));
    h.parentNode.insertBefore(box, parts[0]); box.appendChild(btn); box.appendChild(hidden);
    parts.forEach(function(x){ hidden.appendChild(x); }); hidden.hidden = true;
    btn.addEventListener('click', function(){
      var open = hidden.hidden; hidden.hidden = !open;
      btn.textContent = open ? 'Hide story events' : 'Show story events'; btn.setAttribute('aria-expanded', String(open));
    });
  });
  main.querySelectorAll('.spoiler').forEach(function(sp){
    sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.title = 'Spoiler: tap to show';
    function show(e){ if (sp.classList.contains('shown')) return; e.preventDefault(); sp.classList.add('shown'); sp.removeAttribute('role'); sp.removeAttribute('title'); sp.removeAttribute('tabindex'); }
    sp.addEventListener('click', show);
    sp.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') show(e); });
  });

  // categories bar at the bottom
  var CATNAMES = { tlsi: 'The Long Shot Initiative', people: 'The Long Shot Initiative characters', ships: 'Ships in The Long Shot Initiative', science: 'Science in The Long Shot Initiative', places: 'Places in The Long Shot Initiative', wirwi: 'Was It Really Worth It?', wpeople: 'Was It Really Worth It? characters', world: 'Wask-ki', rad: 'Rad\u2019s projects' };
  if (me){
    var cats = [me.cat].concat(me.cats || []), bar = el('div', 'catlinks');
    bar.appendChild(el('b', '', 'Categories: '));
    cats.forEach(function(c, i){ if (i) bar.appendChild(document.createTextNode(' | ')); var a = el('a', '', CATNAMES[c] || c); a.href = './#cat-' + c; bar.appendChild(a); });
    main.appendChild(bar);
  }

  // the "From Raddwiki" line under the title
  var h1 = main.querySelector('h1');
  if (h1 && !main.querySelector('.from')){ var f = el('p', 'from', 'From Raddwiki'); h1.parentNode.insertBefore(f, h1.nextSibling); }

  // contents list, built from the headings
  var page = el('div', 'page'); main.parentNode.insertBefore(page, main);
  var heads = main.querySelectorAll('h2, h3');
  if (heads.length >= 2 && !main.hasAttribute('data-no-toc')){
    var nav = el('nav', 'toc'); nav.setAttribute('aria-label', 'Contents');
    nav.appendChild(el('div', 'toc-head', 'Contents'));
    var ul = el('ul'), cur = null, topLi = el('li', 'top'), topA = el('a', '', '(Top)'); topA.href = '#top'; topLi.appendChild(topA); ul.appendChild(topLi);
    heads.forEach(function(h){
      if (!h.id) h.id = h.textContent.trim().replace(/\s+/g, '_').replace(/[^\w'-]/g, '');
      var li = el('li'), a = el('a', '', h.textContent); a.href = '#' + h.id; li.appendChild(a);
      if (h.tagName === 'H2' || !cur){ ul.appendChild(li); cur = li; }
      else { var sub = cur.querySelector('ul'); if (!sub){ sub = el('ul'); cur.appendChild(sub); } sub.appendChild(li); }
    });
    nav.appendChild(ul); page.appendChild(nav);
  } else page.className = 'page no-toc';
  main.id = main.id || 'top';
  page.appendChild(main);

  // footer
  var foot = el('footer', 'wk-foot');
  var p1 = el('p'); p1.appendChild(document.createTextNode('Raddwiki is part of '));
  var site = el('a', '', 'raddwastaken.art'); site.href = 'https://raddwastaken.art/'; p1.appendChild(site);
  p1.appendChild(document.createTextNode('. '));
  var all = el('a', '', 'All articles'); all.href = './#all'; p1.appendChild(all);
  foot.appendChild(p1);
  document.body.appendChild(foot);

  // "This page was last edited on ...", from the page's latest change on GitHub
  if (file !== '404' && window.fetch){
    fetch('https://api.github.com/repos/alternomoney-debug/raddwastaken-wiki/commits?per_page=1&path=' + encodeURIComponent(file + '.html'))
      .then(function(r){ return r.ok ? r.json() : []; })
      .then(function(list){
        if (!list.length) return;
        var d = new Date(list[0].commit.committer.date);
        var M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        var pad = function(x){ return (x < 10 ? '0' : '') + x; };
        var p0 = el('p', '', 'This page was last edited on ' + d.getUTCDate() + ' ' + M[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', at ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ' (UTC).');
        foot.insertBefore(p0, foot.firstChild);
      }).catch(function(){});
  }
})();
