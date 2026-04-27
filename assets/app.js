(function() {
  const btn = document.getElementById('tocToggle');
  const sidebar = document.getElementById('sidebar');
  if(btn && sidebar) {
    btn.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
})();

(function() {
  const pres = document.querySelectorAll('pre');
  pres.forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      try{
        await navigator.clipboard.writeText(pre.innerText);
        btn.textContent = 'Copied';
        setTimeout(() => btn.textContent = 'Copy', 1200);
      }catch(e) {
        btn.textContent = 'Failed';
        setTimeout(() => btn.textContent = 'Copy', 1400);
      }
    });
    pre.appendChild(btn);
  });
})();

(function() {
  const heads = document.querySelectorAll('h1[id], h2[id], h3[id], h4[id]');
  heads.forEach(h => {
    const a = document.createElement('a');
    a.href = '#' + encodeURIComponent(h.id);
    a.className = 'h-anchor';
    a.textContent = '#';
    a.setAttribute('aria-label', 'Anchor link');
    h.appendChild(a);
  });
})();

(function() {
  const toc = document.querySelector('nav.toc');
  if(!toc) return;

  const rootUl = toc.querySelector('ul');
  if(!rootUl) return;

  const items = Array.from(rootUl.children).filter(n => n && n.tagName === 'LI');
  const frag = document.createDocumentFragment();

  items.forEach(li => {
    const a = li.querySelector(':scope > a');
    const sub = li.querySelector(':scope > ul');

    if(sub && a) {
      const d = document.createElement('details');
      d.className = 'toc-acc';
      d.open = false;

      const s = document.createElement('summary');
      const caret = document.createElement('span');
      caret.className = 'toc-caret';

      s.appendChild(caret);
      s.appendChild(a);
      d.appendChild(s);
      d.appendChild(sub);

      frag.appendChild(d);
    }else if(a) {
      const div = document.createElement('div');
      div.className = 'toc-item';
      div.appendChild(a);
      frag.appendChild(div);
    }
  });

  toc.innerHTML = '';
  toc.appendChild(frag);

  toc.addEventListener('toggle', (e) => {
    const d = e.target;
    if(d && d.tagName === 'DETAILS' && d.classList.contains('toc-acc') && d.open) {
      toc.querySelectorAll('details.toc-acc').forEach(other => {
        if(other !== d) other.open = false;
      });
    }
  }, true);
})();

(function() {
  const toc = document.querySelector('nav.toc');
  const sidebar = document.getElementById('sidebar');
  if(!toc) return;

  function offset() {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--scroll-offset'));
    return Number.isFinite(v) ? v : 14;
  }

  function scrollToEl(el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset();
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  function getIdFromHref(a) {
    const href = a.getAttribute('href') || '';
    if(!href.startsWith('#')) return null;
    return decodeURIComponent(href.slice(1));
  }

  const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
  const idToLink = new Map();
  links.forEach(a => {
    const id = getIdFromHref(a);
    if(id) idToLink.set(id, a);
  });

  const headings = [];
  idToLink.forEach((_, id) => {
    const el = document.getElementById(id);
    if(el) headings.push(el);
  });
  headings.sort((a,b) => (a.offsetTop || 0) - (b.offsetTop || 0));

  let lastActive = null;

  function setActiveById(id, ensureVisible) {
    if(lastActive === id) return;
    lastActive = id;

    links.forEach(l => l.classList.remove('active'));
    const a = idToLink.get(id);
    if(a) {
      a.classList.add('active');

      const d = a.closest('details.toc-acc');
      if(d) d.open = true;

      if(ensureVisible) {
        a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
  }

  toc.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    e.preventDefault();

    const id = getIdFromHref(a);
    if(!id) return;

    const el = document.getElementById(id);
    if(!el) return;

    history.pushState(null, '', '#' + encodeURIComponent(id));
    scrollToEl(el);
    setActiveById(id, true);

    if(sidebar && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
    }
  });

  function isAtBottom() {
    const scrollBottom = window.pageYOffset + window.innerHeight;
    const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    return scrollBottom >= (docHeight - 2);
  }

  let ticking = false;

  function updateActive() {
    ticking = false;
    if(!headings.length) return;

    if(isAtBottom()) {
      setActiveById(headings[headings.length - 1].id, true);
      return;
    }

    const line = offset() + 8;
    let current = headings[0];

    for(let i=0; i<headings.length; i++) {
      const h = headings[i];
      const top = h.getBoundingClientRect().top;
      if(top <= line) current = h;
      else break;
    }

    if(current && current.id) {
      setActiveById(current.id, true);
    }
  }

  window.addEventListener('scroll', () => {
    if(!ticking) {
      ticking = true;
      requestAnimationFrame(updateActive);
    }
  }, { passive: true });

  window.addEventListener('resize', updateActive);
  window.addEventListener('hashchange', updateActive);
  updateActive();
})();

(function() {
  const inp = document.getElementById('tocSearch');
  const toc = document.querySelector('nav.toc');
  if(!inp || !toc) return;

  function allGroups() {
    return Array.from(toc.children);
  }

  const textOf = (el) => (el.textContent || '').toLowerCase();

  inp.addEventListener('input', () => {
    const q = inp.value.trim().toLowerCase();
    const groups = allGroups();

    if(!q) {
      groups.forEach(g => {
        g.style.display = '';
        if(g.tagName === 'DETAILS') g.open = false;
      });
      return;
    }

    groups.forEach(g => {
      const match = textOf(g).includes(q);
      g.style.display = match ? '' : 'none';
      if(match && g.tagName === 'DETAILS') g.open = true;
    });
  });
})();
