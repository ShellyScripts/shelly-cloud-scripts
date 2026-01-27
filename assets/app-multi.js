(function () {
    const btn = document.getElementById('tocToggle');
    const sidebar = document.getElementById('sidebar');
    if (btn && sidebar) {
        btn.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
})();

(function () {
    const pres = document.querySelectorAll('pre');
    pres.forEach(pre => {
        if (pre.querySelector('.copy-btn')) return;

        const btn = document.createElement('button');
        btn.className = 'copy-btn';
        btn.type = 'button';
        btn.textContent = 'Copy';

        btn.addEventListener('click', async () => {
            try {
                const codeEl = pre.querySelector('code');
                const text = codeEl ? codeEl.innerText : pre.innerText;

                await navigator.clipboard.writeText(text);
                btn.textContent = 'Copied';
                setTimeout(() => (btn.textContent = 'Copy'), 1200);
            } catch (e) {
                btn.textContent = 'Failed';
                setTimeout(() => (btn.textContent = 'Copy'), 1400);
            }
        });

        pre.appendChild(btn);
    });
})();

(function () {
    const heads = document.querySelectorAll('h1[id], h2[id], h3[id], h4[id]');
    heads.forEach(h => {
        if (h.querySelector(':scope > .h-anchor')) return;

        const a = document.createElement('a');
        a.href = '#' + encodeURIComponent(h.id);
        a.className = 'h-anchor';
        a.textContent = '#';
        a.setAttribute('aria-label', 'Anchor link');
        h.appendChild(a);
    });
})();

(function () {
    const toc = document.querySelector('nav.toc');
    if (!toc) return;

    const rootUl = toc.querySelector('ul');
    if (!rootUl) return;

    const items = Array.from(rootUl.children).filter(n => n && n.tagName === 'LI');
    const frag = document.createDocumentFragment();

    items.forEach(li => {
        const a = li.querySelector(':scope > a');
        const sub = li.querySelector(':scope > ul');

        if (sub && a) {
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
        } else if (a) {
            const div = document.createElement('div');
            div.className = 'toc-item';
            div.appendChild(a);
            frag.appendChild(div);
        }
    });

    toc.innerHTML = '';
    toc.appendChild(frag);

    toc.addEventListener(
        'toggle',
        (e) => {
            const d = e.target;
            if (d && d.tagName === 'DETAILS' && d.classList.contains('toc-acc') && d.open) {
                toc.querySelectorAll('details.toc-acc').forEach(other => {
                    if (other !== d) other.open = false;
                });
            }
        },
        true
    );
})();

(function () {
    const toc = document.querySelector('nav.toc');
    const sidebar = document.getElementById('sidebar');
    if (!toc) return;

    let manualActiveId = null;

    function offset() {
        const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--scroll-offset'));
        return Number.isFinite(v) ? v : 14;
    }

    function scrollToEl(el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - offset();
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    function parseHrefToSamePageId(href) {
        if (!href) return null;

        if (href.startsWith('#')) {
            const id = href.slice(1);
            return id ? decodeURIComponent(id) : null;
        }

        try {
            const u = new URL(href, window.location.href);
            if (u.origin !== window.location.origin) return null;

            const norm = (p) => {
                if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);

                if (p.toLowerCase().endsWith('.html')) p = p.slice(0, -5);

                if (p === '/index') p = '/';
                if (p.endsWith('/index')) p = p.slice(0, -('/index'.length)) || '/';

                return p;
            };

            const currentPath = norm(window.location.pathname);
            const linkPath = norm(u.pathname);

            if (currentPath === linkPath && u.hash) {
                return decodeURIComponent(u.hash.slice(1));
            }
        } catch (_e) { }

        return null;
    }

    const links = Array.from(toc.querySelectorAll('a[href]'));

    const idToLink = new Map();
    links.forEach(a => {
        const id = parseHrefToSamePageId(a.getAttribute('href'));
        if (id) idToLink.set(id, a);
    });

    const headings = [];
    idToLink.forEach((_, id) => {
        const el = document.getElementById(id);
        if (el) headings.push(el);
    });
    headings.sort((a, b) => (a.offsetTop || 0) - (b.offsetTop || 0));

    let lastActive = null;

    function setActiveById(id, ensureVisible) {
        if (!id || lastActive === id) return;
        lastActive = id;

        links.forEach(l => l.classList.remove('active'));
        const a = idToLink.get(id);
        if (a) {
            a.classList.add('active');

            const d = a.closest('details.toc-acc');
            if (d) d.open = true;

            if (ensureVisible) a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    toc.addEventListener('click', (e) => {
        const a = e.target.closest('a[href]');
        if (!a) return;

        const href = a.getAttribute('href') || '';
        const sameId = parseHrefToSamePageId(href);

        if (sameId) {
            const el = document.getElementById(sameId);
            if (!el) return;

            e.preventDefault();

            manualActiveId = sameId;

            const clean = window.location.pathname + window.location.search;
            history.replaceState(null, '', clean);

            scrollToEl(el);
            setActiveById(sameId, true);

            if (sidebar && sidebar.classList.contains('open')) sidebar.classList.remove('open');
        }
    });

    function isAtBottom() {
        const scrollBottom = window.pageYOffset + window.innerHeight;
        const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        return scrollBottom >= (docHeight - 2);
    }

    let ticking = false;

    function computeActiveFromScroll() {
        if (!headings.length) return;

        if (isAtBottom()) {
            if (manualActiveId && manualActiveId !== headings[headings.length - 1].id) manualActiveId = null;
            setActiveById(headings[headings.length - 1].id, true);
            return;
        }

        const line = offset() + 8;
        let current = headings[0];

        for (let i = 0; i < headings.length; i++) {
            const h = headings[i];
            const top = h.getBoundingClientRect().top;
            if (top <= line) current = h;
            else break;
        }

        if (current && current.id) {
            if (manualActiveId && manualActiveId !== current.id) manualActiveId = null;
            setActiveById(current.id, true);
        }
    }

    function updateActive() {
        ticking = false;
        computeActiveFromScroll();
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateActive);
        }
    }, { passive: true });

    window.addEventListener('resize', updateActive);

    computeActiveFromScroll();
})();


(function () {
    const inp = document.getElementById('tocSearch');
    const toc = document.querySelector('nav.toc');
    if (!inp || !toc) return;

    function allGroups() {
        return Array.from(toc.children);
    }

    const textOf = (el) => (el.textContent || '').toLowerCase();

    inp.addEventListener('input', () => {
        const q = inp.value.trim().toLowerCase();
        const groups = allGroups();

        if (!q) {
            groups.forEach(g => {
                g.style.display = '';
                if (g.tagName === 'DETAILS') g.open = false;
            });
            return;
        }

        groups.forEach(g => {
            const match = textOf(g).includes(q);
            g.style.display = match ? '' : 'none';
            if (match && g.tagName === 'DETAILS') g.open = true;
        });
    });
})();

(function () {
    function offset() {
        const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--scroll-offset'));
        return Number.isFinite(v) ? v : 14;
    }

    function scrollToId(id) {
        const el = document.getElementById(id);
        if (!el) return false;

        const y = el.getBoundingClientRect().top + window.pageYOffset - offset();
        window.scrollTo({ top: y, behavior: 'auto' });
        return true;
    }

    function setTocActive(id) {
        const toc = document.querySelector('nav.toc');
        if (!toc) return;

        const links = Array.from(toc.querySelectorAll('a[href]'));
        links.forEach(l => l.classList.remove('active'));

        const match = links.find(a => {
            const href = a.getAttribute('href') || '';
            return href === ('#' + id) || href.endsWith('#' + id);
        });

        if (match) {
            match.classList.add('active');
            const d = match.closest('details.toc-acc');
            if (d) d.open = true;
            match.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    function cleanHashButKeepBehavior() {
        const raw = window.location.hash;
        if (!raw || raw.length < 2) return;

        const id = decodeURIComponent(raw.slice(1));
        if (!id) return;

        const clean = window.location.pathname + window.location.search;
        history.replaceState(null, '', clean);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (scrollToId(id)) setTocActive(id);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', cleanHashButKeepBehavior);
    } else {
        cleanHashButKeepBehavior();
    }
})();
