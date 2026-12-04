'use strict';
// Flödeskollen: the stations. Content (feed, chains, texts, sources, images, quiz) is in content.js;
// core.js (stations, stars, sound, result) stays as it is.

const G = game({ id: 'flodeskollen', stations: [
  { id: 'feed', max: 6, start: startFeed },
  { id: 'trace', max: 4, start: startTrace },
  { id: 'sort', max: 8, start: startSort },
  { id: 'rate', max: 5, start: startRate },
  { id: 'image', max: 5, start: startImage },
  { id: 'quiz', max: 8, start: startQuiz },
] });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const OK = '<b class="sym" aria-hidden="true">✓</b>'; const NO = '<b class="sym" aria-hidden="true">✗</b>';
// a result line for a station: show it under the station, scroll it into view
function done(sid, got, max, endId, text) {
  const el = $(endId); G.finish(sid, got, max, el, text); window.scrollTo(0, 0);
}
function resultText(got, max) { return got === max ? 'rätt – full pott! 🏆' : got >= max * 0.7 ? 'rätt. Bra granskat!' : 'rätt. Läs förklaringarna och kör igen – uppgifterna blandas.'; }
function clearEnd(id) { $(id).innerHTML = ''; }

// ---------- pictures, drawn in code: simple flat scenes ----------
function scene([kind, extra]) {
  const W = 320, H = 190; let s = '';
  const houses = (y, c) => [20, 90, 170, 240].map((x, i) => `<rect x="${x}" y="${y - 40 - (i % 2) * 18}" width="60" height="${60 + (i % 2) * 18}" fill="${c[i % c.length]}"/><rect x="${x + 12}" y="${y - 28 - (i % 2) * 18}" width="12" height="12" fill="#fff8"/><rect x="${x + 34}" y="${y - 28 - (i % 2) * 18}" width="12" height="12" fill="#fff8"/>`).join('');
  const heads = (n, y0, copy) => { let h = ''; for (let i = 0; i < n; i++) { const x = 12 + (i * 37) % 300, y = y0 + Math.floor(i / 8) * 22; const c = copy && i % 5 === 0 ? '#c76b4a' : ['#8a5a3c', '#e2b48c', '#5a3a28', '#f0c9a0', '#3b2a20'][i % 5];
    h += `<circle cx="${x}" cy="${y}" r="10" fill="${c}"/><rect x="${x - 12}" y="${y + 9}" width="24" height="20" rx="8" fill="${['#2f5d8a', '#b8481c', '#3f7f5f', '#6a4c93', '#c9a227'][(i * 3) % 5]}"/>`; } return h; };
  switch (kind) {
    case 'flood': s = `<rect width="${W}" height="${H}" fill="#cfdde8"/>${houses(130, ['#9aa7b4', '#b7a58f', '#8f9aa6'])}<rect y="120" width="${W}" height="70" fill="#5f8fb5"/><path d="M0 132 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#cfe3f2" stroke-width="3" fill="none"/>`
      + (extra === 'shark' ? '<path d="M150 150 L182 104 L196 150 Z" fill="#4b5560" stroke="#fff" stroke-width="1.5"/>' : '<rect x="230" y="96" width="70" height="14" fill="#b8481c"/>'); break;
    case 'snow': s = `<rect width="${W}" height="${H}" fill="#dfe5ea"/>${houses(150, ['#8c6f5a', '#a1866f', '#7a6656'])}<rect y="140" width="${W}" height="50" fill="#fbfcfd"/>`
      + Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 53) % W}" cy="${(i * 29) % 140}" r="2.2" fill="#fff"/>`).join('')
      + (extra === 'shorts' ? '<circle cx="160" cy="100" r="11" fill="#e2b48c"/><rect x="148" y="111" width="24" height="26" rx="6" fill="#2f5d8a"/><rect x="149" y="137" width="22" height="10" fill="#3f7f5f"/><rect x="151" y="147" width="7" height="16" fill="#e2b48c"/><rect x="162" y="147" width="7" height="16" fill="#e2b48c"/><ellipse cx="160" cy="166" rx="16" ry="4" fill="#fff"/><rect x="220" y="100" width="64" height="20" fill="#2f5d8a"/><path d="M226 110 h10 m4 0 h12 m4 0 h8" stroke="#fff" stroke-width="3"/>' : ''); break;
    case 'crowd': s = `<rect width="${W}" height="${H}" fill="${extra === 'score' ? '#2a3b4f' : '#d9d3c4'}"/>`
      + (extra === 'score' ? '<rect x="110" y="14" width="100" height="40" rx="4" fill="#111"/><text x="160" y="44" fill="#f6c343" font-size="26" text-anchor="middle" font-family="system-ui" font-weight="700">3–1</text>' : '')
      + (extra === 'sign' ? '<rect x="200" y="20" width="90" height="40" fill="#fff"/><rect x="242" y="60" width="6" height="40" fill="#7a6656"/><path d="M212 34 h66 M212 46 h50" stroke="#b8481c" stroke-width="5"/>' : '')
      + heads(32, 80, extra === 'copy'); break;
    case 'portrait': s = `<rect width="${W}" height="${H}" fill="${extra === 'old' ? '#e9dfd0' : '#cfe1dc'}"/><circle cx="160" cy="72" r="38" fill="#e2b48c"/>`
      + (extra === 'old' ? '<path d="M122 60 q38 -50 76 0" fill="#e8e8e8"/><circle cx="198" cy="88" r="5" fill="#f6c343"/>' : '<path d="M122 62 q38 -48 76 0" fill="#5a3a28"/>')
      + '<circle cx="146" cy="72" r="4" fill="#1d2433"/><circle cx="174" cy="72" r="4" fill="#1d2433"/><path d="M148 92 q12 8 24 0" stroke="#1d2433" stroke-width="3" fill="none"/><path d="M90 190 q0 -70 70 -76 q70 6 70 76 Z" fill="#3f7f5f"/>'
      + (extra === 'ai' ? '<path d="M138 150 h14 m6 0 h8 m6 0 h16" stroke="#fff" stroke-width="4"/><g fill="#e2b48c"><rect x="228" y="120" width="8" height="26" rx="4"/><rect x="238" y="116" width="8" height="30" rx="4"/><rect x="248" y="114" width="8" height="32" rx="4"/><rect x="258" y="116" width="8" height="30" rx="4"/><rect x="268" y="120" width="8" height="26" rx="4"/><rect x="278" y="126" width="8" height="22" rx="4"/><rect x="226" y="140" width="62" height="30" rx="12"/></g>' : ''); break;
    case 'night': s = `<rect width="${W}" height="${H}" fill="#14213a"/>` + Array.from({ length: 36 }, (_, i) => `<circle cx="${(i * 71) % W}" cy="${(i * 37) % 120}" r="1.6" fill="#fff"/>`).join('')
      + (extra === 'heart' ? '<path d="M160 120 C 90 70, 110 20, 160 52 C 210 20, 230 70, 160 120 Z" fill="none" stroke="#6ee7a8" stroke-width="10" opacity=".85"/>' : '<path d="M0 90 q80 -60 160 -20 t160 -10" stroke="#6ee7a8" stroke-width="12" fill="none" opacity=".5"/>')
      + (extra === 'ufo' ? '<ellipse cx="210" cy="60" rx="30" ry="9" fill="#c9d3df" stroke="#fff" stroke-width="2"/><ellipse cx="210" cy="53" rx="13" ry="9" fill="#9fb3c8"/>' : '')
      + '<path d="M0 190 V150 l40 -20 40 18 50 -26 60 22 50 -16 80 20 V190 Z" fill="#0b1426"/>'; break;
    case 'fire': s = `<rect width="${W}" height="${H}" fill="#e8d6c0"/><circle cx="120" cy="60" r="40" fill="#9a8f86" opacity=".8"/><circle cx="170" cy="45" r="46" fill="#8a7f77" opacity=".8"/><circle cx="220" cy="70" r="34" fill="#a59a90" opacity=".8"/>`
      + [20, 60, 100, 140, 180].map((x) => `<path d="M${x} 170 l20 -60 20 60 Z" fill="#2f5d3a"/>`).join('') + '<path d="M70 170 q20 -40 40 0 q20 -50 50 0 q15 -30 30 0 Z" fill="#e0782a"/><rect y="168" width="320" height="22" fill="#6a5a3a"/>'
      + (extra === 'lighthouse' ? '<rect x="262" y="90" width="20" height="80" fill="#fff"/><rect x="262" y="110" width="20" height="10" fill="#b8481c"/><rect x="262" y="135" width="20" height="10" fill="#b8481c"/><rect x="258" y="80" width="28" height="12" fill="#1d2433"/>' : ''); break;
    case 'street': s = `<rect width="${W}" height="${H}" fill="#cfe1ee"/><rect x="30" y="40" width="260" height="90" fill="#c9a98a"/>` + [50, 100, 150, 200, 250].map((x) => `<rect x="${x}" y="60" width="26" height="26" fill="#eef4f8"/>`).join('') + '<rect y="130" width="320" height="60" fill="#9fa6ad"/>'
      + (extra === 'moose' ? '<g fill="#6b4a2e"><rect x="130" y="112" width="70" height="34" rx="14"/><rect x="138" y="140" width="7" height="34"/><rect x="186" y="140" width="7" height="34"/><rect x="194" y="96" width="14" height="30" rx="6"/><rect x="196" y="92" width="28" height="16" rx="7"/><path d="M196 92 l-12 -16 m6 6 l-8 2 M214 92 l12 -16 m-6 6 l8 2" stroke="#6b4a2e" stroke-width="4"/></g>' : ''); break;
    case 'forest': s = `<rect width="${W}" height="${H}" fill="#dfe8d8"/>` + [0, 40, 80, 200, 240, 280].map((x) => `<path d="M${x} 160 l20 -90 20 90 Z" fill="#355e3b"/>`).join('') + '<rect y="150" width="320" height="40" fill="#b9b08a"/>'
      + (extra === 'wolf' ? '<g fill="#6f6f6f"><rect x="120" y="120" width="64" height="24" rx="10"/><rect x="126" y="140" width="6" height="22"/><rect x="172" y="140" width="6" height="22"/><path d="M180 124 l22 -10 6 -14 4 12 6 4 -8 10 Z"/><path d="M120 126 l-18 10" stroke="#6f6f6f" stroke-width="6"/></g>' : ''); break;
    case 'food': s = `<rect width="${W}" height="${H}" fill="#d9cdb8"/><rect x="40" y="30" width="240" height="140" rx="16" fill="#7f8c8d"/><ellipse cx="160" cy="100" rx="80" ry="50" fill="#f4f1ea"/><ellipse cx="150" cy="100" rx="46" ry="26" fill="#9c9a86"/><circle cx="196" cy="96" r="8" fill="#6f7a5f"/>`; break;
    case 'building': s = `<rect width="${W}" height="${H}" fill="#b9c3cc"/><rect x="50" y="70" width="220" height="100" fill="#c97f5a"/>` + [70, 120, 170, 220].map((x) => `<rect x="${x}" y="95" width="30" height="30" fill="#e6edf2"/>`).join('')
      + (extra === 'storm' ? '<path d="M50 70 L90 40 L130 66 L170 36 L200 60 L270 70 Z" fill="#5a4a40"/><path d="M180 30 l30 -14 M200 44 l40 -10" stroke="#5a4a40" stroke-width="6"/>' : '<path d="M40 70 L160 20 L280 70 Z" fill="#5a4a40"/>') + '<rect y="170" width="320" height="20" fill="#7d8a6a"/>'; break;
    case 'phone': s = `<rect width="${W}" height="${H}" fill="#e5e1d8"/><rect x="100" y="12" width="120" height="170" rx="16" fill="#1d2433"/><rect x="108" y="28" width="104" height="140" rx="6" fill="#fff"/><circle cx="124" cy="46" r="8" fill="#26408b"/><path d="M138 44 h50 M118 66 h80 M118 80 h70 M118 94 h76" stroke="#9aa3b5" stroke-width="5"/>`; break;
    default: s = `<rect width="${W}" height="${H}" fill="#ccc"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bild i inlägget">${s}</svg>`;
}
const COLORS = ['#1f4e5f', '#b8481c', '#3f7f5f', '#6a4c93', '#8a6d1a', '#2f5d8a', '#8f3a52'];
const avatar = (who) => { let h = 0; for (const c of who) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
function postHtml(p, withFlag) {
  const initials = (p.name || p.who).replace(/[^A-Za-zÅÄÖåäö ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  return `<header><span class="avatar" style="background:${avatar(p.who)}" aria-hidden="true">${initials}</span><span class="who"><b>${esc(p.name || p.who)}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}</b><small>${p.name && p.name !== p.who ? '@' + esc(p.who) : 'konto'}${p.meta ? ' · ' + esc(p.meta) : ''}</small></span></header>
    <p>${esc(p.text)}</p>${p.pic ? `<div class="pic">${scene(p.pic)}</div>` : ''}
    <div class="meta">${p.likes ? `<span>♥ ${esc(p.likes)}</span><span>↻ delningar</span>` : ''}${withFlag ? '<button class="flag" type="button" aria-pressed="false">🚩 Flagga</button>' : ''}</div>`;
}

// ---------- Station 1: the feed ----------
function startFeed() {
  const n = 6; const good = shuffle(FEED.filter((p) => p.ok)); const bad = shuffle(FEED.filter((p) => !p.ok));
  const k = 2 + Math.floor(Math.random() * 2);                  // two or three that can be trusted
  const posts = shuffle([...good.slice(0, k), ...bad.slice(0, n - k)]);
  const list = $('feed-list'); list.innerHTML = ''; $('feed-fb').textContent = ''; clearEnd('feed-end');
  $('feed-count').textContent = `${n} inlägg`; $('feed-submit').hidden = false;
  const els = posts.map((p) => {
    const a = document.createElement('article'); a.className = 'post'; a.innerHTML = postHtml(p, true);
    const f = a.querySelector('.flag');
    f.addEventListener('click', () => { const on = f.getAttribute('aria-pressed') !== 'true'; f.setAttribute('aria-pressed', String(on)); f.textContent = on ? '🚩 Flaggad' : '🚩 Flagga'; G.tone(on ? 520 : 380, 0.08, 0.08); });
    list.append(a); return a;
  });
  $('feed-submit').onclick = () => {
    let got = 0;
    posts.forEach((p, i) => {
      const a = els[i]; const f = a.querySelector('.flag'); const flagged = f.getAttribute('aria-pressed') === 'true'; f.disabled = true;
      const right = flagged !== p.ok; if (right) got++;
      a.classList.add('judged', right ? 'good' : 'bad');
      const v = document.createElement('p'); v.className = 'verdict ' + (right ? 'good' : 'bad');
      v.innerHTML = `${right ? OK + ' Rätt' : NO + ' Inte rätt'} – ${p.ok ? 'det här håller' : 'det här borde flaggas'}${flagged ? ' (du flaggade)' : ' (du flaggade inte)'}. <br>${esc(p.why)}`;
      a.append(v);
    });
    $('feed-submit').hidden = true;
    G.feedback($('feed-fb'), got >= n - 1, `${got >= n - 1 ? OK : NO} Läs förklaringen under varje inlägg.`);
    done('feed', got, n, 'feed-end', resultText(got, n));
  };
}

// ---------- Station 2: trace a claim back to its source ----------
function startTrace() {
  const rounds = shuffle(CHAINS).slice(0, 4); let i = 0; let got = 0; clearEnd('trace-end');
  const list = $('trace-list');
  const show = () => {
    const c = rounds[i]; $('trace-count').textContent = `${i + 1}/${rounds.length}`;
    $('trace-claim').innerHTML = `Det här sprids: <b>”${esc(c.claim)}”</b>. Var kommer det ifrån?`;
    $('trace-fb').textContent = ''; $('trace-next').hidden = true; $('trace-check').hidden = false; $('trace-hint').hidden = false;
    let order = shuffle(c.steps.map((_, k) => k)); while (order.every((v, k) => v === k)) order = shuffle(order);
    list.innerHTML = '';
    for (const k of order) {
      const li = document.createElement('li'); li.dataset.k = k;
      li.innerHTML = `<span class="grip" aria-hidden="true">⠿</span><span class="body"><b>${esc(c.steps[k][0])}</b><span>${esc(c.steps[k][1])}</span></span><span class="arrows"><button type="button" data-up aria-label="Flytta upp">▲</button><button type="button" data-down aria-label="Flytta ner">▼</button></span>`;
      li.querySelector('[data-up]').onclick = () => { if (li.previousElementSibling) list.insertBefore(li, li.previousElementSibling); arrows(); G.tone(500, 0.05, 0.06); };
      li.querySelector('[data-down]').onclick = () => { if (li.nextElementSibling) list.insertBefore(li.nextElementSibling, li); arrows(); G.tone(440, 0.05, 0.06); };
      dragSort(li); list.append(li);
    }
    arrows();
  };
  const arrows = () => { const items = [...list.children]; items.forEach((li, k) => { li.querySelector('[data-up]').disabled = k === 0; li.querySelector('[data-down]').disabled = k === items.length - 1; }); };
  // drag a card up or down with a finger or the mouse
  function dragSort(li) {
    li.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.grip') || list.dataset.locked) return;
      e.preventDefault(); li.setPointerCapture(e.pointerId); li.classList.add('dragging');
      let lastY = e.clientY;
      const move = (ev) => {
        const y = ev.clientY; const dy = y - lastY; li.style.transform = `translateY(${dy}px)`;
        const prev = li.previousElementSibling; const next = li.nextElementSibling;
        if (prev && dy < 0) { const r = prev.getBoundingClientRect(); if (y < r.top + r.height / 2) { list.insertBefore(li, prev); lastY -= r.height + 8; li.style.transform = `translateY(${y - lastY}px)`; } }
        if (next && dy > 0) { const r = next.getBoundingClientRect(); if (y > r.top + r.height / 2) { list.insertBefore(next, li); lastY += r.height + 8; li.style.transform = `translateY(${y - lastY}px)`; } }
      };
      const up = () => { li.classList.remove('dragging'); li.style.transform = ''; li.removeEventListener('pointermove', move); li.removeEventListener('pointerup', up); li.removeEventListener('pointercancel', up); arrows(); };
      li.addEventListener('pointermove', move); li.addEventListener('pointerup', up); li.addEventListener('pointercancel', up);
    });
  }
  $('trace-hint').onclick = () => { sk('hint'); $('trace-fb').className = 'feedback'; $('trace-fb').innerHTML = '💡 Ursprunget är oftast den mest försiktiga och detaljerade texten – med siffror, ”kan” och ”visar ett samband”. Varje delning brukar bli kortare och större.'; };
  $('trace-check').onclick = () => {
    const c = rounds[i]; const items = [...list.children]; const right = items.every((li, k) => +li.dataset.k === k);
    if (right) got++;
    // put them in the right order and mark each step
    items.sort((x, y) => x.dataset.k - y.dataset.k).forEach((li, k) => { list.append(li); li.querySelector('.arrows').hidden = true;
      li.querySelector('.body b').insertAdjacentHTML('afterbegin', `<span class="mark">${k === 0 ? 'Ursprunget · ' : `Steg ${k + 1} · `}</span>`); li.classList.add('ok'); });
    list.dataset.locked = '1';
    G.feedback($('trace-fb'), right, `${right ? OK + ' Rätt ordning!' : NO + ' Inte riktigt – så här gick det till (rätt ordning visas ovan).'} <br><b>Så här ändrades det:</b> ${esc(c.changed)}`);
    $('trace-check').hidden = true; $('trace-hint').hidden = true; $('trace-next').hidden = false; $('trace-next').textContent = i < rounds.length - 1 ? 'Nästa påstående' : 'Se resultatet';
  };
  $('trace-next').onclick = () => {
    delete list.dataset.locked; i++;
    if (i < rounds.length) { show(); window.scrollTo(0, 0); return; }
    list.innerHTML = ''; $('trace-claim').textContent = ''; $('trace-fb').textContent = ''; $('trace-next').hidden = true; $('trace-check').hidden = true; $('trace-hint').hidden = true;
    done('trace', got, rounds.length, 'trace-end', 'påståenden i rätt ordning. ' + (got === rounds.length ? 'Du hittar ursprunget! 🏆' : 'Leta efter den mest försiktiga texten – den brukar vara först.'));
  };
  delete list.dataset.locked; show();
}

// ---------- Station 3: news, opinion or ad (drag the card to a bin, or tap a bin) ----------
function startSort() {
  const n = 8; const cards = shuffle(SORTS).slice(0, n); let i = 0; let got = 0; let answered = false; clearEnd('sort-end');
  const card = $('sort-card'); const bins = [...document.querySelectorAll('#sort-bins .bin')];
  const NAMES = { nyhet: 'Nyhet', asikt: 'Åsikt', reklam: 'Reklam' };
  $('sort-area').hidden = false; $('sort-hint').hidden = false;
  const show = () => {
    const [src, text] = cards[i]; answered = false; $('sort-count').textContent = `${i + 1}/${n}`;
    card.innerHTML = `<span class="src">${esc(src)}</span><p>${esc(text)}</p>`; card.style.transform = ''; card.hidden = false;  $('sort-hint').hidden = false;
    bins.forEach((b) => { b.classList.remove('right', 'wrong', 'over'); b.disabled = false; });
    $('sort-fb').textContent = ''; $('sort-fb').className = 'feedback'; $('sort-next').hidden = true;
  };
  const choose = (bin) => {
    if (answered) return; answered = true;
    const [, , cat, why] = cards[i]; const ok = bin === cat; if (ok) got++;
    bins.forEach((b) => { b.disabled = true; if (b.dataset.bin === cat) b.classList.add('right'); else if (b.dataset.bin === bin) b.classList.add('wrong'); });
    card.style.transform = '';
    G.feedback($('sort-fb'), ok, ok ? `${OK} Rätt – ${NAMES[cat].toLowerCase()}. ${esc(why)}` : `${NO} Det här är <b>${NAMES[cat].toLowerCase()}</b>, inte ${NAMES[bin].toLowerCase()}. Så här: ${esc(why)}`);
    $('sort-hint').hidden = true; $('sort-next').hidden = false; $('sort-next').textContent = i < n - 1 ? 'Nästa text' : 'Se resultatet';
  };
  bins.forEach((b) => { b.onclick = () => choose(b.dataset.bin); });
  card.onpointerdown = (e) => {
    if (answered) return; e.preventDefault(); card.setPointerCapture(e.pointerId); card.classList.add('dragging');
    const x0 = e.clientX, y0 = e.clientY; let over = null;
    const at = (ev) => bins.find((b) => { const r = b.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top - 10 && ev.clientY <= r.bottom + 10; });
    card.onpointermove = (ev) => { card.style.transform = `translate(${ev.clientX - x0}px,${ev.clientY - y0}px) rotate(${(ev.clientX - x0) / 40}deg)`; over = at(ev); bins.forEach((b) => b.classList.toggle('over', b === over)); };
    card.onpointerup = card.onpointercancel = () => { card.classList.remove('dragging'); card.onpointermove = card.onpointerup = card.onpointercancel = null; bins.forEach((b) => b.classList.remove('over'));
      if (over) choose(over.dataset.bin); else card.style.transform = ''; };
  };
  $('sort-hint').onclick = () => { if (answered) return; sk('hint'); $('sort-fb').className = 'feedback'; $('sort-fb').innerHTML = `💡 ${SORT_TIPS.nyhet}<br>${SORT_TIPS.asikt}<br>${SORT_TIPS.reklam}`; };
  $('sort-next').onclick = () => {
    i++; if (i < n) { show(); return; }
    $('sort-area').hidden = true; $('sort-hint').hidden = true; $('sort-next').hidden = true; $('sort-fb').textContent = '';
    done('sort', got, n, 'sort-end', resultText(got, n));
  };
  show();
}

// ---------- Station 4: rate a source on the four criteria ----------
function startRate() {
  const n = 5; const srcs = shuffle(SOURCES).slice(0, n); let i = 0; let got = 0; clearEnd('rate-end');
  const box = $('rate-crit'); let picks = {};
  const show = () => {
    const s = srcs[i]; picks = {}; $('rate-count').textContent = `${i + 1}/${n}`;
    $('rate-q').innerHTML = `Din fråga: <b>${esc(s.q)}</b>`;
    $('rate-src').hidden = false; $('rate-src').innerHTML = `<span class="src">${esc(s.src)}</span><p>${esc(s.text)}</p>`;
    box.innerHTML = '';
    for (const [key, name, help] of CRITERIA) {
      const row = document.createElement('div'); row.className = 'c'; row.dataset.key = key;
      row.innerHTML = `<b>${name}<small>${help}</small></b><span class="seg" role="group" aria-label="${name}"><button type="button" class="yes" aria-pressed="false">✓ Håller</button><button type="button" class="no" aria-pressed="false">⚠ Problem</button></span>`;
      const [y, nn] = row.querySelectorAll('.seg button');
      const set = (v) => { if (row.dataset.locked) return; picks[key] = v; y.setAttribute('aria-pressed', String(v)); nn.setAttribute('aria-pressed', String(!v)); G.tone(v ? 560 : 400, 0.06, 0.06); };
      y.onclick = () => set(true); nn.onclick = () => set(false);
      box.append(row);
    }
    $('rate-fb').textContent = ''; $('rate-fb').className = 'feedback'; $('rate-next').hidden = true; $('rate-check').hidden = false; $('rate-hint').hidden = false;
  };
  $('rate-hint').onclick = () => { sk('hint'); $('rate-fb').className = 'feedback'; $('rate-fb').textContent = '💡 ' + CRIT_HELP; };
  $('rate-check').onclick = () => {
    if (Object.keys(picks).length < 4) { $('rate-fb').className = 'feedback'; $('rate-fb').textContent = 'Välj Håller eller Problem för alla fyra kriterierna först.'; return; }
    const s = srcs[i]; let wrong = 0;
    for (const row of box.children) {
      const key = row.dataset.key; const [truth, why] = s[key]; const ok = picks[key] === truth; if (!ok) wrong++;
      row.dataset.locked = '1'; row.classList.add(ok ? 'ok' : 'bad');
      row.insertAdjacentHTML('beforeend', `<p class="why">${ok ? OK : NO} ${truth ? 'Håller' : 'Problem'}: ${esc(why)}</p>`);
      row.querySelectorAll('.seg button').forEach((b) => { b.disabled = true; });
    }
    if (!wrong) got++;
    G.feedback($('rate-fb'), !wrong, !wrong ? `${OK} Alla fyra rätt!` : `${NO} ${wrong} av 4 blev fel – läs varför vid varje kriterium.`);
    $('rate-check').hidden = true; $('rate-hint').hidden = true; $('rate-next').hidden = false; $('rate-next').textContent = i < n - 1 ? 'Nästa källa' : 'Se resultatet';
  };
  $('rate-next').onclick = () => {
    i++; if (i < n) { show(); window.scrollTo(0, 0); return; }
    $('rate-q').textContent = ''; $('rate-src').hidden = true; box.innerHTML = ''; $('rate-fb').textContent = ''; $('rate-next').hidden = true; $('rate-check').hidden = true; $('rate-hint').hidden = true;
    done('rate', got, n, 'rate-end', 'källor med alla fyra kriterierna rätt. ' + (got === n ? 'Skarpt! 🏆' : 'Det är svårt – kör igen, källorna blandas.'));
  };
  show();
}

// ---------- Station 5: images – investigate, then judge ----------
function startImage() {
  const n = 5; const cases = shuffle(IMAGES).slice(0, n); let i = 0; let got = 0; clearEnd('image-end');
  const tools = [...document.querySelectorAll('#image-tools button')];
  const TOOLNAME = { sok: '🔎 Bildsökning', zoom: '🔍 Zooma in', kalla: '👤 Avsändaren' };
  const show = () => {
    const c = cases[i]; $('image-count').textContent = `${i + 1}/${n}`;
    $('image-post').hidden = false; $('image-post').innerHTML = postHtml({ who: c.who, name: c.who, text: c.text, pic: c.pic }, false);
    $('image-out').innerHTML = '<p>Använd verktygen för att granska bilden – eller gissa direkt.</p>'; $('image-tools').hidden = false;
    tools.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.onclick = () => { if (b.getAttribute('aria-pressed') === 'true') return; b.setAttribute('aria-pressed', 'true');
      const out = $('image-out'); if (!out.dataset.used) { out.innerHTML = ''; out.dataset.used = '1'; } out.insertAdjacentHTML('beforeend', `<p><b>${TOOLNAME[b.dataset.tool]}:</b> ${esc(c[b.dataset.tool])}</p>`); G.tone(620, 0.05, 0.08); }; });
    delete $('image-out').dataset.used;
    const box = $('image-choices'); box.innerHTML = ''; box.hidden = false;
    for (const v of Object.keys(VERDICTS)) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = VERDICTS[v];
      b.onclick = () => {
        const ok = v === c.v; if (ok) got++;
        [...box.children].forEach((x) => { x.disabled = true; if (x.textContent === VERDICTS[c.v]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
        const clues = Object.keys(TOOLNAME).filter((t) => tools.find((x) => x.dataset.tool === t).getAttribute('aria-pressed') !== 'true').map((t) => `<br><b>${TOOLNAME[t]}:</b> ${esc(c[t])}`).join('');
        G.feedback($('image-fb'), ok, `${ok ? OK + ' Rätt!' : NO + ` Det är: <b>${VERDICTS[c.v]}</b>.`} ${esc(c.why)}${ok ? '' : clues}`);
        $('image-next').hidden = false; $('image-next').textContent = i < n - 1 ? 'Nästa bild' : 'Se resultatet';
      };
      box.append(b);
    }
    $('image-fb').textContent = ''; $('image-fb').className = 'feedback'; $('image-next').hidden = true;
  };
  $('image-next').onclick = () => {
    i++; if (i < n) { show(); window.scrollTo(0, 0); return; }
    $('image-post').hidden = true; $('image-tools').hidden = true; $('image-out').innerHTML = ''; $('image-choices').hidden = true; $('image-fb').textContent = ''; $('image-next').hidden = true;
    done('image', got, n, 'image-end', resultText(got, n));
  };
  show();
}

// ---------- The final quiz: one try, then the explanation – right or wrong ----------
function startQuiz() {
  const n = 8; const qs = shuffle(BANK).slice(0, n); let i = 0; let got = 0; clearEnd('q-end');
  const show = () => {
    const [q, right, ...rest] = qs[i]; const why = rest.pop();
    $('q-count').textContent = `${i + 1}/${n}`; $('q-text').innerHTML = q; $('q-fb').textContent = ''; $('q-fb').className = 'feedback'; $('q-next').hidden = true;
    const box = $('q-choices'); box.innerHTML = '';
    for (const a of shuffle([right, ...rest])) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = a;
      b.onclick = () => {
        const ok = a === right; if (ok) got++;
        [...box.children].forEach((x) => { x.disabled = true; if (x.textContent === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
        G.feedback($('q-fb'), ok, ok ? `${OK} Rätt! ${why}` : `${NO} Rätt svar: <b>${esc(right)}</b>. Så här: ${why}`);
        $('q-next').hidden = false; $('q-next').textContent = i < n - 1 ? 'Nästa fråga' : 'Se resultatet';
      };
      box.append(b);
    }
  };
  $('q-next').onclick = () => {
    i++; if (i < n) { show(); return; }
    $('q-count').textContent = ''; $('q-text').textContent = ''; $('q-choices').innerHTML = ''; $('q-next').hidden = true; $('q-fb').textContent = '';
    done('quiz', got, n, 'q-end', resultText(got, n));
  };
  show();
}
