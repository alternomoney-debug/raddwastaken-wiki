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
  logo.appendChild(el('small', '', 'The House on the Bluff and Long Shot wiki'));
  top.appendChild(logo);
  var search = el('div', 'wk-search'), box = el('input'), hits = el('ul');
  box.type = 'search'; box.placeholder = 'Search Raddwiki'; box.setAttribute('aria-label', 'Search Raddwiki'); box.autocomplete = 'off';
  hits.hidden = true; search.appendChild(box); search.appendChild(hits); top.appendChild(search);
  document.body.insertBefore(top, document.body.firstChild);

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
})();
