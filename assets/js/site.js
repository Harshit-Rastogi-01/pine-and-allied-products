// Pine & Allied Products — V2. Everything here is an enhancement: without JS all content stays visible.
(() => {
  // Header hairline once the page scrolls.
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    const setOpen = open => {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
    };
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  // Products page: family filter and search.
  const bar = document.querySelector('[data-filter-bar]');
  if (!bar) return;
  const groups = [...document.querySelectorAll('[data-group]')];
  const chips = [...bar.querySelectorAll('[data-filter]')];
  const label = bar.querySelector('.search');
  const input = label.querySelector('input');
  const empty = document.querySelector('[data-empty]');
  let family = 'all';
  label.hidden = false;
  chips.forEach(c => c.setAttribute('role', 'button'));

  const apply = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const g of groups) {
      const familyOk = family === 'all' || g.id === family;
      let n = 0;
      for (const card of g.querySelectorAll('[data-search]')) {
        const ok = familyOk && (!q || card.dataset.search.includes(q));
        card.hidden = !ok;
        if (ok) n++;
      }
      g.hidden = n === 0;
      shown += n;
    }
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === family)));
    const row = bar.querySelector('.chips');
    const active = chips.find(c => c.dataset.filter === family);
    if (row && active) row.scrollLeft = Math.max(0, active.offsetLeft - row.offsetLeft - 20);
    empty.hidden = shown > 0;
    empty.querySelector('[data-q]').textContent = input.value.trim();
  };

  const listTop = () => {
    const first = groups.find(g => !g.hidden);
    if (first && first.getBoundingClientRect().top < 0) first.scrollIntoView({ block: 'start' });
  };

  chips.forEach(c => c.addEventListener('click', e => {
    e.preventDefault();
    family = c.dataset.filter;
    history.replaceState(null, '', family === 'all' ? location.pathname : `#${family}`);
    apply();
    listTop();
  }));
  input.addEventListener('input', apply);
  empty.querySelector('button').addEventListener('click', () => {
    input.value = '';
    family = 'all';
    apply();
    input.focus();
  });

  const fromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const g = groups.find(x => x.id === id);
    if (g) { family = id; apply(); g.scrollIntoView({ block: 'start' }); }
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
