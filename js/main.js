(function () {
  const C = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICONS = {
    paper: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4M9 12h6M9 16h6"/>',
    arxiv: '<path d="M4 4l16 16M20 4L4 20"/>',
    rednote: '<path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3z"/><path d="M5 18a3 3 0 0 1 3-3h11M9 7h6M9 10.5h4"/>',
    hf: '<circle cx="12" cy="11" r="8"/><path d="M9 9h.01M15 9h.01"/><path d="M8.5 12.5a4 4 0 0 0 7 0"/><path d="M3.5 15.5l3 3.5M20.5 15.5l-3 3.5"/>',
    code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
    hub: '<circle cx="12" cy="12" r="3"/><circle cx="4" cy="6" r="2"/><circle cx="20" cy="6" r="2"/><circle cx="12" cy="21" r="2"/><path d="M6 7l4 3M18 7l-4 3M12 15v4"/>',
    quote: '<path d="M7 7h4v4H8l-1 4M15 7h4v4h-3l-1 4"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
    wechat: '<path d="M10 4C5.6 4 2 6.9 2 10.5c0 2 1.1 3.8 2.9 5L4 18l3-1.5c.9.3 1.9.4 3 .4"/><path d="M15.5 9c3.6 0 6.5 2.4 6.5 5.3 0 1.6-.9 3-2.3 4L20 20l-2.6-1.2c-.6.2-1.2.2-1.9.2-3.6 0-6.5-2.4-6.5-5.3S11.9 9 15.5 9z"/>',
    feishu: '<path d="M3 11l18-7-6 17-4-7z"/><path d="M11 14l4-4"/>',
    discord: '<path d="M7 6c1.5-.7 3.2-1 5-1s3.5.3 5 1c1.8 2.5 3 5.5 3 9-1.5 1.3-3.2 2.2-5 2.6l-1-1.8M7 6C5.2 8.5 4 11.5 4 15c1.5 1.3 3.2 2.2 5 2.6l1-1.8"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // ---------- hero ----------
  function initHero() {
    $('#hero-title').innerHTML = `<span class="grad-text">${esc(C.title)}</span>`;
    $('#hero-subtitle').textContent = C.subtitle;
    $('#hero-tagline').textContent = C.tagline;
    $('#hero-authors').innerHTML = `<a href="#team">${esc(C.byline)}</a>`;
    $('#hero-links').innerHTML = C.links.map((l, i) => {
      const cls = i === 0 ? 'btn btn-primary' : 'btn';
      const inner = `${icon(l.icon)}${esc(l.label)}`;
      return l.url
        ? `<a class="${cls}" href="${esc(l.url)}"${l.url.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${inner}</a>`
        : `<span class="${cls}" aria-disabled="true">${inner}<span class="soon">soon</span></span>`;
    }).join('');

    const hero = $('.hero');
    const video = $('#hero-video');
    window.HeroScene.init($('#hero-canvas'), $('#hero-caption'));
    if (!C.heroVideo) return;
    video.addEventListener('loadeddata', () => {
      hero.classList.add('has-video');
      window.HeroScene.stop();
      $('#hero-caption').innerHTML = '<b>Real robot</b><br>autonomous rollout';
      video.play().catch(() => {});
    }, { once: true });
    if (C.heroPoster) video.poster = C.heroPoster;
    video.src = C.heroVideo;
  }

  // ---------- nav, rail, scrollspy ----------
  function initNav() {
    const nav = $('#nav');
    const rail = $('#rail');
    const ids = ['overview', 'hard', 'demos', 'method', 'results', 'principles', 'opensource', 'community', 'team', 'bibtex'];
    const labels = { overview: 'Overview', hard: 'Hard Tasks', demos: 'Demos', method: 'Method', results: 'Results', principles: 'Findings', opensource: 'Open Source', community: 'Community', team: 'Team', bibtex: 'BibTeX' };
    rail.innerHTML = ids.map((id) => `<a href="#${id}" data-id="${id}"><span>${labels[id]}</span><i></i></a>`).join('');

    const onScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 40);
      rail.classList.toggle('show', y > window.innerHeight * 0.6);
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      document.querySelectorAll('.nav-links a, .rail a').forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- reveal & counters ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
      e.target.dispatchEvent(new CustomEvent('revealed'));
    });
  }, { threshold: 0.15 });
  const observeReveal = (root = document) => root.querySelectorAll('.reveal, .step, .bars').forEach((el) => revealObserver.observe(el));

  function countUp(el, target, prefix, unit, decimals = 0) {
    const dur = 1400;
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const v = (target * (1 - Math.pow(1 - k, 3))).toFixed(decimals);
      el.textContent = `${prefix}${v}${unit}`;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ---------- overview ----------
  function initOverview() {
    $('#analogy-row').innerHTML = C.analogy.map((a, i) => `
      ${i ? '<div class="analogy-plus mono" aria-hidden="true">+</div>' : ''}
      <div class="analogy-item"><div class="k mono">${esc(a.k)}</div><div class="v">${esc(a.v)}</div><p>${esc(a.text)}</p></div>`).join('');
    $('#tldr').innerHTML = C.tldr.map((t) => `<div class="card"><div class="k">${esc(t.k)}</div><p>${esc(t.v)}</p></div>`).join('');
    const stats = $('#stats');
    stats.innerHTML = C.headline.map((s) => {
      const tbd = s.value === null || s.value === undefined;
      const d = s.decimals || 0;
      return `<div class="stat"><div class="num ${tbd ? 'tbd' : 'grad-text'}" data-v="${tbd ? '' : s.value}" data-d="${d}" data-p="${esc(s.prefix)}" data-u="${esc(s.unit)}">${tbd ? 'TBD' : `${esc(s.prefix)}${(0).toFixed(d)}${esc(s.unit)}`}</div><div class="lab">${esc(s.label)}</div><div class="note">${esc(s.note)}</div></div>`;
    }).join('');
    stats.addEventListener('revealed', () => {
      stats.querySelectorAll('.num[data-v]').forEach((n) => {
        if (n.dataset.v !== '') countUp(n, Number(n.dataset.v), n.dataset.p, n.dataset.u, Number(n.dataset.d));
      });
    }, { once: true });
  }

  // ---------- media helpers ----------
  function placeholder(path, label) {
    const detail = label ? `<div>${path ? `add <code>${esc(path)}</code>` : 'video coming soon'}</div>` : '';
    return `<div class="ph"><div class="ph-icon">${icon('play')}</div><div>${esc(label || 'Video coming soon')}</div>${detail}</div>`;
  }

  function figure(el, f) {
    if (!f || !f.src) { el.remove(); return; }
    el.innerHTML = `<img src="${esc(f.src)}" alt="${esc(f.caption)}" loading="lazy" />${f.caption ? `<figcaption>${esc(f.caption)}</figcaption>` : ''}`;
  }

  // ---------- hard demos ----------
  function initHard() {
    const h = C.hardDemos;
    $('#hard-title').textContent = h.title;
    $('#hard-lede').textContent = h.lede;
    const grid = $('#hard-grid');
    h.items.forEach((d, i) => {
      const card = document.createElement('article');
      card.className = 'hard reveal';
      card.style.transitionDelay = `${i * 120}ms`;
      card.innerHTML = `
        <div class="hard-head"><span class="demo-badge">${esc(d.tag)}</span></div>
        <div class="hard-media"></div>
        <div class="hard-info"><div class="n mono">0${i + 1}</div><div><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div></div>`;
      const media = card.querySelector('.hard-media');
      // The card loops a light 720p silent preview; the lightbox plays the full 1080p clip with sound.
      mountClip(media, d.src && previewOf(d.src, 'mp4'), d.title, false, d.poster || (d.src && previewOf(d.src, 'jpg')), true, d.src);
      media.addEventListener('click', () => {
        if (media.dataset.missing) return toast('This video has not been added yet');
        openLightbox(d.src);
      });
      grid.appendChild(card);
    });
  }

  // Attach a looping clip; fall back to a placeholder tile if the file is missing.
  function mountClip(container, src, label, controls, poster, observe = !controls, fallback = '') {
    const v = document.createElement('video');
    if (!src) {
      container.insertAdjacentHTML('beforeend', placeholder('', label));
      container.dataset.missing = '1';
      return v;
    }
    if (poster) v.poster = poster;
    v.muted = true;
    v.loop = !controls;
    v.playsInline = true;
    v.preload = 'metadata';
    if (controls) v.controls = true;
    v.addEventListener('error', () => {
      // A missing preview falls back to the full clip before giving up.
      if (fallback && !v.src.endsWith(fallback)) { v.removeAttribute('poster'); v.src = fallback; return; }
      container.querySelector('video')?.remove();
      container.insertAdjacentHTML('beforeend', placeholder(src, label));
      container.dataset.missing = '1';
    });
    v.src = src;
    container.appendChild(v);
    if (observe) playObserver.observe(v);
    return v;
  }

  // Only play clips that are on screen.
  const playObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.25 });

  // Paired previews restart together when their card comes into view, so both sides stay in step.
  const pairObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const vids = [...e.target.querySelectorAll('.demo-media > video:not(.demo-pair-bg)')];
      if (e.isIntersecting) vids.forEach((v) => { v.currentTime = 0; v.play().catch(() => {}); });
      else vids.forEach((v) => v.pause());
    });
  }, { threshold: 0.25 });

  // Cards play a short preview (assets/videos/<type>/preview/<name>.mp4, cover .jpg); the lightbox plays the full clip.
  const previewOf = (src, ext) => src.replace(/([^/]+)\.mp4$/, `preview/$1.${ext}`);

  // ---------- demos ----------
  function demoCardContent(demo, media, route) {
    return `
      <div class="demo-frame">
        <span class="demo-badge">${esc(demo.type)}</span>
        ${demo.speed ? `<span class="demo-badge demo-speed">${esc(demo.speed)}</span>` : ''}
        ${media}
      </div>
      <div class="demo-info">
        <h4>${esc(demo.title)}</h4>
        <div class="demo-route">${route}</div>
      </div>`;
  }

  function renderDemoPair(card, demo) {
    // Fixed panels with centered labels stay symmetric whatever each clip's resolution.
    card.innerHTML = `
      <div class="demo-pair-head">
        <h4>${esc(demo.title)}</h4>
      </div>
      <div class="demo-pair-media">
        <div class="demo-media" data-side="from"></div>
        <span class="demo-pair-arrow" aria-hidden="true">→</span>
        <div class="demo-media" data-side="to"></div>
        <span class="demo-pair-label">${esc(demo.from)}</span>
        <span class="demo-pair-label">${esc(demo.to)}</span>
      </div>`;

    // Every panel is 16:9. A 16:9 clip fills it; any other clip is shown whole at full panel
    // height over a blurred copy of itself, so all clips appear at the same size with no black bars.
    card.querySelectorAll('.demo-media').forEach((media) => {
      const side = media.dataset.side;
      const src = demo.clips[side];
      const v = mountClip(media, src && previewOf(src, 'mp4'), undefined, false, src && previewOf(src, 'jpg'), false, src);
      if (!src) return;
      if (demo.speed && demo.speed[side]) {
        media.insertAdjacentHTML('beforeend', `<span class="demo-speed-tag" title="Preview speed relative to real time">${esc(demo.speed[side])}</span>`);
      }

      v.addEventListener('loadedmetadata', () => {
        if (!v.videoWidth || !v.videoHeight) return;
        if (Math.abs(v.videoWidth / v.videoHeight - 16 / 9) < 0.05) return;
        const bg = document.createElement('video');
        bg.className = 'demo-pair-bg';
        bg.muted = true; bg.loop = true; bg.playsInline = true; bg.preload = 'auto';
        bg.setAttribute('aria-hidden', 'true');
        bg.src = v.currentSrc || v.src;
        media.insertBefore(bg, v);
        v.classList.add('demo-pair-fit');
        const sync = () => { if (Math.abs(bg.currentTime - v.currentTime) > 0.3) bg.currentTime = v.currentTime; };
        v.addEventListener('play', () => { sync(); bg.play().catch(() => {}); });
        v.addEventListener('pause', () => bg.pause());
        v.addEventListener('seeked', sync);
        if (!v.paused) bg.play().catch(() => {});
      }, { once: true });
      media.classList.add('demo-pair-open');
      media.tabIndex = 0;
      media.setAttribute('role', 'button');
      media.setAttribute('aria-label', `Play ${demo.title} on ${demo[side]}`);
      media.addEventListener('click', () => { if (!media.dataset.missing) openLightbox(src); });
      media.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !media.dataset.missing) { e.preventDefault(); openLightbox(src); }
      });
    });

    // Both previews of a pair have the same length; nudge the right one back in step if it drifts.
    const vids = [...card.querySelectorAll('.demo-media > video:not(.demo-pair-bg)')];
    if (vids.length === 2) {
      vids[0].addEventListener('timeupdate', () => {
        const d = Math.abs(vids[1].currentTime - vids[0].currentTime);
        if (d > 0.3 && d < (vids[0].duration || 0) - 0.5) vids[1].currentTime = vids[0].currentTime;
      });
    }
    pairObserver.observe(card);
  }

  function initDemos() {
    figure($('#routes-figure'), C.routesFigure);
    const filters = $('#demo-filters');
    filters.innerHTML = C.demoFilters.map((f, i) => `<button class="filter" role="tab" aria-selected="${i === 0}" data-f="${esc(f)}">${esc(f)}</button>`).join('');
    const grid = $('#demo-grid');
    // Each type gets a plain heading above its cards.
    let current = C.demoFilters[0];
    C.demos.forEach((d, i) => {
      if (!C.demos.some((x, j) => j < i && x.type === d.type)) {
        const group = document.createElement('div');
        group.className = 'demo-group';
        group.dataset.type = d.type;
        group.innerHTML = `<h3>${esc(d.type)}</h3>`;
        grid.appendChild(group);
      }
      const card = document.createElement('article');
      card.className = 'demo reveal';
      card.dataset.type = d.type;
      card.style.transitionDelay = `${(i % 3) * 80}ms`;
      if (d.clips) {
        card.classList.add('demo-pair');
        renderDemoPair(card, d);
        grid.appendChild(card);
        return;
      }
      const route = `<span>${esc(d.from)}</span><b>→</b><span>${esc(d.to)}</span>`;
      card.innerHTML = demoCardContent(d, '<div class="demo-media"></div>', route);
      const media = card.querySelector('.demo-media');
      mountClip(media, d.src, d.title);
      card.addEventListener('click', () => {
        if (media.dataset.missing) return toast('This clip has not been added yet');
        openLightbox(d.src);
      });
      grid.appendChild(card);
    });
    // A category with many pairs shows the first few and folds the rest behind a button.
    const FOLD_SHOW = 3;
    const expanded = {};
    C.demoFilters.forEach((type) => {
      const cards = [...grid.children].filter((el) => el.classList.contains('demo') && el.dataset.type === type);
      if (cards.length <= FOLD_SHOW + 1) return;
      cards.slice(FOLD_SHOW).forEach((el) => el.classList.add('demo-extra'));
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'demo-more';
      more.dataset.type = type;
      cards[cards.length - 1].after(more);
      more.addEventListener('click', () => {
        expanded[type] = !expanded[type];
        applyDemoVisibility();
        if (!expanded[type]) more.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    });
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('.filter');
      if (!b) return;
      filters.querySelectorAll('.filter').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      current = b.dataset.f;
      applyDemoVisibility();
    });
    function applyDemoVisibility() {
      for (const el of grid.children) {
        const folded = el.classList.contains('demo-extra') && !expanded[el.dataset.type];
        el.classList.toggle('hidden', el.dataset.type !== current || folded);
        if (el.classList.contains('demo-more')) {
          const n = grid.querySelectorAll(`.demo[data-type="${CSS.escape(el.dataset.type)}"]`).length;
          el.textContent = expanded[el.dataset.type] ? 'Show fewer' : `Show all ${n} pairs`;
          el.setAttribute('aria-expanded', String(!!expanded[el.dataset.type]));
        }
      }
    }
    applyDemoVisibility();

    // Walkthrough with chapters
    const w = C.walkthrough;
    const media = $('#walk-media');
    const v = mountClip(media, w.src, 'Walkthrough video', true, w.poster);
    const list = $('#walk-chapters');
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    list.innerHTML = w.chapters.map((c) => `
      <li data-t="${c.t}" class="${c.t === 0 ? 'active' : ''}">
        <span>${esc(c.label)}${c.detail ? `<small class="walk-chapter-detail">${esc(c.detail)}</small>` : ''}</span>
        <span class="t">${fmt(c.t)}</span>
      </li>`).join('');
    list.addEventListener('click', (e) => {
      const li = e.target.closest('li');
      if (!li) return;
      if (media.dataset.missing) return toast('The walkthrough video has not been added yet');
      v.currentTime = Number(li.dataset.t);
      v.play().catch(() => {});
    });
    v.addEventListener('timeupdate', () => {
      let idx = -1;
      w.chapters.forEach((c, i) => {
        if (v.currentTime >= c.t) idx = v.currentTime < (c.end ?? Infinity) ? i : -1;
      });
      list.querySelectorAll('li').forEach((li, i) => li.classList.toggle('active', i === idx));
    });
  }

  function openLightbox(src) {
    const lb = $('#lightbox');
    const v = $('#lightbox-video');
    v.src = src;
    lb.hidden = false;
    v.play().catch(() => {});
  }
  function closeLightbox() {
    const v = $('#lightbox-video');
    v.pause();
    v.removeAttribute('src');
    v.load();
    $('#lightbox').hidden = true;
  }

  // ---------- method ----------
  function initMethod() {
    const s = C.split;
    const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    $('#split').innerHTML = `
      <div class="split-card skill"><h3>${esc(s.skill.title)}</h3><div class="sub">${esc(s.skill.sub)}</div>${list(s.skill.items)}</div>
      <div class="split-bind"><div class="label">local coding agent<br>binds</div><div class="line"></div><div class="label">→ program</div></div>
      <div class="split-card mcp"><h3>${esc(s.mcp.title)}</h3><div class="sub">${esc(s.mcp.sub)}</div>${list(s.mcp.items)}</div>`;
    $('#steps').innerHTML = C.method.map((m, i) => `
      <div class="step" style="transition-delay:${i * 120}ms"><div class="bar" style="transition-delay:${i * 220}ms"></div><div class="n">${esc(m.step)}</div><h4>${esc(m.name)}</h4><p>${esc(m.text)}</p></div>`).join('');
    figure($('#method-figure'), C.methodFigure);
  }

  // ---------- principles ----------
  // Conceptual pictograms only — they carry no measured data.
  const PICTO = [
    `<svg viewBox="0 0 120 90" fill="none"><path class="draw" d="M8 78 C 30 70, 40 40, 60 34 S 95 20, 112 14" stroke="url(#g)" stroke-width="2.5"/><path d="M60 34 V 82" stroke="rgba(255,255,255,.25)" stroke-dasharray="3 4"/><circle cx="60" cy="34" r="5" fill="#58d8fb"><animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite"/></circle><circle cx="112" cy="14" r="4" fill="none" stroke="rgba(255,255,255,.35)"/></svg>`,
    `<svg viewBox="0 0 120 90" fill="none"><rect x="8" y="10" width="22" height="16" rx="4" stroke="#58d8fb"/><rect x="8" y="37" width="22" height="16" rx="4" stroke="#58d8fb"/><rect x="8" y="64" width="22" height="16" rx="4" stroke="#58d8fb"/><path class="draw" d="M30 18 C 60 18, 60 45, 82 45 M30 45 H82 M30 72 C 60 72, 60 45, 82 45" stroke="url(#g)" stroke-width="2"/><rect x="82" y="33" width="30" height="24" rx="6" fill="rgba(190,106,239,.18)" stroke="#be6aef"/></svg>`,
    `<svg viewBox="0 0 120 90" fill="none"><rect x="10" y="62" width="30" height="16" rx="4" stroke="#be6aef" fill="rgba(190,106,239,.16)"/><rect x="45" y="44" width="30" height="34" rx="4" stroke="#be6aef" fill="rgba(190,106,239,.10)"/><rect x="80" y="20" width="30" height="58" rx="4" stroke="#58d8fb" fill="rgba(88,216,251,.16)"/><path class="draw" d="M95 12 C 70 4, 40 30, 25 54" stroke="url(#g)" stroke-width="2"/><path d="M25 54 l-2 -8 M25 54 l7 -4" stroke="#be6aef" stroke-width="2"/></svg>`,
    `<svg viewBox="0 0 120 90" fill="none"><rect x="14" y="58" width="92" height="20" rx="5" fill="rgba(88,216,251,.14)" stroke="#58d8fb"/><rect x="30" y="34" width="60" height="18" rx="5" stroke="#be6aef" fill="rgba(190,106,239,.16)"><animate attributeName="y" values="20;34;34" dur="2.6s" repeatCount="indefinite"/></rect><path d="M60 8 V 26" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 3"/></svg>`,
    `<svg viewBox="0 0 120 90" fill="none"><circle cx="26" cy="30" r="10" stroke="#58d8fb" stroke-width="2"/><path d="M10 70 C 10 52, 42 52, 42 70" stroke="#58d8fb" stroke-width="2"/><path class="draw" d="M50 30 H 104 a6 6 0 0 1 6 6 V 52 a6 6 0 0 1 -6 6 H 70 l-10 10 V 58 H 56 a6 6 0 0 1 -6 -6 Z" stroke="url(#g)" stroke-width="2"/><path d="M62 44 H 98" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 4"/></svg>`,
  ];

  function initPrinciples() {
    const defs = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#58d8fb"/><stop offset="1" stop-color="#be6aef"/></linearGradient></defs></svg>`;
    $('#findings-lede').textContent = C.findingsLede || '';
    document.body.insertAdjacentHTML('beforeend', defs);
    $('#principle-grid').innerHTML = C.principles.map((p, i) => `
      <div class="principle reveal" style="transition-delay:${(i % 2) * 100}ms">${PICTO[i % PICTO.length]}<div><h3>${esc(p.name)}</h3><div class="analogy">${esc(p.analogy)}</div>${p.stat ? `<div class="p-stat grad-text">${esc(p.stat)}</div>` : ''}<p>${esc(p.text)}</p></div></div>`).join('');
    document.querySelectorAll('.principle .draw').forEach((path) => {
      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)';
      path.closest('.principle').addEventListener('revealed', () => { path.style.strokeDashoffset = 0; }, { once: true });
    });
  }

  // ---------- results ----------
  const fmtVal = (v) => (v === null || v === undefined ? 'TBD' : v);

  function initResults() {
    $('#protocol').textContent = C.protocol;
    const cmp = C.comparison;
    const bars = document.createElement('div');
    bars.className = 'bars';
    bars.innerHTML = cmp.columns.map((col, ci) => `
      <div class="bar-group"><div class="bar-title">${esc(col)}</div>
        ${cmp.rows.map((r) => {
          const v = r.values[ci];
          const tbd = v === null || v === undefined;
          return `<div class="bar-row ${r.ours ? 'ours' : ''}"><span class="name">${esc(r.method)}${r.note ? `<small>${esc(r.note)}</small>` : ''}</span><div class="bar-track ${tbd ? 'tbd' : ''}"><div class="bar-fill" data-w="${tbd ? 0 : v}"></div></div><span class="val">${tbd ? 'TBD' : v + '%'}</span></div>`;
        }).join('')}
      </div>`).join('');
    $('#compare').appendChild(bars);
    if (cmp.footnote) $('#compare').insertAdjacentHTML('beforeend', `<p class="footnote">${esc(cmp.footnote)}</p>`);
    bars.addEventListener('revealed', () => bars.querySelectorAll('.bar-fill').forEach((f) => { f.style.width = f.dataset.w + '%'; }), { once: true });

    const t = C.transferTable;
    const num = (v, ci) => (v === null || v === undefined ? 'TBD' : ci === 0 ? String(v) : ci === 3 ? v.toFixed(1) : v.toFixed(2));
    const rows = t.groups.map((g) => g.rows.map((r, i) => `
      <tr class="${r.ours ? 'ours' : ''}">${i === 0 ? `<td class="type l" rowspan="${g.rows.length}">${esc(g.type)}${g.n ? `<small>${esc(g.n)}</small>` : ''}</td>` : ''}<td class="l">${esc(r.method)}</td>${r.values.map((v, ci) => {
        const d = r.deltas && r.deltas[ci];
        return `<td class="${v === null ? 'tbd' : ''}">${num(v, ci)}${d ? `<span class="delta">${esc(d)}</span>` : ''}</td>`;
      }).join('')}</tr>`).join('')).join('');
    $('#transfer').innerHTML = `<table><thead><tr><th class="l">Transfer</th><th class="l">Method</th>${t.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;

    const m = C.models;
    if (m) {
      $('#models').innerHTML = `
        <h3>${esc(m.title)}</h3>
        <p class="muted small">${esc(m.lede)}</p>
        <div class="table-wrap"><table><thead><tr><th class="l">Adapting model</th>${m.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>
          ${m.rows.map((r) => `<tr class="${r.ours ? 'ours' : ''}"><td class="l">${esc(r.name)}<small>${esc(r.note)}</small></td>${r.values.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
        ${m.callout ? `<div class="callout grad-text">${esc(m.callout)}</div>` : ''}`;
    } else {
      $('#models').remove();
    }
  }

  // ---------- open source ----------
  function initOpenSource() {
    const o = C.openSource;
    $('#os-statement').innerHTML = o.statement.map((p) => `<p>${esc(p)}</p>`).join('');
    $('#os-info').innerHTML = o.info.map((i) => `<div><dt>${esc(i.k)}</dt><dd>${i.url
      ? `<a href="${esc(i.url)}"${i.url.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${esc(i.v)}</a>`
      : esc(i.v)}</dd></div>`).join('');
    $('#os-pillars').innerHTML = o.pillars.map((p, i) => `
      <div class="os-pillar reveal" style="transition-delay:${i * 90}ms"><div class="n mono">0${i + 1}</div><h4>${esc(p.name)}</h4><p>${esc(p.text)}</p></div>`).join('');
  }

  // ---------- community ----------
  function initCommunity() {
    const c = C.community;
    $('#community-title').textContent = c.title;
    $('#community-lede').textContent = c.lede;
    const wrap = $('#channels');
    wrap.innerHTML = c.channels.map((ch, i) => `
      <div class="channel reveal" data-channel="${esc(ch.id)}" style="transition-delay:${i * 90}ms">
        <div class="qr-kicker mono">${icon(ICONS[ch.id] ? ch.id : 'chat')}${esc(ch.title)}</div>
        <div class="qr-zh">${esc(ch.titleZh)}</div>
        ${ch.qr ? `<div class="qr-frame"><img alt="${esc(ch.title)} QR code" data-src="${esc(ch.qr)}" /></div>` : ''}
        ${ch.url ? `<a class="btn btn-primary channel-btn" href="${esc(ch.url)}" target="_blank" rel="noopener">${icon(ch.id)}${esc(ch.cta || 'Join')}</a>`
          : (!ch.qr ? `<div class="channel-ph mono">invite link coming soon</div>` : '')}
        <div class="muted small">${esc(ch.note)}${ch.updated ? `<br><span class="channel-date mono">updated ${esc(ch.updated)}</span>` : ''}</div>
      </div>`).join('');
    wrap.querySelectorAll('img[data-src]').forEach((img) => {
      img.addEventListener('error', () => {
        img.parentElement.innerHTML = `<div class="qr-ph mono"><div>QR code</div><div>add</div><code>${esc(img.dataset.src)}</code></div>`;
      }, { once: true });
      img.src = img.dataset.src;
    });
    $('#asks').innerHTML = c.asks.map((a, i) => `
      <div class="ask reveal" style="transition-delay:${i * 90}ms"><div class="n mono">0${i + 1}</div><div><h4>${esc(a.name)}</h4><p>${esc(a.text)}</p></div></div>`).join('');
  }

  // ---------- team ----------
  function initTeam() {
    const selfUrl = C.teamDefaultUrl || location.href.split('#')[0];
    const homepages = C.homepages || {};
    $('#team-grid').innerHTML = C.team.map((g, gi) => `
      <div class="team-row reveal" style="transition-delay:${gi * 70}ms">
        <div class="team-role mono">${esc(g.role)}</div>
        <div class="team-people">${g.people.map((p) => {
          const name = typeof p === 'string' ? p : p.name;
          if (g.links === false) return `<div class="person"><span>${esc(name)}</span></div>`;
          const own = (typeof p === 'object' && p.url) || homepages[name];
          const attrs = own ? ' target="_blank" rel="noopener"' : '';
          return `<div class="person"><a href="${esc(own || selfUrl)}"${attrs}>${esc(name)}</a></div>`;
        }).join('')}</div>
      </div>`).join('');

    const a = C.affiliations;
    const logos = (list) => list.map(([name, file, tone]) => `<div class="aff-logo${tone ? ' ' + esc(tone) : ''}" title="${esc(name)}"><img src="assets/logos/${esc(file)}" alt="${esc(name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:this.alt}))" /></div>`).join('');
    if (a) {
      $('#affiliations').innerHTML = `
        <div class="aff-row"><div class="team-role mono">Universities</div><div class="aff-logos">${logos(a.schools)}</div></div>
        <div class="aff-row"><div class="team-role mono">Industry</div><div class="aff-logos">${logos(a.companies)}</div></div>`;
    } else {
      $('#affiliations').remove();
    }
    if (C.acknowledgement) $('#ack').textContent = C.acknowledgement;
    else $('#ack').remove();
  }

  // ---------- bibtex ----------
  function initBib() {
    $('#bib').textContent = C.bibtex;
    $('#copy-bib').addEventListener('click', () => {
      navigator.clipboard.writeText(C.bibtex).then(() => toast('BibTeX copied'), () => toast('Copy failed'));
    });
  }

  initHero();
  initNav();
  initOverview();
  initHard();
  initDemos();
  initMethod();
  initPrinciples();
  initResults();
  initOpenSource();
  initCommunity();
  initTeam();
  initBib();
  observeReveal();

  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#lightbox').hidden) closeLightbox(); });
})();
