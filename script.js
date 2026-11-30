// Phoronomic Studios — small interactions.
// The page works fully without this file; everything here is enhancement.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Toast ---------- */
  var toast = $('#toast'), toastTimer;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('on'); toast.textContent = ''; }, 2600);
  }

  /* ---------- Scroll progress, current nav item, floating quote button ---------- */
  var bar = $('#progress');
  var links = $$('.site-nav a[href^="#"]');
  var sections = links.map(function (a) { return $(a.getAttribute('href')); });
  var floatCta = $('#floatCta');
  var hero = $('#top'), contact = $('#contact');
  var ticking = false;

  function onScroll() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';

    var current = -1;
    sections.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top <= 140) current = i; });
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });

    if (floatCta && hero && contact) {
      var pastHero = hero.getBoundingClientRect().bottom < 0;
      var atContact = contact.getBoundingClientRect().top < window.innerHeight * 0.8;
      floatCta.classList.toggle('on', pastHero && !atContact);
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Ticker pause ---------- */
  var marquee = $('.marquee'), mToggle = $('#marqueeToggle');
  if (marquee && mToggle) {
    mToggle.addEventListener('click', function () {
      var paused = marquee.classList.toggle('paused');
      mToggle.setAttribute('aria-pressed', String(paused));
      mToggle.firstChild.nodeValue = paused ? 'Play' : 'Pause';
    });
  }

  /* ---------- Contact form topic presets ---------- */
  var topicSelect = $('#f-topic');
  function setTopic(topic) {
    if (!topicSelect || !topic) return;
    $$('option', topicSelect).forEach(function (o) { if (o.textContent === topic) topicSelect.value = o.value; });
  }
  $$('[data-topic]').forEach(function (a) {
    a.addEventListener('click', function () { setTopic(a.getAttribute('data-topic')); });
  });

  /* ---------- "What do you need?" picker — routes to the right company ---------- */
  var answers = {
    web:     { door: 'studios',   target: '#web-prices',             topic: 'A website or app', go: 'See website prices',  text: 'That’s Phoronomic Studios. Websites start at $1,000, and I can run it for you after launch.' },
    ai:      { door: 'studios',   target: '#ai-prices',              topic: 'An AI workshop',   go: 'See all eight prices', text: 'That’s Phoronomic Studios. AI workshops start at $250 per educator, up to full corporate days.' },
    content: { door: 'studios',   target: '#svc-content',            topic: 'Content creation', go: 'Jump to it',          text: 'That’s Phoronomic Studios. Content is quoted per project, with a real number the same day.' },
    tech:    { door: 'solutions', target: '/phora-solutions/',        go: 'Enter Phora Solutions', text: 'That’s Phora Solutions. I come to you, 8am to 8pm, and TV mounting starts at $100.' },
    call:    { door: 'solutions', target: '/phora-solutions/#calls',  go: 'See the call tiers',    text: 'That’s Phora Solutions. A 60-minute strategy call is $200, with a written summary the same day.' },
    coach:   { door: 'p99',       target: '/p99-training/',           go: 'Enter P99 Training',    text: 'That’s P99 Training. Sessions start at $65, monthly programs at $225.' }
  };
  var chips = $$('.chip'), answerEl = $('#pickerAnswer');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-pick'), a = answers[key];
      var wasOn = chip.getAttribute('aria-pressed') === 'true';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      $$('.svc, .door').forEach(function (s) { s.classList.remove('is-picked'); });
      if (wasOn || !a) { answerEl.textContent = 'Pick one and I’ll point you through the right door.'; return; }

      chip.setAttribute('aria-pressed', 'true');
      var door = $('.door[data-door="' + a.door + '"]');
      if (door) door.classList.add('is-picked');
      if (a.topic) setTopic(a.topic);
      answerEl.innerHTML = '';
      answerEl.appendChild(document.createTextNode(a.text + ' '));
      var go = document.createElement('a');
      go.href = a.target;
      go.textContent = a.go;
      answerEl.appendChild(go);
    });
  });

  /* ---------- Sport tabs (P99) ---------- */
  var tablist = $('[role="tablist"]');
  if (tablist) {
    var tabs = $$('[role="tab"]', tablist);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    select(tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0]);
  }

  /* ---------- Contact form → email ---------- */
  var form = $('#brief');
  if (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) return;
      e.preventDefault();
      var v = function (id) { var el = $(id); return el ? el.value.trim() : ''; };
      var co = form.getAttribute('data-company');
      var subject = (co ? '[' + co + '] ' : '') + v('#f-topic') + ' — from ' + v('#f-name');
      var body = v('#f-msg') + '\n\n' + (v('#f-when') ? 'Start: ' + v('#f-when') + '\n' : '') + v('#f-name') + (v('#f-where') ? '\n' + v('#f-where') : '');
      window.location.href = 'mailto:hello@phoronomicstudios.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      say('Opening your email app');
    });
  }

  /* ---------- Booking calendar: the next open months, rolled forward from today ---------- */
  (function () {
    var now = new Date(), start = now.getDate() > 20 ? 1 : 0, names = [];
    for (var i = 0; i < 3; i++) {
      names.push(new Date(now.getFullYear(), now.getMonth() + start + i, 1).toLocaleString('en-US', { month: 'long' }));
    }
    $$('[data-book-months]').forEach(function (el) { el.textContent = names[0] + ' & ' + names[1]; });
    $$('#f-when option[data-m]').forEach(function (o) {
      var m = +o.getAttribute('data-m');
      o.textContent = m === 0 ? 'As soon as possible (' + names[0] + ')' : names[m];
    });
  })();

  /* ---------- Copy email ---------- */
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { say('Email copied'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { say(text); });
      } else { say(text); }
    });
  });

  if (reduce) return; // everything below is motion

  /* ---------- Reveal on scroll ---------- */
  var revealTargets = $$('.section-heading, .picker, .svc, .door, .ladder, .tiers > li, .plans > li, .mini-grid li, .cmp, .bands, .range, .ticket, .project, .capability-grid article, .timeline li, .faq-list, .creed blockquote, .stats li, .rail, .shift-list li, .steps li, .cta-inner');
  revealTargets = revealTargets.filter(function (el) { return !el.closest('[role="tabpanel"]'); });
  revealTargets.forEach(function (el) {
    el.classList.add('rv');
    var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--d', Math.min(sibs, 5) * 70 + 'ms');
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });

    /* stat count-up */
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        countIO.unobserve(en.target);
        var el = en.target, end = parseInt(el.textContent, 10), pad = el.textContent.length, t0 = null;
        if (isNaN(end)) return;
        function tick(t) {
          if (!t0) t0 = t;
          var p = Math.min(1, (t - t0) / 900), n = Math.round(end * (1 - Math.pow(1 - p, 3)));
          el.textContent = String(n).padStart(pad, '0');
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    $$('.stats b').forEach(function (b) { countIO.observe(b); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Hero toy: the plate leans toward the pointer ---------- */
  var toy = $('#toy'), plate = toy && $('.plate', toy);
  if (toy && plate && window.matchMedia('(pointer: fine)').matches) {
    toy.addEventListener('pointermove', function (e) {
      var r = toy.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      plate.style.setProperty('--rx', (x * 12).toFixed(2) + 'deg');
      plate.style.setProperty('--ry', (-y * 12).toFixed(2) + 'deg');
    });
    toy.addEventListener('pointerleave', function () {
      plate.style.setProperty('--rx', '0deg');
      plate.style.setProperty('--ry', '0deg');
    });
  }
})();
