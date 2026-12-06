/*
  WikiRadd: adds the header, menu, search, contents, appearance settings and footer to every page.
  An article page only needs:
    <main> ...the article... </main>
    <script src="articles.js"></script><script src="wiki.js"></script>
  To add an article, make NewName.html and add one line to articles.js.
*/
(function(){
  var list = window.ARTICLES || [], groups = window.GROUPS || [];
  var main = document.querySelector('main');
  var root = document.documentElement;
  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function slug(u){ return (u || '').replace(/^\.\//, '').replace(/\.html$/, '').split(/[?#]/)[0]; }
  function load(k, d){ try { return localStorage.getItem('rw-' + k) || d; } catch(e){ return d; } }
  function save(k, v){ try { localStorage.setItem('rw-' + k, v); } catch(e){} }
  var known = {}; list.forEach(function(a){ known[a.u] = a; if (a.show) known[a.show] = a; });
  var groupOf = {}; groups.forEach(function(g){ g.cats.forEach(function(c){ groupOf[c[0]] = g; }); });

  // appearance settings, saved per browser
  var prefs = { text: load('text', 'standard'), width: load('width', 'wide'), theme: load('theme', 'dark') };
  function applyPrefs(){ root.setAttribute('data-text', prefs.text); root.setAttribute('data-width', prefs.width); root.setAttribute('data-theme', prefs.theme); }
  applyPrefs();

  var file = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  var REPO = 'https://github.com/alternomoney-debug/raddwastaken-wiki';
  var me = known[file];
  var isShow = !!(me && me.show === file);
  if (isShow) root.classList.add('show-mode');
  // in-world pages belong to Waskipedia; real life, the show, NILA and Show info pages belong to WikiRadd
  var outside = !me || isShow || /\((NILA|RL)\)$/.test(me.t) || me.cat === 'rad' || me.cat === 'wirwi' || me.cat === 'wpeople';
  var SITE = outside ? 'WikiRadd' : 'Waskipedia', TAG = outside ? 'The Radd encyclopedia' : 'The Wask-ki encyclopedia';

  // ---------- header: menu button, logo, search, links ----------
  var top = el('header', 'wk-top');
  var menuBtn = el('button', 'wk-icon'); menuBtn.type = 'button'; menuBtn.setAttribute('aria-label', 'Main menu'); menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M1 3h18v2H1zm0 6h18v2H1zm0 6h18v2H1z"/></svg>';
  top.appendChild(menuBtn);
  var logo = el('a', 'wk-logo'); logo.href = './';
  logo.appendChild(el('span', 'wm', SITE)); logo.appendChild(el('small', '', TAG));
  top.appendChild(logo);

  var search = el('form', 'wk-search'), box = el('input'), go = el('button', '', 'Search'), hits = el('ul');
  search.setAttribute('role', 'search');
  box.type = 'search'; box.placeholder = 'Search ' + SITE; box.setAttribute('aria-label', 'Search ' + SITE); box.autocomplete = 'off';
  go.type = 'submit'; hits.hidden = true;
  search.appendChild(box); search.appendChild(go); search.appendChild(hits); top.appendChild(search);

  var user = el('nav', 'wk-user'); user.setAttribute('aria-label', 'Links');
  var showLook = el('button', 'wk-link', 'Appearance'); showLook.type = 'button'; showLook.hidden = true;
  user.appendChild(showLook);
  var site = el('a', '', 'raddwastaken.art'); site.href = 'https://raddwastaken.art/'; user.appendChild(site);
  var disc = el('a', '', 'Discord'); disc.href = 'https://discord.gg/j6ZrNMdA63'; disc.target = '_blank'; disc.rel = 'noopener'; user.appendChild(disc);
  top.appendChild(user);
  document.body.insertBefore(top, document.body.firstChild);

  // main menu, like Wikipedia's: navigation, then one block per section of the wiki
  var menu = el('div', 'wk-mainmenu'); menu.hidden = true;
  menu.appendChild(el('div', 'mm-head', 'Main menu'));
  function block(title, links){
    var b = el('div', 'mm-block'); b.appendChild(el('div', 'mm-title', title));
    links.forEach(function(l){ var a = el('a', '', l[0]); a.href = l[1]; b.appendChild(a); });
    menu.appendChild(b);
  }
  block('Navigation', [['Main page', './'], ['All articles', './#all'], ['Random article', '#random']]);
  groups.forEach(function(g){
    block(groups.length === 1 ? 'Categories' : g.name, g.cats.filter(function(c){ return list.some(function(a){ return a.cat === c[0]; }); }).map(function(c){ return [c[1], './#cat-' + c[0]]; }));
  });
  top.appendChild(menu);
  menuBtn.addEventListener('click', function(e){ e.stopPropagation(); menu.hidden = !menu.hidden; menuBtn.setAttribute('aria-expanded', String(!menu.hidden)); });
  menu.addEventListener('click', function(e){
    var a = e.target.closest('a'); if (!a) return;
    if (a.getAttribute('href') === '#random'){ e.preventDefault(); var pick = list[Math.floor(Math.random() * list.length)]; if (pick) location.href = pick.u; }
    menu.hidden = true;
  });

  // search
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
    if (!found.length && box.value.trim()){ hits.appendChild(el('li', 'none', 'No articles match.')); }
    hits.hidden = !box.value.trim();
  }
  box.addEventListener('input', function(){ found = find(box.value); picked = 0; draw(); });
  box.addEventListener('keydown', function(e){
    if (e.key === 'ArrowDown'){ picked = Math.min(picked + 1, found.length - 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp'){ picked = Math.max(picked - 1, 0); draw(); e.preventDefault(); }
    else if (e.key === 'Escape'){ hits.hidden = true; }
  });
  search.addEventListener('submit', function(e){ e.preventDefault(); found = find(box.value); if (found[picked]) location.href = found[picked].u; else draw(); });
  document.addEventListener('click', function(e){
    if (!search.contains(e.target)) hits.hidden = true;
    if (!menu.contains(e.target) && !menuBtn.contains(e.target)) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  if (!main) return;

  // links to articles that don't exist yet show in red, like a real wiki
  main.querySelectorAll('a[href]').forEach(function(a){
    var h = a.getAttribute('href');
    if (/^(https?:|mailto:|#|\.\/$|\/)/.test(h) || h === './') return;
    if (!known[slug(h)]) { a.classList.add('new'); a.title = 'No article yet'; }
  });
  // links to the real Wikipedia get a title so readers know where they go
  main.querySelectorAll('a[href*="wikipedia.org/wiki/"]').forEach(function(a){
    a.classList.add('wp');
    if (!a.title) a.title = 'Wikipedia: ' + decodeURIComponent(a.getAttribute('href').split('/wiki/')[1]).replace(/_/g, ' ');
  });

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
    var ep = /^Story events/.test(h.textContent); if (!ep && !/\(spoilers\)$/.test(h.textContent.trim())) return;
    var parts = [], n = h.nextElementSibling;
    while (n && n.tagName !== 'H2' && !n.classList.contains('catlinks')){ parts.push(n); n = n.nextElementSibling; }
    if (!parts.length) return;
    var sbox = el('div', 'spoil-box'), btn = el('button', 'spoil-btn', ep ? 'Show story events' : 'Show spoilers'), hidden = el('div', 'spoil-in');
    btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
    sbox.appendChild(el('p', '', ep ? 'This section reveals what happens in the episodes.' : 'This section contains spoilers.'));
    h.parentNode.insertBefore(sbox, parts[0]); sbox.appendChild(btn); sbox.appendChild(hidden);
    parts.forEach(function(x){ hidden.appendChild(x); }); hidden.hidden = true;
    btn.addEventListener('click', function(){
      var open = hidden.hidden; hidden.hidden = !open;
      btn.textContent = (open ? 'Hide ' : 'Show ') + (ep ? 'story events' : 'spoilers'); btn.setAttribute('aria-expanded', String(open));
    });
  });
  main.querySelectorAll('.spoiler').forEach(function(sp){
    sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.title = 'Spoiler: tap to show';
    function show(e){ if (sp.classList.contains('shown')) return; e.preventDefault(); sp.classList.add('shown'); sp.removeAttribute('role'); sp.removeAttribute('title'); sp.removeAttribute('tabindex'); }
    sp.addEventListener('click', show);
    sp.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') show(e); });
  });

  // categories bar at the bottom
  var CATNAMES = {}; groups.forEach(function(g){ g.cats.forEach(function(c){ CATNAMES[c[0]] = c[1]; }); });
  if (me){
    var cats = [me.cat].concat(me.cats || []), bar = el('div', 'catlinks');
    bar.appendChild(el('b', '', 'Categories: '));
    cats.forEach(function(c, i){ if (i) bar.appendChild(document.createTextNode(' | ')); var a = el('a', '', CATNAMES[c] || c); a.href = './#cat-' + c; bar.appendChild(a); });
    main.appendChild(bar);
  }

  // heading ids, worked out before the [edit] links are added
  var heads = main.querySelectorAll('h2, h3');
  heads.forEach(function(h){ h.setAttribute('data-label', h.textContent.trim()); if (!h.id) h.id = h.textContent.trim().replace(/\s+/g, '_').replace(/[^\w'-]/g, ''); });

  // [edit] links beside each section heading, like Wikipedia
  if (file !== 'index' && file !== '404'){
    main.querySelectorAll('h2').forEach(function(h){
      var s = el('span', 'editsection'), a = el('a', '', 'edit'); a.href = REPO + '/edit/main/' + file + '.html'; a.target = '_blank'; a.rel = 'noopener';
      s.appendChild(document.createTextNode('[')); s.appendChild(a); s.appendChild(document.createTextNode(']'));
      h.appendChild(s);
    });
  }

  // title, then tabs, then the "From WikiRadd" line, like Wikipedia
  var h1 = main.querySelector('h1');
  var tabs = null;
  if (!main.hasAttribute('data-no-tabs')){
    tabs = el('nav', 'wk-tabs'); tabs.setAttribute('aria-label', 'Page tools');
    var left = el('div'), right = el('div');
    var tab = function(group, label, href, on){ var a = el('a', on ? 'on' : '', label); a.href = href; if (/^https?:/.test(href)){ a.target = '_blank'; a.rel = 'noopener'; } group.appendChild(a); };
    if (me && me.show){ tab(left, 'Article', isShow ? me.u : '#top', !isShow); tab(left, 'Show info', isShow ? '#top' : me.show, isShow); }
    else tab(left, file === 'index' ? 'Main page' : 'Article', '#top', true);
    tab(left, 'Talk', 'https://discord.gg/j6ZrNMdA63');
    tab(right, 'Read', '#top', true);
    tab(right, 'Edit', REPO + '/edit/main/' + file + '.html');
    tab(right, 'View history', REPO + '/commits/main/' + file + '.html');
    tabs.appendChild(left); tabs.appendChild(right);
  }
  if (h1){
    var after = h1;
    if (tabs){ h1.parentNode.insertBefore(tabs, after.nextSibling); after = tabs; }
    if (!main.querySelector('.from')){
      var f = el('p', 'from', 'From ' + SITE + ', the ' + (outside ? 'Radd' : 'Wask-ki') + ' encyclopedia');
      h1.parentNode.insertBefore(f, after.nextSibling);
    }
  } else if (tabs) main.insertBefore(tabs, main.firstChild);

  // page layout: contents on the left, article in the middle, appearance on the right
  var page = el('div', 'page'); main.parentNode.insertBefore(page, main);
  var nav = null;
  if (heads.length >= 2 && !main.hasAttribute('data-no-toc')){
    nav = el('nav', 'toc'); nav.setAttribute('aria-label', 'Contents');
    var th = el('div', 'side-head'); th.appendChild(el('span', '', 'Contents'));
    var hideToc = el('button', 'pill', 'hide'); hideToc.type = 'button'; th.appendChild(hideToc);
    nav.appendChild(th);
    var ul = el('ul'), cur = null, topLi = el('li', 'top'), topA = el('a', '', '(Top)'); topA.href = '#top'; topLi.appendChild(topA); ul.appendChild(topLi);
    heads.forEach(function(h){
      var li = el('li'), a = el('a', '', h.getAttribute('data-label')); a.href = '#' + h.id; li.appendChild(a);
      if (h.tagName === 'H2' || !cur){ ul.appendChild(li); cur = li; }
      else {
        var sub = cur.querySelector('ul');
        if (!sub){
          sub = el('ul'); cur.appendChild(sub);
          var chev = el('button', 'chev'); chev.type = 'button'; chev.setAttribute('aria-label', 'Show or hide subsections'); chev.setAttribute('aria-expanded', 'true');
          chev.addEventListener('click', (function(s, c){ return function(){ s.hidden = !s.hidden; c.setAttribute('aria-expanded', String(!s.hidden)); }; })(sub, chev));
          cur.insertBefore(chev, cur.firstChild); cur.classList.add('has-sub');
        }
        sub.appendChild(li);
      }
    });
    nav.appendChild(ul); page.appendChild(nav);
    var showToc = el('button', 'wk-icon toc-show'); showToc.type = 'button'; showToc.title = 'Show contents'; showToc.setAttribute('aria-label', 'Show contents');
    showToc.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M1 3h2v2H1zm4 0h14v2H5zM1 9h2v2H1zm4 0h14v2H5zm-4 6h2v2H1zm4 0h14v2H5z"/></svg>';
    if (h1) h1.insertBefore(showToc, h1.firstChild);
    var setToc = function(on){ nav.hidden = !on; showToc.hidden = on; page.classList.toggle('no-toc', !on); save('toc', on ? 'show' : 'hide'); };
    hideToc.addEventListener('click', function(){ setToc(false); });
    showToc.addEventListener('click', function(){ setToc(true); });
    setToc(load('toc', 'show') !== 'hide');
  } else page.classList.add('no-toc');
  main.id = main.id || 'top';
  page.appendChild(main);

  // appearance panel on the right: text size, width and color
  var look = el('aside', 'look'); look.setAttribute('aria-label', 'Appearance');
  var lh = el('div', 'side-head'); lh.appendChild(el('span', '', 'Appearance'));
  var hideLook = el('button', 'pill', 'hide'); hideLook.type = 'button'; lh.appendChild(hideLook); look.appendChild(lh);
  function radios(title, key, opts){
    var fs = el('fieldset'); fs.appendChild(el('legend', '', title));
    opts.forEach(function(o){
      var lab = el('label'), r = el('input'); r.type = 'radio'; r.name = 'rw-' + key; r.value = o[0]; r.checked = prefs[key] === o[0];
      r.addEventListener('change', function(){ prefs[key] = o[0]; save(key, o[0]); applyPrefs(); });
      lab.appendChild(r); lab.appendChild(document.createTextNode(o[1])); fs.appendChild(lab);
    });
    look.appendChild(fs);
  }
  radios('Text', 'text', [['small', 'Small'], ['standard', 'Standard'], ['large', 'Large']]);
  radios('Width', 'width', [['standard', 'Standard'], ['wide', 'Wide']]);
  radios('Color', 'theme', [['auto', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']]);
  page.appendChild(look);
  var setLook = function(on){ look.hidden = !on; showLook.hidden = on; page.classList.toggle('no-look', !on); save('look', on ? 'show' : 'hide'); };
  hideLook.addEventListener('click', function(){ setLook(false); });
  showLook.addEventListener('click', function(){ setLook(true); });
  setLook(load('look', 'show') !== 'hide');

  // footer
  var foot = el('footer', 'wk-foot');
  var p1 = el('p'); p1.appendChild(document.createTextNode('WikiRadd and Waskipedia are part of '));
  var site2 = el('a', '', 'raddwastaken.art'); site2.href = 'https://raddwastaken.art/'; p1.appendChild(site2);
  p1.appendChild(document.createTextNode('. '));
  var all = el('a', '', 'All articles'); all.href = './#all'; p1.appendChild(all);
  foot.appendChild(p1);
  document.body.appendChild(foot);

  // "This page was last edited on ...", from the page's latest change on GitHub
  if (file !== '404' && window.fetch){
    fetch('https://api.github.com/repos/alternomoney-debug/raddwastaken-wiki/commits?per_page=1&path=' + encodeURIComponent(file + '.html'))
      .then(function(r){ return r.ok ? r.json() : []; })
      .then(function(res){
        if (!res.length) return;
        var d = new Date(res[0].commit.committer.date);
        var M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        var pad = function(x){ return (x < 10 ? '0' : '') + x; };
        var p0 = el('p', '', 'This page was last edited on ' + d.getUTCDate() + ' ' + M[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', at ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ' (UTC).');
        foot.insertBefore(p0, foot.firstChild);
      }).catch(function(){});
  }
})();
