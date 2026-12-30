/* ============================================================
   Vipul & Aanchal — Wedding Invitation
   Intro gate · Hero card · Scratch-to-reveal · Countdown ·
   Save the dates · Business Details · RSVP · Footer · Music
   ============================================================ */

const CONFIG = {

  couple: {
    names:   'Vipul & Aanchal',
    groom:   'Vipul',
    bride:   'Aanchal',
    hashtag: '#VIPulledAANCHAL',
  },

  dates: {
    year: 2027,
    scratchNumber: '02 – 05',
    scratchMonth:  'March 2027',
    footer:        '02<sup>nd</sup> – 05<sup>th</sup> March 2027',
    /* mo is 0-indexed: 2 = March */
    moment: { y: 2027, mo: 2, d: 2, h: 18, min: 0 },
  },

  hero: {
    eyebrow:   'Om Shree Ganeshay Namah',
    mark:      'ॐ',
    markImage: 'assets/hero/ganesh.png',
    blessing:  'With the blessing of Bhagwan Shiv &amp; Shiv Pariwar',
    hosts:     'Ram Autar Singhal &amp; Daya Singhal',
    request:   'Request your gracious presence at the wedding of their Grand Son',
    invite:    '',
    dates:     '',
  },

  lineage: {
    groom: [
      '(Great G/son of Late Mangat Ram Ji Agarwal &amp; Munni Ji Agarwal)',
      '(Son of Vibhor Singhal &amp; Seema Singhal)',
    ],
    bride: [
      '(G. D/o Late Kishan Ji Bagla &amp; Shyamlata Ji Bagla)',
      '(Daughter of Mahendra Ji Bagla &amp; Archana Ji Bagla)',
    ],
  },

  invite: {
    param: 'e',
    detailsParam: 'b',
    attendParam: 'a',
  },

  scratch: {
    heading: 'With immense joy and love',
    cta:     'Scratch to reveal',
  },

  events: [
    {
      id: 'tilak-sangeet',
      title: 'Royal Welcome &amp; Rhythm',
      subtitle: 'Tilak Ceremony &amp; Sangeet',
      day: '02', suffix: 'nd', weekday: 'Tuesday', month: 'March',
      time: '6:00 pm onwards',
      at: { h: 18, min: 0 },
      copy: 'An evening of royal welcomes, music, rhythm and celebration as both families gather in joy.',
      venue: {
        name: 'Shree Ganga Valley (Grand Ball Room)',
        city: 'Bithoor, Kanpur',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Ganga+Valley+Bithoor+Kanpur',
      },
      art: 'assets/cards/sangeet-still.jpg', theme: 'stars',
      film: 'assets/video/sangeet-bg.mp4', filmTone: 'night',
    },
    {
      id: 'haldi-bhaat',
      title: 'Yellow Affair &amp;<br />Family Ties',
      subtitle: 'Haldi &amp; Bhaat',
      day: '03', suffix: 'rd', weekday: 'Wednesday', month: 'March',
      time: '11:00 am onwards',
      at: { h: 11, min: 0 },
      copy: 'Marigolds, turmeric, warmth and cherished family traditions — a sunlit morning of laughter and love.',
      venue: {
        name: 'Shree Ganga Valley (Celebration Room)',
        city: 'Bithoor, Kanpur',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Ganga+Valley+Bithoor+Kanpur',
      },
      art: 'assets/cards/mehendi-still.jpg', theme: 'marigold',
      film: 'assets/video/mehendi-bg.mp4', filmCrop: 'bottom',
    },
    {
      id: 'wedding',
      title: 'Divine Beginning',
      subtitle: 'Wedding',
      day: '03', suffix: 'rd', weekday: 'Wednesday', month: 'March',
      time: '6:00 pm onwards',
      at: { h: 18, min: 0 },
      schedule: [
        { what: 'Baraat',  when: '6:00 pm' },
        { what: 'Varmala', when: '8:00 pm' },
      ],
      copy: 'As two souls and two families unite in sacred vows, join us for the start of a lifetime together.',
      venue: {
        name: 'Shree Ganga Valley (The Courtyard)',
        city: 'Bithoor, Kanpur',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Ganga+Valley+Bithoor+Kanpur',
      },
      art: 'assets/cards/wedding-still.jpg', theme: 'breeze',
      film: 'assets/video/wedding-bg.mp4',
    },
    {
      id: 'reception',
      title: 'Velvet Evening',
      subtitle: 'Reception Ceremony',
      day: '05', suffix: 'th', weekday: 'Friday', month: 'March',
      time: '6:00 pm onwards',
      at: { h: 18, min: 0 },
      copy: 'An elegant evening under the lights to toast the newlyweds and celebrate with family and friends.',
      venue: {
        name: 'Holiday Inn (Jade Hall)',
        city: 'Lucknow',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Lucknow',
      },
      art: 'assets/cards/reception-still.jpg', theme: 'stars',
      film: 'assets/video/reception-bg.mp4', filmTone: 'night',
    },
  ],

  businessDetails: {
    heading: 'Business Details',
    note: 'With warm regards from both families.',
    blocks: [
      {
        title: 'Groom Side',
        names: [
          'M/s Shree Ganesh Roller Flour Mills',
          'M/s Singhal V &amp; Associates',
        ],
      },
      {
        title: 'Bride Side',
        names: [
          'M/s Shri Nav Durga Coal Co',
          'M/s Shri Ganesh Trading Co',
          'M/s Consultants Ventures Pvt Ltd.',
        ],
      },
    ],
  },

  rsvp: {
    label: 'Groom’s Side',
    contacts: [
      { name: 'Ram Autar Singhal', shown: '94500 22722', tel: '919450022722' },
      { name: 'Vibhor Singhal',    shown: '94150 84122', tel: '919415084122' },
      { name: 'Vikas Singhal',     shown: '94150 26622', tel: '919415026622' },
      { name: 'Vivek Singhal',     shown: '99561 61861', tel: '919956161861' },
    ],
  },

  /* Left blank so guest details/IDs are never posted to another couple's
     Google Sheet. Add your own deployed Google Apps Script /exec URL here. */
  attendance: {
    endpoint: '',
    travelModes: ['Flight', 'Train', 'Car'],
    ticketlessModes: ['Car'],
    dateMin: '2027-02-01',
    dateMax: '2027-03-31',
    maxFileMB: 10,
    maxTotalMB: 20,
    aadhaarRequired: true,
  },
};

const CFG = { reducedMotion: false };
const RETRY_EVENTS = ['pointerup', 'touchend', 'click', 'keydown'];

document.addEventListener('DOMContentLoaded', () => {
  CFG.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  renderStrings();
  renderEventCards();
  renderBusinessDetails();
  renderRsvp();

  initMusic();
  initIntro();
  initHero();
  initEventCards();
  initFooter();
  initBusinessDetails();
  initRsvp();
  initAttendance();
  initCountdownSection();
  initScratch();
});


/* ============================================================
   SHARED HELPERS
   ============================================================ */
function revealOnce(el, className, options) {
  if (!el) return;
  if (CFG.reducedMotion || !('IntersectionObserver' in window)) {
    el.classList.add(className);
    return;
  }
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    el.classList.add(className);
    obs.disconnect();
  }, options || { threshold: 0.2 }).observe(el);
}

function stagger(nodes, prop, step, start) {
  Array.prototype.forEach.call(nodes, (el, i) => {
    el.style.setProperty(prop, `${(start || 0) + i * step}ms`);
  });
}

const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};


/* ============================================================
   CONTENT — rendered from CONFIG
   ============================================================ */
function renderStrings() {
  document.querySelectorAll('[data-couple-names]').forEach(n => { n.textContent = CONFIG.couple.names; });

  document.querySelectorAll('[data-hashtag]').forEach(n => {
    if (CONFIG.couple.hashtag) n.textContent = CONFIG.couple.hashtag;
    else n.remove();
  });

  const line = (sel, value, asHtml) => {
    document.querySelectorAll(sel).forEach((n) => {
      if (!value) { n.remove(); return; }
      if (asHtml) n.innerHTML = value; else n.textContent = value;
    });
  };
  const H = CONFIG.hero || {};
  line('[data-hero-eyebrow]', H.eyebrow);
  line('[data-hero-mark]',    H.mark);
  if (H.markImage) {
    document.querySelectorAll('[data-hero-mark]').forEach((n) => {
      n.classList.add('hero-mark--art');
      n.textContent = '';
      const img = el('img');
      img.src = H.markImage;
      img.alt = '';
      n.appendChild(img);
    });
  }
  line('[data-hero-blessing]', H.blessing, true);
  line('[data-hero-hosts]',    H.hosts, true);
  line('[data-hero-request]',  H.request, true);
  line('[data-hero-invite]',   H.invite, true);
  line('[data-hero-dates]',    H.dates);

  document.querySelectorAll('[data-groom-name]').forEach(n => { n.textContent = CONFIG.couple.groom; });
  document.querySelectorAll('[data-bride-name]').forEach(n => { n.textContent = CONFIG.couple.bride; });
  document.querySelectorAll('[data-groom-lineage]').forEach(n => { n.innerHTML = CONFIG.lineage.groom.join('<br>'); });
  document.querySelectorAll('[data-bride-lineage]').forEach(n => { n.innerHTML = CONFIG.lineage.bride.join('<br>'); });

  const S = CONFIG.scratch || {};
  line('[data-scratch-heading]', S.heading);

  const span = spanOf(visibleEvents());
  const num = document.querySelector('[data-date-num]');
  const mon = document.querySelector('[data-date-month]');
  if (num) num.textContent = span ? span.number : CONFIG.dates.scratchNumber;
  if (mon) mon.textContent = span ? span.month  : CONFIG.dates.scratchMonth;
  document.title = `${CONFIG.couple.names} — Wedding Invitation`;
}


/* ============================================================
   SAVE THE DATES — one card per function
   ============================================================ */
let VISIBLE_EVENTS = null;

function visibleEvents() {
  if (VISIBLE_EVENTS) return VISIBLE_EVENTS;
  const all = CONFIG.events;
  let picked = all;
  try {
    const raw = new URLSearchParams(location.search).get((CONFIG.invite || {}).param || 'e');
    if (raw) {
      const want = raw.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
      const hit = all.filter(ev => want.indexOf(ev.id) !== -1);
      if (hit.length) picked = hit;
    }
  } catch (_) {}
  VISIBLE_EVENTS = picked;
  return picked;
}

function spanOf(events) {
  const dated = events.filter(e => Number.isFinite(Number(e.day)));
  if (!dated.length) return null;
  const byDay = [...dated].sort((a, b) => Number(a.day) - Number(b.day));
  const lo = byDay[0], hi = byDay[byDay.length - 1];
  const year = (CONFIG.dates && CONFIG.dates.year) || '';
  const one  = lo.day === hi.day;
  return {
    number: one ? `${lo.day}` : `${lo.day} – ${hi.day}`,
    month:  `${lo.month} ${year}`,
    first:  lo,
  };
}

function renderEventCards() {
  const host = document.getElementById('eventsGrid');
  if (!host) return;

  visibleEvents().forEach((ev, i) => {
    const card = document.createElement('article');
    card.className = `event event--${ev.theme || 'marigold'}`
      + (ev.film ? ' has-film' : '')
      + (ev.film && ev.filmTone === 'night' ? ' has-film--night' : '');
    card.id = `evt-${ev.id}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-expanded', 'false');
    card.style.setProperty('--card-delay', `${i * 90}ms`);

    const note  = ev.note  ? `<p class="event-note">${ev.note}</p>` : '';
    const film  = ev.film
      ? `<video class="event-film" src="${ev.film}"${ev.art ? ` poster="${ev.art}"` : ''}${ev.filmCrop ? ` data-crop="${ev.filmCrop}"` : ''}
                muted loop playsinline webkit-playsinline preload="none"
                disablepictureinpicture aria-hidden="true"></video>`
      : '';
    const when  = `${ev.day}<sup>${ev.suffix}</sup> ${ev.month}`;
    const alias = ev.subtitle ? `<p class="event-alias">${ev.subtitle}</p>` : '';
    const popAlias = ev.subtitle ? `<p class="pop-alias">${ev.subtitle}</p>` : '';
    const runs = Array.isArray(ev.schedule) && ev.schedule.length ? ev.schedule : null;
    const popWhen = runs ? `${ev.weekday}, ${when}`
                         : `${ev.weekday}, ${when} &middot; ${ev.time}`;
    const sched = runs
      ? `<ul class="pop-run">${runs.map(r =>
          `<li><span class="pop-run-what">${r.what}</span><span class="pop-run-when">${r.when}</span></li>`
        ).join('')}</ul>`
      : '';

    card.innerHTML =
      `<div class="event-art" aria-hidden="true"></div>
       ${film}
       <div class="event-sparks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
       <div class="event-summary">
         <h3 class="event-name">${ev.title}</h3>
         ${alias}
         <p class="event-day">${when}</p>
         <p class="event-time">${ev.time}</p>
         ${note}
         <p class="event-open">Tap to open</p>
       </div>
       <button class="event-close" type="button" aria-label="Close ${stripTags(ev.title)} invitation">&times;</button>
       <div class="event-detail">
         <p class="pop-kicker">We invite you to our</p>
         <h3 class="pop-name">${ev.title}</h3>
         ${popAlias}
         <p class="pop-when">${popWhen}</p>
         <p class="pop-copy">${ev.copy}</p>
         ${sched}
         <p class="pop-venue">${ev.venue.name}${ev.venue.city ? `<br />${ev.venue.city}` : ''}</p>
         ${ev.venue.mapUrl ? `<a class="event-map-link" href="${ev.venue.mapUrl}" target="_blank" rel="noopener noreferrer">Show location on map</a>` : ''}
       </div>`;

    const art = card.querySelector('.event-art');
    if (ev.art) art.style.backgroundImage = `url("${ev.art}")`;

    host.appendChild(card);
  });
}

function stripTags(s) { return String(s).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&'); }

function initEventCards() {
  const host = document.getElementById('eventsGrid');
  const section = document.getElementById('events');
  if (!host || !section) return;

  const cards = [...host.querySelectorAll('.event')];
  let openCard = null;

  const animate = (card, opening) => {
    const first = card.getBoundingClientRect();

    card.classList.toggle('is-open', opening);
    document.body.classList.toggle('has-open-card', opening);
    card.setAttribute('aria-expanded', String(opening));
    openCard = opening ? card : null;

    const film = card.querySelector('.event-film');
    if (film) {
      if (opening) {
        try { film.currentTime = 0; } catch (_) {}
        const play = film.play();
        if (play && play.catch) play.catch(() => {});
      } else {
        film.pause();
      }
    }

    const last = card.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = first.width / last.width;
    const sy = first.height / last.height;

    if (CFG.reducedMotion) return;

    const base = opening ? 'translate(-50%, -50%)' : 'none';
    const inverse = opening
      ? `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`
      : `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;

    card.animate([{ transform: inverse }, { transform: base }],
                 { duration: 620, easing: 'cubic-bezier(.16,.82,.24,1)', fill: 'both' });
  };

  cards.forEach((card) => {
    const close = card.querySelector('.event-close');

    card.addEventListener('click', (e) => {
      if (e.target.closest('.event-close') || e.target.closest('.event-map-link')) return;
      if (!card.classList.contains('is-open')) animate(card, true);
    });
    card.addEventListener('keydown', (e) => {
      const open = card.classList.contains('is-open');
      if ((e.key === 'Enter' || e.key === ' ') && !open) { e.preventDefault(); animate(card, true); }
      if (e.key === 'Escape' && open) animate(card, false);
    });
    if (close) {
      close.addEventListener('click', (e) => { e.stopPropagation(); animate(card, false); });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openCard) animate(openCard, false);
  });
  document.addEventListener('click', (e) => {
    if (openCard && !e.target.closest('.event')) animate(openCard, false);
  }, true);

  cards.forEach((card) => {
    revealOnce(card, 'is-shown', { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  });
  revealOnce(section, 'is-visible', { threshold: 0.1 });
}

function initFooter() {
  revealOnce(document.querySelector('.wedding-footer'), 'is-visible',
             { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
}


/* ============================================================
   BUSINESS DETAILS (styled in the blessings panel)
   ============================================================ */
function wantsBusinessDetails() {
  try {
    const key = (CONFIG.invite || {}).detailsParam || 'b';
    const raw = new URLSearchParams(location.search).get(key);
    if (raw === null) return true;
    return !/^(0|no|off|false)$/i.test(raw.trim());
  } catch (_) { return true; }
}

function renderBusinessDetails() {
  const host = document.getElementById('blessings');
  const data = CONFIG.businessDetails;
  if (!host || !data || !data.blocks || !data.blocks.length || !wantsBusinessDetails()) {
    if (host) host.remove();
    return;
  }

  const art = el('article', 'bl-page bl-page--groom');
  art.setAttribute('aria-label', data.heading);
  art.appendChild(Object.assign(el('div', 'bl-art'), { ariaHidden: 'true' }));

  const inner = el('div', 'bl-inner');
  inner.appendChild(el('div', 'bl-rule',
    '<span class="bl-rule-line"></span><span class="bl-rule-diamond">&#9670;</span><span class="bl-rule-line"></span>'));
  inner.appendChild(el('h2', 'bl-heading', data.heading));
  if (data.note) inner.appendChild(el('p', 'bl-note', data.note));

  data.blocks.forEach(b => {
    const blk = el('div', 'bl-block');
    blk.appendChild(el('h3', 'bl-block-title', b.title));
    blk.appendChild(el('p', 'bl-names', b.names.map(n => `<span>${n}</span>`).join('')));
    inner.appendChild(blk);
  });

  art.appendChild(inner);
  host.appendChild(art);
}

function initBusinessDetails() {
  const section = document.getElementById('blessings');
  if (!section) return;

  section.querySelectorAll('.bl-page').forEach((page) => {
    stagger(page.querySelectorAll('.bl-rule, .bl-heading, .bl-note'), '--bl-delay', 160, 60);
    revealOnce(page, 'is-visible', { threshold: 0.05 });
  });

  section.querySelectorAll('.bl-block').forEach((block) => {
    block.querySelectorAll('.bl-names span').forEach((n, i) => {
      n.style.setProperty('--bl-name-delay', `${180 + Math.min(i, 9) * 68}ms`);
    });
    revealOnce(block, 'is-shown', { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
  });
}


/* ============================================================
   RSVP
   ============================================================ */
function renderRsvp() {
  const host = document.getElementById('rsvpLists');
  if (!host) return;

  host.appendChild(el('p', 'rsvp-side', CONFIG.rsvp.label));
  const ul = el('ul', 'rsvp-contacts');
  ul.setAttribute('aria-label', `${CONFIG.rsvp.label} contacts`);
  CONFIG.rsvp.contacts.forEach(p => {
    const li = el('li', 'rsvp-row');
    const actions = p.tel
      ? `<div class="rsvp-actions">
           <a href="tel:+${p.tel}" class="rsvp-action rsvp-action--phone" aria-label="Call ${p.name}">
             <svg aria-hidden="true"><use href="#ic-phone"/></svg>
           </a>
           <a href="https://wa.me/${p.tel}" class="rsvp-action rsvp-action--wa" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ${p.name}">
             <svg aria-hidden="true"><use href="#ic-wa"/></svg>
           </a>
         </div>`
      : '';
    li.innerHTML =
      `<div class="rsvp-identity">
         <span class="rsvp-name">${p.name}</span>
         <span class="rsvp-num">${p.shown}</span>
       </div>${actions}`;
    ul.appendChild(li);
  });
  host.appendChild(ul);
}

function initRsvp() {
  const section = document.getElementById('rsvp');
  if (!section) return;

  section.querySelectorAll('.rsvp-rule, .rsvp-heading, .rsvp-sub-rule, .rsvp-note, .rsvp-side, .rsvp-row, .attend')
    .forEach((n, i) => n.style.setProperty('--rsvp-delay', `${i * 90}ms`));

  if (CFG.reducedMotion) { section.classList.add('is-visible'); return; }

  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-visible');
    obs.disconnect();
  }, { threshold: 0.16, rootMargin: '0px 0px -10% 0px' }).observe(section);
}


/* ============================================================
   ATTENDANCE FORM
   ============================================================ */
function wantsAttendance() {
  try {
    const key = (CONFIG.invite || {}).attendParam || 'a';
    const raw = new URLSearchParams(location.search).get(key);
    if (raw === null) return true;
    return !/^(0|no|off|false)$/i.test(raw.trim());
  } catch (_) { return true; }
}

function initAttendance() {
  const wrap = document.getElementById('attend');
  const form = document.getElementById('attendForm');
  if (!wrap || !form) return;
  if (!wantsAttendance()) { wrap.remove(); return; }

  const A  = CONFIG.attendance || {};
  const id = (x) => document.getElementById(x);

  const fName     = id('afName');
  const fMembers  = id('afMembers');
  const fPhone    = id('afPhone');
  const fArrive   = id('afArrive');
  const fArriveBy = id('afArriveBy');
  const fDepart   = id('afDepart');
  const fDepartBy = id('afDepartBy');
  const fTrap     = id('afWebsite');
  const submit    = id('afSubmit');
  const status    = id('afStatus');
  const done      = id('attendDone');
  const again     = id('attendAgain');

  const MAX_MB       = Number(A.maxFileMB) || 10;
  const MAX_TOTAL_MB = Number(A.maxTotalMB) || 20;
  const EXT_OK = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif', 'gif', 'bmp', 'pdf', 'doc', 'docx'];

  const wantsFile = A.aadhaarRequired !== false;
  if (!wantsFile) {
    const field = id('afAadhaarField');
    if (field) field.remove();
  }

  if (!A.endpoint) {
    console.warn('[RSVP] CONFIG.attendance.endpoint is empty — add your Google Apps Script /exec URL to enable submissions.');
  }

  const fillSelect = (sel, values) => {
    (values || []).forEach((label) => {
      const opt = document.createElement('option');
      opt.value = label;
      opt.textContent = label;
      sel.appendChild(opt);
    });
  };
  fillSelect(fArriveBy, A.travelModes);
  fillSelect(fDepartBy, A.travelModes);

  [fArrive, fDepart].forEach((d) => {
    if (A.dateMin) d.min = A.dateMin;
    if (A.dateMax) d.max = A.dateMax;
  });
  fArrive.addEventListener('change', () => {
    fDepart.min = fArrive.value || A.dateMin || '';
    if (fDepart.value && fArrive.value && fDepart.value < fArrive.value) fDepart.value = '';
  });

  const errNode = (input) => form.querySelector(`[data-error-for="${input.id}"]`);

  function err(input, msg, box) {
    const p = errNode(input);
    if (p) { p.textContent = msg; p.classList.add('is-shown'); }
    (box || input).classList.add('is-bad');
    input.setAttribute('aria-invalid', 'true');
  }
  function clearErr(input, box) {
    const p = errNode(input);
    if (p) { p.textContent = ''; p.classList.remove('is-shown'); }
    (box || input).classList.remove('is-bad');
    input.removeAttribute('aria-invalid');
  }

  [fName, fMembers, fPhone, fArrive, fDepart, fArriveBy, fDepartBy].forEach((i) => {
    i.addEventListener('input',  () => clearErr(i));
    i.addEventListener('change', () => clearErr(i));
  });

  function makeUpload(inputId, emptyLabel) {
    const input = id(inputId);
    if (!input) return null;
    const field = input.closest('.af-field');
    const box   = field && field.querySelector('.af-file');
    const text  = box && box.querySelector('.af-file-text');

    const ctl = {
      input, field, box, picked: [],
      clear() {
        ctl.picked = [];
        input.value = '';
        if (box) box.classList.remove('is-filled');
        if (text) text.textContent = emptyLabel;
        clearErr(input, box);
      },
    };

    input.addEventListener('change', async () => {
      clearErr(input, box);
      ctl.picked = [];
      if (box) box.classList.remove('is-filled');

      const files = input.files ? Array.prototype.slice.call(input.files) : [];
      if (!files.length) { if (text) text.textContent = emptyLabel; return; }

      for (let i = 0; i < files.length; i++) {
        const ext = (files[i].name.split('.').pop() || '').toLowerCase();
        if (EXT_OK.indexOf(ext) === -1) {
          input.value = '';
          if (text) text.textContent = emptyLabel;
          err(input, 'Please attach images, PDFs or Word documents only.', box);
          return;
        }
      }

      if (text) text.textContent = files.length > 1 ? 'Reading ' + files.length + ' files…' : 'Reading…';
      try {
        const doneFiles = [];
        for (let j = 0; j < files.length; j++) doneFiles.push(await prepareUpload(files[j]));
        ctl.picked = doneFiles;
        if (text) text.textContent = doneFiles.length === 1
          ? doneFiles[0].name
          : doneFiles.length + ' files attached';
        if (box) box.classList.add('is-filled');
      } catch (e) {
        input.value = '';
        ctl.picked = [];
        if (text) text.textContent = emptyLabel;
        err(input, (e && e.message) || 'That file could not be read.', box);
      }
    });

    return ctl;
  }

  const upAadhaar = wantsFile ? makeUpload('afAadhaar', 'Choose a file') : null;
  const upArrive  = makeUpload('afArriveTicket', 'Attach ticket');
  const upDepart  = makeUpload('afDepartTicket', 'Attach ticket');
  const uploads   = [upAadhaar, upArrive, upDepart].filter(Boolean);

  const ticketless = (A.ticketlessModes || []).map((s) => String(s).toLowerCase());
  const syncTicket = (sel, up) => {
    if (!up || !up.field) return;
    const show = !!sel.value && ticketless.indexOf(sel.value.toLowerCase()) === -1;
    if (!show) up.clear();
    up.field.hidden = !show;
  };
  fArriveBy.addEventListener('change', () => syncTicket(fArriveBy, upArrive));
  fDepartBy.addEventListener('change', () => syncTicket(fDepartBy, upDepart));

  async function prepareUpload(file) {
    const small = await shrinkImage(file);
    if (small.size > MAX_MB * 1024 * 1024) {
      const mb = (small.size / 1024 / 1024).toFixed(1);
      throw new Error(`That file is ${mb} MB. Please attach one under ${MAX_MB} MB.`);
    }
    return {
      name: small.name,
      type: small.type || 'application/octet-stream',
      data: await readBase64(small),
    };
  }

  async function shrinkImage(file) {
    if (!/^image\//i.test(file.type)) return file;
    if (/heic|heif/i.test(file.type)) return file;
    if (file.size <= 900 * 1024) return file;
    if (typeof createImageBitmap !== 'function' || typeof File !== 'function') return file;

    let bmp;
    try { bmp = await createImageBitmap(file); } catch (e) { return file; }

    const scale = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width  * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) { if (bmp.close) bmp.close(); return file; }
    ctx.drawImage(bmp, 0, 0, w, h);
    if (bmp.close) bmp.close();

    const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.82));
    if (!blob || blob.size >= file.size) return file;

    const base = file.name.replace(/\.[^.]+$/, '') || 'aadhaar';
    return new File([blob], `${base}.jpg`, { type: 'image/jpeg' });
  }

  function readBase64(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onerror = () => reject(new Error('That file could not be read.'));
      r.onload  = () => {
        const s = String(r.result);
        const comma = s.indexOf(',');
        resolve(comma === -1 ? s : s.slice(comma + 1));
      };
      r.readAsDataURL(blob);
    });
  }

  function tidyPhone(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.length === 12 && d.slice(0, 2) === '91') d = d.slice(2);
    else if (d.length === 11 && d[0] === '0')      d = d.slice(1);
    return d;
  }

  function validate() {
    let first = null;
    const fail = (input, msg, box) => { err(input, msg, box); if (!first) first = input; };

    if (fName.value.trim().length < 2) fail(fName, 'Please give your name.');

    const members = Number(fMembers.value);
    if (!Number.isFinite(members) || members < 1 || members > 30 || members % 1 !== 0) {
      fail(fMembers, 'A whole number from 1 to 30.');
    }

    const phone = tidyPhone(fPhone.value);
    const phoneOk = phone.length === 10 ? /^[6-9]/.test(phone) : (phone.length > 10 && phone.length <= 15);
    if (!phoneOk) fail(fPhone, 'Please give a valid mobile number.');

    if (!fArrive.value) fail(fArrive, 'Please pick a date.');
    if (!fDepart.value) fail(fDepart, 'Please pick a date.');
    if (fArrive.value && fDepart.value && fDepart.value < fArrive.value) {
      fail(fDepart, 'This is before you arrive.');
    }

    if (!fArriveBy.value) fail(fArriveBy, 'Please choose one.');
    if (!fDepartBy.value) fail(fDepartBy, 'Please choose one.');

    if (upAadhaar && !upAadhaar.picked.length) {
      fail(upAadhaar.input, 'Please attach the Aadhaar card.', upAadhaar.box);
    }

    return first;
  }

  const attachedBytes = () => uploads.reduce(
    (n, u) => n + (u.picked || []).reduce(
      (m, f) => m + Math.ceil(f.data.length * 3 / 4), 0), 0);

  const say = (msg, bad) => {
    status.textContent = msg;
    status.classList.toggle('is-bad', !!bad);
    status.classList.add('is-shown');
  };
  const hush = () => {
    status.textContent = '';
    status.classList.remove('is-shown', 'is-bad');
  };
  function setSending(on) {
    submit.disabled = on;
    submit.classList.toggle('is-sending', on);
    const label = submit.querySelector('.af-submit-label');
    if (label) label.textContent = on ? 'Sending' : 'Send confirmation';
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (submit.disabled) return;
    hush();

    const bad = validate();
    if (bad) {
      bad.focus({ preventScroll: true });
      const up = uploads.find((u) => u.input === bad);
      const target = (up && up.box) || bad;
      target.scrollIntoView({ block: 'center', behavior: CFG.reducedMotion ? 'auto' : 'smooth' });
      return;
    }

    if (!A.endpoint) {
      say('The form is not connected yet. Please call us on the numbers above and we will note you down.', true);
      return;
    }

    const total = attachedBytes();
    if (total > MAX_TOTAL_MB * 1024 * 1024) {
      say(`Those attachments come to ${(total / 1048576).toFixed(1)} MB together, ` +
          `over the ${MAX_TOTAL_MB} MB limit. Please attach smaller files, or send ` +
          `the tickets on WhatsApp instead.`, true);
      return;
    }

    setSending(true);
    say('Sending your details…', false);

    try {
      const res = await fetch(A.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name:      fName.value.trim(),
          members:   Number(fMembers.value),
          arrive:    fArrive.value,
          arriveBy:  fArriveBy.value,
          depart:    fDepart.value,
          departBy:  fDepartBy.value,
          phone:     tidyPhone(fPhone.value),
          side:      'groom',
          files: {
            aadhaar:      upAadhaar ? upAadhaar.picked : [],
            arriveTicket: upArrive  ? upArrive.picked  : [],
            departTicket: upDepart  ? upDepart.picked  : [],
          },
          website:   fTrap ? fTrap.value : '',
        }),
        redirect: 'follow',
      });

      const out = await res.json().catch(() => null);
      if (!out || out.ok !== true) {
        const refusal = new Error((out && out.error) || 'We could not save your details. Please try again.');
        refusal.forGuest = true;
        throw refusal;
      }

      setSending(false);
      hush();
      form.hidden = true;
      done.hidden = false;
      done.scrollIntoView({ block: 'center', behavior: CFG.reducedMotion ? 'auto' : 'smooth' });
    } catch (e) {
      setSending(false);
      say(e && e.forGuest
        ? e.message
        : 'We could not reach the server. Please check your connection and try again — or call us on the numbers above.', true);
    }
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {
      uploads.forEach((u) => u.clear());
      if (upArrive && upArrive.field) upArrive.field.hidden = true;
      if (upDepart && upDepart.field) upDepart.field.hidden = true;
    }, 0);
    fDepart.min = A.dateMin || '';
    form.querySelectorAll('.af-error.is-shown').forEach((p) => {
      p.textContent = '';
      p.classList.remove('is-shown');
    });
    form.querySelectorAll('.is-bad').forEach((n) => n.classList.remove('is-bad'));
    form.querySelectorAll('[aria-invalid]').forEach((n) => n.removeAttribute('aria-invalid'));
    hush();
    setSending(false);
  });

  if (again) {
    again.addEventListener('click', () => {
      form.reset();
      done.hidden = true;
      form.hidden = false;
      fName.focus({ preventScroll: true });
      form.scrollIntoView({ block: 'center', behavior: CFG.reducedMotion ? 'auto' : 'smooth' });
    });
  }
}


/* ============================================================
   COUNTDOWN
   ============================================================ */
function initCountdownSection() {
  const section = document.getElementById('countdown');
  if (!section) return;

  const M = CONFIG.dates.moment;
  const first = (spanOf(visibleEvents()) || {}).first;
  const target = first
    ? new Date(M.y, M.mo, Number(first.day),
               (first.at && first.at.h) || 12, (first.at && first.at.min) || 0, 0).getTime()
    : new Date(M.y, M.mo, M.d, M.h, M.min, 0).getTime();

  const units = {
    days:    section.querySelector('[data-unit="days"]'),
    hours:   section.querySelector('[data-unit="hours"]'),
    minutes: section.querySelector('[data-unit="minutes"]'),
    seconds: section.querySelector('[data-unit="seconds"]'),
  };
  const pad = v => String(Math.max(0, v)).padStart(2, '0');

  const setUnit = (key, value) => {
    const node = units[key];
    if (!node) return;
    const next = key === 'days' ? String(Math.max(0, value)) : pad(value);
    if (node.textContent !== next) node.textContent = next;
  };

  const update = () => {
    const distance = Math.max(0, target - Date.now());
    const total = Math.floor(distance / 1000);
    setUnit('days', Math.floor(total / 86400));
    setUnit('hours', Math.floor((total % 86400) / 3600));
    setUnit('minutes', Math.floor((total % 3600) / 60));
    setUnit('seconds', total % 60);
  };

  update();
  setInterval(update, 1000);

  if (CFG.reducedMotion) { section.classList.add('is-visible'); return; }
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    section.classList.add('is-visible');
    obs.disconnect();
  }, { threshold: 0.28 }).observe(section);
}


/* ============================================================
   BACKGROUND MUSIC
   ============================================================ */
let bgAudio = null, musicBtn = null;
let musicFailed = false, musicStarted = false, awayPaused = false;
const MUSIC_START = 38;

function setMusicState(playing) {
  if (!musicBtn) return;
  musicBtn.classList.toggle('is-muted', !playing);
  musicBtn.setAttribute('aria-label', playing ? 'Mute music' : 'Play music');
}

function showMusicControl() {
  if (!musicBtn || musicFailed) return;
  musicBtn.hidden = false;
  setMusicState(!!(bgAudio && !bgAudio.paused));
  requestAnimationFrame(() => musicBtn.classList.add('is-ready'));
}

function initMusic() {
  bgAudio = document.getElementById('bgMusic');
  if (bgAudio) {
    bgAudio.addEventListener('ended', () => {
      try { bgAudio.currentTime = MUSIC_START; bgAudio.play(); } catch (_) {}
    });
  }
  musicBtn = document.getElementById('musicBtn');
  if (!bgAudio || !musicBtn) return;

  musicBtn.addEventListener('click', () => {
    if (bgAudio.paused) {
      try { bgAudio.muted = false; bgAudio.volume = 1; } catch (_) {}
      const p = bgAudio.play();
      if (p && p.catch) p.catch(() => {});
      setMusicState(true);
    } else {
      bgAudio.pause();
      setMusicState(false);
    }
  });

  bgAudio.addEventListener('error', () => {
    musicFailed = true;
    if (musicBtn) musicBtn.hidden = true;
  }, { once: true });

  const pauseAway = () => {
    if (!bgAudio || bgAudio.paused) return;
    awayPaused = true;
    bgAudio.pause();
  };
  const resumeBack = () => {
    if (!awayPaused || !bgAudio) return;
    awayPaused = false;
    const p = bgAudio.play();
    if (p && p.catch) p.catch(() => {});
  };
  document.addEventListener('visibilitychange', () => { document.hidden ? pauseAway() : resumeBack(); });
  window.addEventListener('pagehide', pauseAway);
  window.addEventListener('pageshow', resumeBack);
}

function cleanupMusicRetry() {
  RETRY_EVENTS.forEach(ev => document.removeEventListener(ev, retryBgMusic));
}
function retryBgMusic() {
  cleanupMusicRetry();
  musicStarted = false;
  startBgMusic();
}

function startBgMusic() {
  if (!bgAudio || musicFailed || musicStarted) return;
  if (!bgAudio.paused) { musicStarted = true; return; }
  musicStarted = true;
  try { bgAudio.muted = false; bgAudio.volume = 1; bgAudio.currentTime = MUSIC_START; } catch (_) {}
  const p = bgAudio.play();
  if (p && p.catch) {
    p.catch(() => {
      musicStarted = false;
      cleanupMusicRetry();
      RETRY_EVENTS.forEach(ev => document.addEventListener(ev, retryBgMusic, { passive: true }));
    });
  }
  setMusicState(true);
}


/* ============================================================
   INTRO  (tap-to-begin gate)
   ============================================================ */
function lockScroll(on) {
  document.documentElement.style.overflow = on ? 'hidden' : '';
  document.body.style.overflow = on ? 'hidden' : '';
}

function initIntro() {
  const screen = document.getElementById('introScreen');
  if (!screen) return;

  const film = document.getElementById('introVideo');
  const dissolve = document.getElementById('ivoryDissolve');

  let begun = false, finished = false, touchHandled = false, begunAt = 0;
  lockScroll(true);

  const finish = () => {
    if (finished) return;
    finished = true;
    startBgMusic();
    screen.classList.add('is-fading');

    if (dissolve) dissolve.classList.add('is-active');

    let torn = false;
    const teardown = () => {
      if (torn) return;
      torn = true;
      if (dissolve) dissolve.remove();
      lockScroll(false);
    };

    revealHero();
    setTimeout(() => screen.remove(), 1600);
    setTimeout(teardown, 2400);
  };

  const begin = () => {
    if (begun) return;
    begun = true;
    begunAt = Date.now();
    startBgMusic();

    if (!film) { finish(); return; }
    try { film.currentTime = 0; } catch (_) {}
    film.muted = true;
    film.playsInline = true;
    const p = film.play();
    if (p && p.catch) p.catch(() => finish());

    const cutAt = parseFloat(film.dataset.filmEnd);
    const cut = Number.isFinite(cutAt) && cutAt > 0 ? cutAt : null;
    if (cut) {
      film.addEventListener('timeupdate', () => {
        if (film.currentTime >= cut) { film.pause(); finish(); }
      });
    }
    film.addEventListener('ended', finish, { once: true });
    const full = Number.isFinite(film.duration) && film.duration > 0 ? film.duration : 10;
    const len = cut ? Math.min(cut, full) : full;
    setTimeout(finish, Math.round(len * 1000) + 6000);
  };

  if (film) {
    film.addEventListener('error', () => {
      if (begun || finished) return;
      finished = true;
      screen.remove();
      if (dissolve) dissolve.remove();
      lockScroll(false);
      revealHero();
      ['pointerup', 'touchend', 'click'].forEach((ev) => {
        document.addEventListener(ev, startBgMusic, { once: true, passive: true });
      });
    }, { once: true });
  }

  const SKIP_AFTER_MS = 700;
  const onGesture = () => {
    if (begun) {
      if (Date.now() - begunAt > SKIP_AFTER_MS) finish();
      return;
    }
    begin();
  };
  const gestureStart = () => { touchHandled = true; onGesture(); };
  screen.addEventListener('pointerdown', gestureStart, { passive: true });
  screen.addEventListener('touchend', gestureStart, { passive: true });
  screen.addEventListener('click', () => {
    if (touchHandled) { touchHandled = false; return; }
    onGesture();
  });
  screen.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onGesture(); }
  });
}


/* ============================================================
   HERO
   ============================================================ */
function revealHero() {
  const hero = document.getElementById('hero');
  if (hero) hero.classList.add('is-animated');
  showMusicControl();
}

function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  if (document.getElementById('introScreen')) return;
  if (CFG.reducedMotion) { hero.classList.add('is-animated'); return; }
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-animated'), 360));
}


/* ============================================================
   SCRATCH TO REVEAL + BLOSSOM SHOWER
   ============================================================ */
function initScratch() {
  const canvas   = document.getElementById('scratchCanvas');
  const petalCv  = document.getElementById('petalCanvas');
  const revealEl = document.getElementById('scratchReveal');
  const hashtag  = document.getElementById('scratchHashtag');
  const section  = document.getElementById('scratchSection');
  const wrap     = document.getElementById('scratchFrameWrap');
  const glint    = document.getElementById('scratchGlint');
  const sandCv   = document.getElementById('sandCanvas');
  if (!canvas || !petalCv || !section) return;

  const ctx  = canvas.getContext('2d', { willReadFrequently: true });
  const pCtx = petalCv.getContext('2d');
  const sCtx = sandCv ? sandCv.getContext('2d') : null;
  const reduce = CFG.reducedMotion;

  let promptsDismissed = false;
  const dismissPrompts = () => {
    if (promptsDismissed) return;
    promptsDismissed = true;
    if (glint) glint.classList.add('hidden');
    if (wrap) wrap.classList.remove('attention');
  };

  let isDrawing = false, lastPos = null, revealed = false, lastCheck = 0;
  const GRID = 32;
  const coverage = new Uint8Array(GRID * GRID);

  let sand = [], sandRAF = null, sandAccum = 0;
  const FOIL = {
    stops: ['#fbdfe2', '#f6c8cd', '#efb2b9', '#e299a2', '#d1848e'],
    sheen: 'rgba(255,246,247,.5)',
    label: 'rgba(122,58,66,.95)',
    sand:  ['#f6c8cd', '#efb2b9', '#e299a2', '#d1848e', '#fdeef0'],
  };
  let SAND_COLORS = FOIL.sand.slice();
  let paletteReady = false;

  function samplePalette(w, h, dpr) {
    if (paletteReady) return;
    try {
      const pts = [[.12,.5],[.28,.34],[.4,.62],[.5,.45],[.62,.3],[.74,.6],[.88,.5],[.5,.7],[.2,.68]];
      const cols = [];
      for (const [fx, fy] of pts) {
        const d = ctx.getImageData(Math.round(fx * w * dpr), Math.round(fy * h * dpr), 1, 1).data;
        if (d[3] > 20) cols.push(`rgb(${d[0]},${d[1]},${d[2]})`);
      }
      if (cols.length >= 3) { SAND_COLORS = cols; paletteReady = true; }
    } catch (_) {}
  }

  function sizeSand() {
    if (!sCtx) return;
    const dpr = window.devicePixelRatio || 1;
    const r = section.getBoundingClientRect();
    sandCv.width  = Math.round(r.width * dpr);
    sandCv.height = Math.round(r.height * dpr);
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    sCtx.scale(dpr, dpr);
  }

  function spawnSand(clientX, clientY, dirX, dirY) {
    if (!sCtx || reduce) return;
    const dpr = window.devicePixelRatio || 1;
    const r = section.getBoundingClientRect();
    if (sandCv.width !== Math.round(r.width * dpr) || sandCv.height !== Math.round(r.height * dpr)) sizeSand();
    const x = clientX - r.left, y = clientY - r.top;
    const n = 3 + (Math.random() * 3 | 0);
    for (let i = 0; i < n; i++) {
      const speed = 30 + Math.random() * 70;
      const spread = (Math.random() - 0.5) * 60;
      sand.push({
        x, y,
        vx: dirX * speed * 0.6 + spread,
        vy: dirY * speed * 0.3 - (30 + Math.random() * 60),
        g: 320 + Math.random() * 140,
        size: 0.5 + Math.random(),
        color: SAND_COLORS[(Math.random() * SAND_COLORS.length) | 0],
        life: 1,
        decay: 1.4 + Math.random() * 1.2,
      });
    }
    startSand();
  }

  function startSand() {
    if (sandRAF) return;
    let last = performance.now();
    (function step(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = section.getBoundingClientRect();
      sCtx.clearRect(0, 0, r.width, r.height);
      const alive = [];
      for (const p of sand) {
        p.vy += p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) continue;
        sCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
        sCtx.fillStyle = p.color;
        sCtx.beginPath();
        sCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        sCtx.fill();
        alive.push(p);
      }
      sCtx.globalAlpha = 1;
      sand = alive;
      sandRAF = sand.length ? requestAnimationFrame(step) : null;
    })(last);
  }

  function setup() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    canvas.width  = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    drawFoil(rect.width, rect.height);
    samplePalette(rect.width, rect.height, dpr);
  }

  function drawFoil(w, h) {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    const r = Math.min(h / 2, 26);
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, w, h, r);
    else {
      ctx.moveTo(r, 0); ctx.lineTo(w - r, 0); ctx.quadraticCurveTo(w, 0, w, r);
      ctx.lineTo(w, h - r); ctx.quadraticCurveTo(w, h, w - r, h);
      ctx.lineTo(r, h); ctx.quadraticCurveTo(0, h, 0, h - r);
      ctx.lineTo(0, r); ctx.quadraticCurveTo(0, 0, r, 0);
    }
    ctx.clip();

    const g = ctx.createLinearGradient(0, 0, w, h);
    FOIL.stops.forEach((c, i) => g.addColorStop(i / (FOIL.stops.length - 1), c));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const sheen = ctx.createLinearGradient(0, h * 0.1, w * 0.55, h);
    sheen.addColorStop(0,    'rgba(255,255,255,0)');
    sheen.addColorStop(0.45, FOIL.sheen);
    sheen.addColorStop(0.6,  'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = FOIL.label;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${Math.max(12, Math.min(16, h * 0.3))}px "Cormorant Garamond", Georgia, serif`;
    const label = (CONFIG.scratch && CONFIG.scratch.cta) || 'Scratch to reveal';
    ctx.letterSpacing = '.18em';
    ctx.fillText(label, w / 2, h / 2 + 1);
    ctx.restore();
  }

  requestAnimationFrame(setup);
  window.addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(setup)));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setup).catch(() => {});
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (!revealed) setup(); }).observe(canvas);

  const brushR = () => {
    const r = canvas.getBoundingClientRect();
    return Math.max(14, Math.min(26, r.height * 0.42));
  };

  function erase(x, y) {
    const r = brushR();
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.6, 'rgba(0,0,0,0.85)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    mark(x, y, r);
  }

  function scratchLine(a, b) {
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(1, Math.ceil(dist / 6));
    for (let i = 0; i <= steps; i++) {
      erase(a.x + (b.x - a.x) * (i / steps), a.y + (b.y - a.y) * (i / steps));
    }
  }

  function mark(x, y, r) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cw = rect.width / GRID, ch = rect.height / GRID;
    const x0 = Math.max(0, Math.floor((x - r) / cw)), x1 = Math.min(GRID - 1, Math.floor((x + r) / cw));
    const y0 = Math.max(0, Math.floor((y - r) / ch)), y1 = Math.min(GRID - 1, Math.floor((y + r) / ch));
    for (let gy = y0; gy <= y1; gy++) for (let gx = x0; gx <= x1; gx++) coverage[gy * GRID + gx] = 1;
  }

  function getCoverage() {
    let done = 0;
    for (let i = 0; i < coverage.length; i++) if (coverage[i]) done++;
    return done / coverage.length;
  }

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (revealed) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    isDrawing = true;
    lastPos = getPos(e);
    erase(lastPos.x, lastPos.y);
    dismissPrompts();
    sandAccum = 0;
    spawnSand(e.clientX, e.clientY, 0, -1);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || revealed) return;
    e.preventDefault();
    const pos = getPos(e);
    const prev = lastPos || pos;
    scratchLine(prev, pos);

    const dx = pos.x - prev.x, dy = pos.y - prev.y;
    const len = Math.hypot(dx, dy);
    sandAccum += len;
    if (len > 0 && sandAccum >= 7) {
      sandAccum = 0;
      spawnSand(e.clientX, e.clientY, dx / len, dy / len);
      if (!reduce && navigator.vibrate) navigator.vibrate(6);
    }
    lastPos = pos;

    const now = performance.now();
    if (now - lastCheck > 200) {
      lastCheck = now;
      if (getCoverage() >= 0.45) complete();
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!isDrawing) return;
    isDrawing = false;
    lastPos = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!revealed && getCoverage() >= 0.45) complete();
  });
  canvas.addEventListener('pointercancel', () => { isDrawing = false; lastPos = null; });

  function complete() {
    if (revealed) return;
    revealed = true;
    dismissPrompts();
    canvas.classList.add('gone');
    if (revealEl) revealEl.classList.add('show');
    if (hashtag) setTimeout(() => hashtag.classList.add('visible'), 700);
    startPetals();
  }

  function startPetals() {
    if (reduce || !pCtx) return;
    const dpr = window.devicePixelRatio || 1;
    const r = section.getBoundingClientRect();
    petalCv.width = Math.round(r.width * dpr);
    petalCv.height = Math.round(r.height * dpr);
    pCtx.setTransform(1, 0, 0, 1, 0, 0);
    pCtx.scale(dpr, dpr);
    petalCv.classList.add('active');

    const COLORS = ['#f2a8c0', '#e88bab', '#f6c2d2', '#dd7fa2', '#f9d6e0'];
    const petals = Array.from({ length: 46 }, () => ({
      x: Math.random() * r.width,
      y: -20 - Math.random() * r.height * 0.6,
      w: 7 + Math.random() * 8,
      vy: 34 + Math.random() * 52,
      vx: -14 + Math.random() * 28,
      rot: Math.random() * Math.PI * 2,
      vr: (-1 + Math.random() * 2) * 1.6,
      sway: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      life: 1,
    }));

    const started = performance.now();
    let last = started;
    (function step(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const age = (now - started) / 1000;
      pCtx.clearRect(0, 0, r.width, r.height);

      let visible = 0;
      for (const p of petals) {
        p.phase += p.sway * dt;
        p.x += (p.vx + Math.sin(p.phase) * 26) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (age > 6) p.life = Math.max(0, 1 - (age - 6) / 2);
        if (p.y > r.height + 30) continue;
        visible++;
        pCtx.save();
        pCtx.translate(p.x, p.y);
        pCtx.rotate(p.rot);
        pCtx.globalAlpha = 0.9 * p.life;
        pCtx.fillStyle = p.color;
        pCtx.beginPath();
        pCtx.ellipse(0, 0, p.w / 2, p.w / 3.1, 0, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.restore();
      }
      pCtx.globalAlpha = 1;

      if (visible && age < 8.5) requestAnimationFrame(step);
      else { petalCv.classList.remove('active'); pCtx.clearRect(0, 0, r.width, r.height); }
    })(last);
  }

  if (wrap && !reduce) {
    revealOnce(wrap, 'attention', { threshold: 0.45 });
  }
  window.addEventListener('resize', () => { if (!revealed) setup(); sizeSand(); }, { passive: true });
  sizeSand();
}
