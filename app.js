'use strict';
{
const $ = id => document.getElementById(id), sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), won = n => Number(n).toLocaleString('ko-KR');
const LS = { get(k) { try { return JSON.parse(localStorage.getItem('hd-' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('hd-' + k, JSON.stringify(v)); } catch {} } };
const uid = (n = 12) => { const a = 'abcdefghjkmnpqrstuvwxyz23456789', u = crypto.getRandomValues(new Uint8Array(n)); return [...u].map(x => a[x % 31]).join(''); };
const SPEED = [{ n: '초스피드', min: 1, sec: 10 }, { n: '스피드', min: 3, sec: 15 }, { n: '정통', min: 10, sec: 30 }];
const MINS = [1, 2, 3, 5, 10, 15], SECS = [5, 10, 15, 20, 30, 60];
const PH = ['뭐해?', '빨리해~', '쫄았어?', '블러프지?', '올인 가자!', '나이스 핸드', 'ㅋㅋㅋㅋㅋ', '다 덤벼', '죽어 그냥~', '타짜냐?', '아 망했다', '살려줘…', '운빨 ㅋㅋ', '칩 잘 먹을게', '콜 받아줘?', '자니?', '표정 다 보여', '한 판만 더'];
const EM = ['😂', '😎', '😭', '🥶', '🔥', '👏', '🤡', '😱', '🤑', '😴', '🤔', '😡', '🙏', '👑', '💩', '❤️'], TH = ['🍅', '🥚', '🍺', '💋', '💣', '🌹', '💵', '👊'];

/* ── 캐릭터 ── */
const AV = [['#8a5a3c', '#e9c9a3', 'r'], ['#f0a04b', '#fff1dc', 't'], ['#f7f1f4', '#ffd3df', 'l'], ['#e8692c', '#fff4e6', 't'], ['#fbfbfb', '#fbfbfb', 'p'], ['#66b35a', '#d9f2c4', 'e'], ['#f6a5b8', '#e9809a', 's'], ['#ffd84d', '#ff9b2f', 'c']];
const BGC = ['#8fc7e8', '#f7c5cf', '#b9a5e8', '#9fd8c4', '#f2b36b', '#f7e3a1', '#9fb8ee', '#ee9f94'];
function face(a, mood = '') {
  const [c, m, k] = AV[a] || AV[0], bg = BGC[a] || BGC[0], d = '#2a1418', B = `fill="${k === 'p' ? d : c}"`;
  const ear = { r: `<circle cx="24" cy="28" r="12" ${B}/><circle cx="76" cy="28" r="12" ${B}/>`, p: `<circle cx="24" cy="28" r="12" ${B}/><circle cx="76" cy="28" r="12" ${B}/>`,
    t: `<path d="M18 48L22 12 48 30zM82 48L78 12 52 30z" ${B}/>`, l: `<ellipse cx="36" cy="20" rx="9" ry="22" ${B}/><ellipse cx="64" cy="20" rx="9" ry="22" ${B}/><ellipse cx="36" cy="20" rx="4" ry="15" fill="${m}"/><ellipse cx="64" cy="20" rx="4" ry="15" fill="${m}"/>`,
    e: `<circle cx="33" cy="30" r="13" ${B}/><circle cx="67" cy="30" r="13" ${B}/>`, s: `<path d="M18 40L20 16 44 28zM82 40L80 16 56 28z" fill="${m}"/>`, c: `<path d="M50 24q-10-14 0-18 0 8 10 6-2 8-10 12z" fill="#ff7a3d"/>` }[k];
  const ey = k === 'e' ? 30 : 50, eyes = mood === 'x' ? `<path d="M30 46l10 8m0-8l-10 8M60 46l10 8m0-8l-10 8" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`
    : mood === 'cool' ? `<path d="M24 44h52v5q-2 12-13 12-9 0-11-10h-4q-2 10-11 10-11 0-13-12z" fill="${d}"/><path d="M31 48l8 0-6 7z" fill="#fff8"/>`
    : mood === 'win' ? `<path d="M29 ${ey + 3}q6-9 12 0M59 ${ey + 3}q6-9 12 0" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : `<circle cx="35" cy="${ey}" r="5" fill="${d}"/><circle cx="65" cy="${ey}" r="5" fill="${d}"/><circle cx="37" cy="${ey - 2}" r="1.600" fill="#fff"/><circle cx="67" cy="${ey - 2}" r="1.600" fill="#fff"/>`;
  const mz = k === 'c' ? `<path d="M40 60h20l-10 13z" fill="${m}"/>` : k === 's' ? `<ellipse cx="50" cy="65" rx="14" ry="10" fill="${m}"/><circle cx="45" cy="65" r="2.500" fill="${d}"/><circle cx="55" cy="65" r="2.500" fill="${d}"/>`
    : `<ellipse cx="50" cy="69" rx="17" ry="13" fill="${m}"/>${k === 'e' ? '' : `<ellipse cx="50" cy="62" rx="5" ry="3.500" fill="${d}"/>`}<path d="${mood === 'x' ? 'M43 76q7-7 14 0' : mood === 'win' ? 'M41 69q9 13 18 0z' : 'M43 70q7 6 14 0'}" stroke="${d}" stroke-width="3" fill="${mood === 'win' ? '#c9263f' : 'none'}" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${bg}"/>${ear}<circle cx="50" cy="56" r="34" fill="${c}"/>${k === 'p' ? `<ellipse cx="35" cy="51" rx="10" ry="12" fill="${d}"/><ellipse cx="65" cy="51" rx="10" ry="12" fill="${d}"/>${mood ? '' : '<circle cx="36" cy="50" r="4" fill="#fff"/><circle cx="64" cy="50" r="4" fill="#fff"/>'}` : ''}${k === 'p' && !mood ? '' : k === 'p' && mood !== 'cool' ? eyes.replaceAll(d, '#fff') : eyes}${mz}</svg>`;
}
const nest = (a, m, x, y, s) => face(a, m).replace('<svg ', `<svg x="${x}" y="${y}" width="${s}" height="${s}" `);
$('poster').innerHTML = '<path d="M200 0L20 200H380z" fill="#f3cb62" opacity=".13"/><path d="M168 0h64l10 16h-84z" fill="#d9a93f"/><ellipse cx="200" cy="17" rx="40" ry="5" fill="#fff3c4"/>' +
  [...Array(13)].map((_, i) => `<circle class="bulb" cx="${20 + i * 30}" cy="${i % 2 ? 9 : 15}" r="4.500" fill="#ffe49a"/>`).join('') + nest(4, 'cool', 155, 18, 82) + nest(3, 'win', 62, 40, 92) + nest(6, 'x', 246, 40, 92) +
  '<ellipse cx="200" cy="177" rx="197" ry="66" fill="#050302"/><ellipse cx="200" cy="168" rx="194" ry="64" fill="#d9a93f"/><ellipse cx="200" cy="168" rx="190" ry="61" fill="#1d120c"/><ellipse cx="200" cy="166" rx="174" ry="52" fill="#d9a93f"/><ellipse cx="200" cy="166" rx="171" ry="50" fill="#128052"/><ellipse cx="200" cy="166" rx="146" ry="39" fill="none" stroke="#f3cb62" stroke-width="2" opacity=".6"/>' +
  ['A3', 'K2', 'Q3', 'J1', '102'].map((t, i) => { const s = t.slice(-1), r = s === '1' || s === '2'; return `<g transform="translate(${118 + i * 34} ${140 + Math.abs(i - 2) * 3}) rotate(${(i - 2) * 5} 15 22)"><rect width="31" height="44" rx="4" fill="#fff8ec"/><text x="3" y="17" font-size="18" font-family="Do Hyeon,sans-serif" fill="${r ? '#d3152f' : '#231317'}">${t.slice(0, -1)}</text><use href="#s${s}" x="12" y="24" width="16" height="16" fill="${r ? '#d3152f' : '#231317'}"/></g>`; }).join('') +
  [[66, 158, '#b3202a'], [66, 151, '#ffd566'], [66, 144, '#b3202a'], [330, 160, '#1c1c1f'], [330, 153, '#fff'], [330, 146, '#1c1c1f'], [330, 139, '#ffd566']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y + 4}" rx="17" ry="8" fill="#0005"/><ellipse cx="${x}" cy="${y}" rx="17" ry="8" fill="${c}" stroke="#fff" stroke-width="2" stroke-dasharray="7 5"/>`).join('');

/* ── 소리 ── */
let AC, OUT, mute = !!LS.get('mute'), vol = LS.get('vol') ?? 70;
const gain = () => { if (OUT) OUT.gain.value = mute ? 0 : (vol / 100) ** 1.6 * 3; }; // 0~100
addEventListener('pointerdown', () => { try { AC ??= new (window.AudioContext || window.webkitAudioContext)(); if (!OUT) { const c = AC.createDynamicsCompressor(); OUT = AC.createGain(); OUT.connect(c).connect(AC.destination); gain(); } if (AC.state === 'suspended') AC.resume(); } catch {} }, true);
function tone(f, t = 0, d = .12, type = 'sine', v = .15, to) { if (!OUT || mute) return; const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d); g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(OUT); o.start(s); o.stop(s + d); }
function hiss(t = 0, d = .09, f = 3000, v = .2) { if (!OUT || mute) return; const n = AC.sampleRate * d | 0, b = AC.createBuffer(1, n, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(OUT); s.start(AC.currentTime + t); }
const SFX = { card: () => hiss(0, .08, 2600, .35), flip: () => { hiss(0, .06, 1800, .4); tone(320, .03, .05, 'triangle', .08); },
  chip: () => [0, .05, .09, .15].forEach((t, i) => tone(2400 + i * 370, t, .06, 'triangle', .11)), check: () => [0, .13].forEach(t => tone(150, t, .08, 'sine', .5, 70)), fold: () => hiss(0, .16, 900, .3),
  turn: () => { tone(880, 0, .1, 'sine', .14); tone(1320, .1, .16, 'sine', .14); }, tick: () => tone(1000, 0, .04, 'square', .06), heart: () => { tone(62, 0, .16, 'sine', .7, 42); tone(56, .22, .18, 'sine', .5, 38); },
  allin: () => { tone(110, 0, .7, 'sawtooth', .16, 880); hiss(.6, .5, 500, .6); tone(70, .62, .5, 'sine', .7, 35); }, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .3, 'triangle', .16)),
  big: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .12, .4, 'triangle', .2)), lose: () => [392, 330, 262].forEach((f, i) => tone(f, i * .16, .3, 'triangle', .12)), up: () => [660, 880, 1100].forEach((f, i) => tone(f, i * .09, .15, 'square', .05)), pop: () => tone(500, 0, .1, 'sine', .2, 1100), splat: () => { hiss(0, .2, 600, .7); tone(200, 0, .15, 'sine', .4, 60); } };
const buzz = p => { try { if (!mute) navigator.vibrate?.(p); } catch {} };

/* ── 화면 효과 ── */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function fly(html, a, b, ms = 380, delay = 0, spin = 0) {
  if (calm || !a || !b) return; const n = document.createElement('div'), [x, y] = mid(a), [u, v] = mid(b); n.innerHTML = html; $('fx').append(n);
  const c = 'translate(-50%,-50%)'; n.animate([{ transform: `translate(${x}px,${y}px) ${c} rotate(0)`, opacity: 1 }, { transform: `translate(${u}px,${v}px) ${c} rotate(${spin}deg)`, opacity: 1 }], { duration: ms, delay, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'both' }); setTimeout(() => n.remove(), ms + delay);
}
const CHIP = c => `<div class="ch" style="--c:${c || '#b3202a'}"></div>`;
const CC = ['#b3202a', '#1f5fbf', '#1c1c1f', '#d9a21b'];
const pile = (amt, bb) => { const n = amt <= bb ? 1 : amt <= bb * 3 ? 2 : amt <= bb * 10 ? 3 : 4; return `<span class="pile">${[...Array(n)].map((_, i) => CHIP(CC[(n - 1 + i) % 4])).join('')}</span>`; }; // 금액이 클수록 칩이 쌓인다
const chips = (a, b, n = 4) => { for (let i = 0; i < n; i++) fly(CHIP(['#b3202a', '#1c1c1f', '#e0a21b', '#231317'][i % 4]), a, b, 360, i * 45); };
function banner(t, small, ms = 1100) { const n = document.createElement('div'); n.className = 'ban' + (small ? ' s' : ''); n.textContent = t; $('fx').append(n); if (!calm) n.animate([{ transform: 'scale(2.400)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .18 }, { transform: 'scale(1.040)', opacity: 1, offset: .8 }, { transform: 'scale(.9)', opacity: 0 }], { duration: ms }); setTimeout(() => n.remove(), ms - 20); }
let bits = [], raf = 0;
function confetti(n) { if (calm) return; const c = $('cv'); c.width = innerWidth; c.height = innerHeight; for (let i = 0; i < n; i++) bits.push({ x: innerWidth * Math.random(), y: -20 - Math.random() * 200, vx: Math.random() * 3 - 1.5, vy: 3 + Math.random() * 5, r: Math.random() * 6, s: 5 + Math.random() * 7, c: ['#ffd566', '#ff4b3e', '#fff8ec', '#8fc7e8', '#f7a5c0'][i % 5] }); if (!raf) raf = requestAnimationFrame(rain); }
function rain() { const c = $('cv'), g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); bits = bits.filter(b => b.y < c.height + 20); for (const b of bits) { b.x += b.vx; b.y += b.vy; b.r += .12; g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.fillStyle = b.c; g.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); g.restore(); } raf = bits.length ? requestAnimationFrame(rain) : 0; }
const card = (c, cls = '') => c == null || c < 0 ? `<div class="card bk ${cls}"></div>` : `<div class="card ${(c & 3) === 1 || (c & 3) === 2 ? 'red' : ''} ${cls}" data-c="${+c}"><i>${E.RN[c >> 2]}</i><svg viewBox="0 0 24 24"><use href="#s${c & 3}"/></svg></div>`;

/* ── 상태 ── */
const me = LS.get('id') || uid(); LS.set('id', me);
let prof = LS.get('prof') || { name: '', av: Math.random() * 8 | 0 }, conf = LS.get('conf') || { min: 1, sec: 10 };
let code = '', host = false, solo = false, lob = { pl: [], ...conf }, G = null, V = null, hole = null, spy = null, q = [], busy = false, raising = false, rto = 0, auto = false, turnAt = 0, paused = false, win = null, tags = [], moods = [], eq = null, seen = {}, lastHost = 0, tok = 0, HS = null;
const online = !window.claude && !/claudeusercontent|claude\.(ai|com)/.test(location.hostname) && /^https?:$/.test(location.protocol);
const my = () => G ? G.pl.findIndex(p => p.id === me) : -1;
const scr = id => { for (const s of ['home', 'lobby', 'game']) $(s).hidden = s !== id; if (id !== 'game') for (const s of document.querySelectorAll('.sheet,.pan')) s.hidden = true; };
const url = () => location.origin + location.pathname + '#' + code;

/* ── 통신: 공개 MQTT 중계 서버 여러 곳에 동시에 붙고, 내용은 방 코드로 암호화 ── */
const BROKERS = window.HD_BROKERS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const Net = { cs: [], key: null, topic: '', dkey: null, dt: '', dup: new Set(), up: 0, gen: 0,
  async mk(s) { const h = new Uint8Array(await crypto.subtle.digest('SHA-512', new TextEncoder().encode(s))); return [await crypto.subtle.importKey('raw', h.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), 'hdm/' + [...h.slice(32, 48)].map(x => x.toString(16).padStart(2, '0')).join('')]; },
  async open(c) { // c가 비어 있으면 첫 화면: 열린 방 목록만 듣는다
    this.close(); const gen = this.gen;
    if (!window.mqtt) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'mqtt.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    const [dk, dt] = await this.mk('holdem-lobby:1'), [k0, t0] = c ? await this.mk('holdem-room:' + c) : [null, ''];
    if (gen !== this.gen) return; this.dkey = dk; this.dt = dt; this.key = k0; this.topic = t0;
    this.cs = BROKERS.map(b => { const k = mqtt.connect(b, { clientId: 'h' + uid(16), reconnectPeriod: 3000, connectTimeout: 8000, keepalive: 30 });
      k.on('connect', () => { k.subscribe(c ? [t0, dt + '/q'] : [dt]); setTimeout(hello, 150); netUI(); }); k.on('close', netUI); k.on('error', () => {}); k.on('message', (t, m) => gen === this.gen && this.got(t, m)); return k; });
  },
  close() { this.gen++; this.cs.forEach(k => k.end(true)); this.cs = []; },
  ok() { return this.cs.some(k => k.connected); },
  async pub(key, topic, o) {
    if (solo || !key) return; const iv = crypto.getRandomValues(new Uint8Array(12)), cs = this.cs;
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ ...o, n: uid(10), from: me }))));
    const b = new Uint8Array(12 + ct.length); b.set(iv); b.set(ct, 12); for (const k of cs) if (k.connected) k.publish(topic, b);
  },
  send(o) { return this.pub(this.key, this.topic, o); },
  dir(o, q = '') { return this.pub(this.dkey, this.dt + q, o); },
  async got(t, m) {
    try { const b = new Uint8Array(m), room = t === this.topic, o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, room ? this.key : this.dkey, b.slice(12))));
      if (room && o.from === me) echoAt = Date.now(); if (o.from === me || this.dup.has(o.n)) return; this.dup.add(o.n); if (this.dup.size > 600) this.dup = new Set([...this.dup].slice(-200)); room ? recv(o) : gotDir(o); } catch {}
  } };
/* ── 열린 방 목록: 방장이 3초마다 방을 알리고, 첫 화면이 모아서 보여준다 ── */
let rooms = {}, adT = 0, homeAt = 0;
function ad(now) {
  if (!host || solo || !code || leaving || (!now && Date.now() - adT < 700)) return; adT = Date.now(); const on = HS && HS.phase !== 'over';
  Net.dir({ t: 'room', c: code, h: prof.name, av: prof.av, k: lob.pl.length, s: lob.pl.length >= CAP ? 3 : on ? E.canSeat(HS) ? 1 : 2 : 0, lv: on ? HS.lvl + 1 : 0, min: lob.min, sec: lob.sec });
}
function gotDir(o) {
  if (o.t === 'q') return ad(true); if (code || !/^[a-z0-9]{6,20}$/.test(o.c)) return;
  if (o.t === 'gone') delete rooms[o.c]; else if (o.t === 'room' && (rooms[o.c] || Object.keys(rooms).length < 40)) rooms[o.c] = { ...o, at: Date.now() }; roomList();
}
function roomList() {
  if ($('home').hidden || !online) return; const L = Object.values(rooms).filter(x => Date.now() - x.at < 11000).sort((a, b) => a.s - b.s || (a.c < b.c ? -1 : 1));
  const S = [['대기 중', '들어가기'], ['게임 중', '참가하기'], ['게임 중', '관전하기'], ['꽉 참', '']];
  put($('rl'), L.length ? L.map(x => { const s = S[x.s] || S[0]; return `<li>${face(x.av & 7)}<span><b>${esc(String(x.h || '친구').slice(0, 8))}의 방</b><small>${s[0]} · ${x.k | 0}명${x.lv ? ` · 레벨 ${x.lv | 0}` : ''} · ${x.min | 0}분 업${x.s === 2 ? '<br>다음 판부터 같이 쳐요' : ''}</small></span>${s[1] ? `<button class="go" data-c="${x.c}">${s[1]}</button>` : ''}</li>`; }).join('')
    : `<li class="no">${!Net.ok() || Date.now() - homeAt < 3500 ? '열린 방을 찾는 중…' : '지금 열린 방이 없어요. 방을 만들면 친구 화면에 바로 떠요.'}</li>`);
}
/* 방장 승계: 모두가 전체 진행 상태(bak)를 받아 두고, 방장이 사라지면 자리 순서로 가장 앞의 접속자가 이어받는다.
   ep(세대)가 높은 쪽이 진짜 방장이고, 돌아온 옛 방장은 일반 참가자가 된다. */
let ep = 0, hostId = '', bak = null, hostGone = false, resume = 0, leaving = false, legacy = false, joinAt = 0, kicked = new Set(), okAt = 0, grace = 0, tickAt = Date.now(), echoAt = 0, hostAt = 0, turnV = 0;
const CAP = 16, SOFT = ['gone', 'ret', 'peek', 'turn'], GONE = 20000; // GONE: 이만큼 신호가 없으면 퇴장
const alone = 8000, nameOf = id => lob.pl.find(p => p.id === id)?.name || '';
const hello = () => { if (!code) return void Net.dir({ t: 'q' }, '/q'); host ? push() : Net.send({ t: 'join', name: prof.name, av: prof.av }); };
const roleUI = () => { $('again').hidden = $('osp').hidden = !host; if (host) speeds($('sp3'), () => lob, setLob); };
const nextHost = () => lob.pl.find(p => !p.bot && p.id !== hostId && (p.id === me || Date.now() - (seen[p.id] || 0) < alone))?.id;
function takeover() {
  const old = hostId, F = bak, left = hostGone, now = Date.now(); ep++; hostId = me; host = true; hostAt = now; hostGone = false; resume = 0; paused = false; tok++;
  if (F) { HS = E.norm(JSON.parse(JSON.stringify(F))); HS.start = lvEnd - (HS.lvl + 1) * HS.cfg.min * 60e3; turnV = HS.v; }
  roleUI(); netUI(); const moved = old && old !== me; if (moved) { seen[old] = left ? -1 : now - 12500; banner('이제 내가 방장', 1, 1500); if (left || !HS) return eject(old); }
  push(); if (!HS) lobby(); else if (!G) take(red(HS), HS.hole[my0()], HS.hole); else if (!busy) { turnAt = now; drive(); }
}
function eject(id) { // 나가거나 끊긴 사람 퇴장. 칩은 남겨 뒀다가 돌아오면 이어서 친다
  lob.pl = lob.pl.filter(p => p.id !== id); const i = HS ? HS.pl.findIndex(p => p.id === id) : -1, X = i >= 0 ? E.eject(HS, i, Date.now()) : null;
  if (X) hostDo(X); else { push(); if (!HS) lobby(); else if (!busy) drive(); }
}
function demote() { host = false; HS = null; tok++; LS.set('host', null); }
function netUI() {
  let s = ''; if (code && !solo) { if (!Net.ok()) s = '서버에 연결하는 중…'; else if (!host && (hostGone || Date.now() - lastHost > 7000)) s = resume ? '방을 다시 여는 중…' : lastHost ? '방장이 나갔어요. 다음 사람이 이어받는 중…' : '방을 찾는 중…'; }
  if (!s && paused && G) s = '방장이 게임을 멈췄어요'; $('net').hidden = !s; $('net').textContent = s;
}
function recv(o) {
  if (leaving) return;
  if (o.t === 'emo') return void (Array.isArray(o.L) ? o.L : []).slice(0, 20).forEach((x, i) => setTimeout(() => x && emote(x), i * 45));
  if (solo) return; if (o.t !== 'bye') seen[o.from] = Date.now();
  if (o.t === 'chat') return chat(o.from, o.name, o.m);
  if (o.t === 'st') return gotState(o);
  if (o.t === 'bye') { seen[o.from] = -1; if (o.from === hostId && !host) { hostGone = true; tick(); } }
  if (!host) return;
  if (o.t === 'join') { if (o.auto && kicked.has(o.from)) return; kicked.delete(o.from); join(o); } else if (o.t === 'bye') eject(o.from);
  else if (o.t === 'act' && HS && o.v >= turnV && o.v <= HS.v && HS.pl[HS.turn]?.id === o.from) hostDo(E.act(HS, HS.turn, o.k, o.to));
  else if (o.t === 'show' && HS) hostDo(E.show(HS, HS.pl.findIndex(p => p.id === o.from)), true);
}
function gotState(o) {
  if (!o.ep) { // 예전 버전 화면을 켜둔 방장: 승계만 빼고 그대로 참가할 수 있게 한다
    if (host || (hostId && !legacy && Date.now() - lastHost < alone)) return; legacy = true; hostId = o.from; resume = 0; lastHost = Date.now(); paused = o.pz; if (o.lob) lob = o.lob; if (o.lvAt != null) lvEnd = Date.now() + o.lvAt; netUI(); rejoin();
    if (o.S) take(o.S, o.holes?.[me], o.all); else if (!o.beat) { G = null; lobby(); } return;
  }
  if (legacy) { legacy = false; hostId = ''; } if (o.F) E.norm(o.F);
  if (!(o.ep > 0) || o.ep < ep || (o.ep === ep && hostId && o.from !== hostId && o.from > hostId)) { if (host) push(); return; }
  const change = !!hostId && (o.from !== hostId || o.ep !== ep), moved = !!hostId && o.from !== hostId; if (host) demote();
  ep = o.ep; hostId = o.from; hostGone = false; resume = 0; lastHost = Date.now(); paused = o.pz; if (o.lob) lob = o.lob; if (o.lvAt != null) lvEnd = Date.now() + o.lvAt; bak = o.F || null; netUI(); rejoin(); if (change) roleUI();
  if (o.F) { const S = o.F; take(red(S), S.hole[S.pl.findIndex(p => p.id === me)], S.hole, change && !!G); } else if (!o.beat || change) { G = null; lobby(); }
  if (moved) banner((nameOf(hostId) || '다른 사람') + ' 님이 방장', 1, 1500);
}
function rejoin() { // 입장 신호가 유실됐으면 다시 보낸다
  if (host || lob.pl.some(p => p.id === me) || Date.now() - joinAt < 2500) return; joinAt = Date.now(); Net.send({ t: 'join', name: prof.name, av: prof.av, auto: 1 });
}
function openRoom() { // 링크는 있는데 방장이 없는 방: 기다리던 사람 중 한 명이 방을 연다 (진짜 방장이 돌아오면 ep가 낮아 양보)
  ep = .5; hostId = me; host = true; hostAt = Date.now(); lob = { pl: [{ id: me, name: prof.name, av: prof.av }], ...conf }; push(); netUI(); lobby(); banner('방장이 없어서 내가 방장', 1, 1800);
}
const waiting = () => [me, ...Object.keys(seen).filter(k => Date.now() - seen[k] < alone)].sort()[0] === me;
function tick() {
  const now = Date.now(); if (now - tickAt > 2500) grace = now; tickAt = now; if (!code || solo || leaving) return; // 폰이 잠들었다 깨면 다시 기다린다
  if (Net.ok() && now - echoAt < 10000) okAt ||= now; else { okAt = 0; grace = now; } // 내가 보낸 신호가 되돌아와야 진짜 연결된 것
  if (host && okAt && !paused) { const x = lob.pl.find(p => !p.bot && p.id !== me && now - Math.max(seen[p.id] || 0, grace, hostAt - 8000) > GONE); if (x) eject(x.id); }
  if (host && HS && !busy && !paused && HS.phase === 'bet' && offV !== HS.v && isOff(HS.pl[HS.turn])) drive(); // 자기 차례에 끊기면 오래 기다리지 않는다
  if (!host) { if (resume) { if (okAt && now - okAt > 2500 || now - resume > 7000) takeover(); }
    else if (!hostId && okAt && now - Math.max(okAt, grace) > 9000 && waiting()) openRoom();
    else if (hostId && !legacy && okAt && lob.pl.some(p => p.id === me) && (hostGone || now - Math.max(lastHost, grace) > alone) && nextHost() === me) takeover(); }
  netUI();
}
setInterval(() => { tick(); if (!code && !solo) roomList(); }, 1000);
function join(o) {
  const name = String(o.name || '친구').slice(0, 8), av = (o.av | 0) & 7, ex = lob.pl.find(x => x.id === o.from);
  if (ex) { if (!HS) { ex.name = name; ex.av = av; } } else if (lob.pl.length < CAP) { lob.pl.push({ id: o.from, name, av }); SFX.pop(); } else return push();
  if (HS) { const i = HS.pl.findIndex(p => p.id === o.from), X = i >= 0 ? E.comeBack(HS, i, Date.now()) : null; if (X) return hostDo(X); if (!ex) banner(name + (i < 0 && !E.canSeat(HS) ? ' 관전' : ' 입장'), 1); }
  push(); if (!HS) lobby();
}
/* ── 방장: 게임 진행 ── */
const red = S => { const { deck, hole, ...r } = S; return { ...r, hole: hole.map((h, i) => S.rev[i] ? h : h.map(() => -1)) }; };
const elapsed = () => paused ? pausedAt : Date.now();
let pausedAt = 0, lvEnd = 0;
const levelLeft = S => S.start + (S.lvl + 1) * S.cfg.min * 60e3 - elapsed();
function push(beat) {
  if (!host) return; const o = { t: 'st', ep, pz: paused, beat: !!beat, lob };
  if (HS) { o.lvAt = levelLeft(HS); o.F = HS; }
  Net.send(o); ad(); if (!solo && !beat) LS.set('host', { code, ep, S: HS, lob, at: Date.now() });
}
const soft = (A, S) => !!A && A.g === S.g && A.turn === S.turn && A.phase === S.phase && S.ev.length > 0 && S.ev.every(e => SOFT.includes(e.t)); // 차례는 그대로인 변화 (퇴장·복귀·패 공개)
function hostDo(S, quiet) { if (!S) return; if (!soft(HS, S)) turnV = S.v; HS = S; if (!quiet) tok++; push(); lvEnd = Date.now() + levelLeft(S); take(red(S), S.hole[my0()], S.hole); }
const my0 = () => HS.pl.findIndex(p => p.id === me);
function startGame() {
  if (HS) { lob.pl = lob.pl.filter(p => p.bot || p.id === me || Date.now() - (seen[p.id] || 0) < 12000);
    if (lob.pl.length > E.MAX) { const w = p => p.bot ? 2 : HS.pl.some(x => x.id === p.id) ? 1 : 0; lob.pl.sort((a, b) => w(a) - w(b)); } } // 자리가 모자라면 관전하던 사람 먼저
  if (lob.pl.length < 2) { HS = G = null; bak = null; push(); return lobby(); }
  tok++; auto = false; hostDo(E.newGame(lob.pl.slice(0, E.MAX), { min: lob.min, sec: lob.sec, fast: lob.sec <= 10 }, Date.now()));
}
let offV = -1; const isOff = p => p.id !== me && !p.bot && Date.now() - (seen[p.id] || 0) > 12000; // 접속이 끊긴 사람
function drive() { // 애니메이션이 끝난 뒤 다음 진행을 예약
  if (!host || !HS || paused || HS.phase === 'over') return; const S = HS, k = ++tok, fast = S.cfg.fast; offV = -1; const go = (ms, f) => setTimeout(() => k === tok && !paused && f(), Math.max(0, ms));
  if (S.phase === 'bet') { const p = S.pl[S.turn], off = isOff(p); if (off) offV = S.v;
    if (p.bot) { go((fast ? 500 : 800) + Math.random() * (fast ? 700 : 1400), () => { const [a, to] = E.bot(S, S.turn); if (Math.random() < .1) sendEmo({ e: a === 'raise' ? ['쫄았어?', '다 덤벼', '올인 가자!', '😎'][Math.random() * 4 | 0] : ['🤔', '블러프지?', '타짜냐?', '😱'][Math.random() * 4 | 0], who: p.id }); hostDo(E.act(S, S.turn, a, to)); }); }
    else go(off ? (seen[p.id] === -1 ? 700 : 3000) : S.cfg.sec * 1000 - (Date.now() - turnAt) + (p.id === me ? 200 : 2500), () => hostDo(E.act(S, S.turn, E.legal(S, S.turn).call ? 'fold' : 'call')));
  } else go(S.phase === 'draw' ? 1200 : fast ? 2300 : 3600, () => { let T = HS; for (const p of lob.pl) if (!isOff(p) && E.canSeat(T) && !T.pl.some(x => x.id === p.id)) T = E.addPlayer(T, p); hostDo(E.deal(T, Date.now())); });
}
function pause(on) { if (!host || on === paused) return; if (on) pausedAt = Date.now(); paused = on; if (!on && HS) HS.start += Date.now() - pausedAt; tok++; push(); netUI(); if (!on) { turnAt = Date.now(); drive(); } }
setInterval(() => { if (code && !solo) host ? push(true) : Net.send({ t: 'ping' }); }, 3000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { hello(); lockOn(); } });
let wl; const lockOn = async () => { try { if (G && !document.hidden) wl = await navigator.wakeLock?.request('screen'); } catch {} };

/* ── 받은 상태를 순서대로 연출 ── */
const outNow = S => { const i = S.pl.findIndex(p => p.id === me); return i >= 0 && S.place[i] > 1 && !(S.outs && E.canBack(S, i, Date.now())); };
const left = i => G.kept?.[i] != null || !!G.gone?.[i];
function take(S, h, all, force) { // all: 전원의 패. 탈락한 사람만 관전용으로 쓴다
  const y = all && outNow(S) ? all : null;
  const L = q.length ? q[q.length - 1].S : G; if (force) q = []; else if (L && (L.g === S.g ? S.v <= L.v : S.t < L.t)) { if (h && L.v === S.v && !hole?.length) hole = h; return; }
  const jump = force || !G || G.g === S.g && S.v > (L?.v || 0) + 3; q.push({ S, h, y, jump }); if (!busy) play();
}
async function play() {
  busy = true; let calmly = true;
  while (q.length) {
    const { S, h, y, jump } = q.shift(), fresh = !G || G.g !== S.g; if (fresh) { $('over').hidden = true; tags = []; win = null; eq = null; hole = spy = null; }
    const sf = soft(G, S); if (!sf) calmly = false; if (S.phase !== 'over') $('over').hidden = true;
    G = S; if ($('game').hidden) { scr('game'); lockOn(); } if (!sf) raising = false; if (fresh || jump || $('seats').dataset.n !== seatKey()) build();
    if (jump && !(fresh && S.phase === 'draw')) { hole = h || null; spy = y; V = S.ev[S.ev.length - 1]?.v; render(); }
    else for (const e of S.ev) { if (!G) break; try { await step(e, S, h, y); } catch (x) { console.error(x); } }
    if (!G) continue; V = S.ev[S.ev.length - 1]?.v || V; hole = h || null; spy = y;
  }
  busy = false; if (!G) return; // 그사이 나갔으면 끝
  if (!calmly) turnAt = Date.now(); render(); controls(!calmly);
  if (G.phase === 'over') setTimeout(() => G && G.phase === 'over' && finish(), 1600); drive();
}
const nm = p => G.pl[p]?.name || '', T = ms => sleep(q.length ? ms * .3 : G.cfg.fast ? ms * .7 : ms);
async function step(e, S, h, y) {
  const old = V; V = e.v; const el = p => seatEl(p), pot = $('pot');
  if (e.t === 'draw') { render(); G.pl.forEach((_, i) => { const x = el(i)?.querySelector('.hc'); if (x) { x.className = 'hc up'; x.innerHTML = card(e.c[i], 'flip'); } }); SFX.flip(); msg('하이카드로 버튼 정하기'); await sleep(1500); msg(nm(e.v.btn) + ' 버튼'); SFX.turn(); render(); return sleep(900); }
  if (e.t === 'hand') { hole = spy = null; win = null; eq = null; tags = []; moods = []; $('game').classList.remove('hot'); msg(''); render(); if (e.up) { SFX.up(); const [a, b] = E.LEVELS[e.v.lvl]; banner(`블라인드 업! ${won(a)}/${won(b)}`, 1, 1300); await T(1000); } return; }
  if (e.t === 'post') { render(); [e.v.sb, e.v.bb].forEach(p => old.st[p] !== e.v.st[p] && chips(el(p), betEl(p), 2)); SFX.chip(); return T(350); }
  if (e.t === 'deal') { const L = S.pl.map((_, i) => i).filter(i => e.v.live[i]); let k = 0; for (let r = 0; r < 2; r++) for (const i of L) { const d = k++ * 55; fly(card(-1).replace('class="card', 'style="--cw:30px" class="card'), $('bd'), i === my() ? $('hole') : el(i), 260, d, 200); setTimeout(SFX.card, d); } V = { ...e.v, dealt: false }; render(); await sleep(calm ? 0 : k * 55 + 200); V = e.v; hole = h || null; spy = y; render(); if (hole) $('hole').querySelectorAll('.card').forEach(c => c.classList.add('flip')); return; }
  if (e.t === 'act') {
    const N = { fold: ['폴드', 'f'], check: ['체크', ''], call: ['콜 ' + won(e.amt), ''], bet: ['벳 ' + won(e.amt), 'r'], raise: ['레이즈 ' + won(e.amt), 'r'], allin: ['올인!', 'a'] }[e.k]; tags[e.p] = N; if (e.k === 'allin') moods[e.p] = 'cool'; render();
    if (e.k === 'fold') { SFX.fold(); fly(card(-1).replace('class="card', 'style="--cw:26px" class="card'), el(e.p), $('bd'), 320, 0, 160); } else if (e.k === 'check') SFX.check(); else { chips(el(e.p), betEl(e.p), e.k === 'allin' ? 9 : 4); SFX.chip(); }
    if (e.k === 'allin') { SFX.allin(); buzz([60, 40, 160]); $('game').classList.remove('shake'); void $('game').offsetWidth; $('game').classList.add('shake'); banner('올인!'); return T(950); } return T(280);
  }
  if (e.t === 'back') { render(); chips(betEl(e.p), el(e.p), 2); return T(200); }
  if (e.t === 'collect') { old.bets.forEach((b, i) => b && chips(betEl(i), pot, 3)); SFX.chip(); await T(300); tags = tags.map(t => t && (t[1] === 'f' || t[1] === 'a') ? t : null); render(); return; }
  if (e.t === 'reveal') { $('game').classList.add('hot'); render(); SFX.flip(); odds(S); render(); return T(1300); }
  if (e.t === 'street') { const n = e.v.board.length; if (e.v.allin) { for (let i = n === 3 ? 1 : 2; i--;) { SFX.heart(); buzz(40); await sleep(620); } } render(); const c = [...$('bd').children].slice(n === 3 ? 0 : n - 1, n); c.forEach((x, i) => { x.style.animationDelay = i * 110 + 'ms'; x.classList.add('flip'); if (e.v.allin) x.classList.add('slow'); setTimeout(SFX.flip, i * 110); }); if (e.v.allin) { await sleep(900); odds(S); render(); return sleep(500); } return T(480); }
  if (e.t === 'show') { tags[e.p] = [e.name, 'r']; render(); SFX.flip(); return T(800); }
  if (e.t === 'muck') { tags[e.p] = ['머크', 'f']; render(); return T(250); }
  if (e.t === 'win') {
    win = e; const mine = e.w.includes(my()); e.w.forEach(p => { moods[p] = 'win'; }); if (e.name) G.pl.forEach((_, i) => { if (e.v.live[i] && !e.w.includes(i)) moods[i] = 'x'; });
    msg(`${e.n > 1 ? (e.side ? '사이드팟 ' : '메인팟 ') : ''}${e.w.map(nm).join(', ')} +${won(e.amt)}${e.name ? ' · ' + e.name : ''}`); render(); e.w.forEach(p => chips(pot, el(p), 8)); SFX.chip();
    if (e.cat >= 6) { banner(e.name + '!', 1, 1700); SFX.big(); confetti(160); } else if (mine) { SFX.win(); if (e.amt >= 4000) confetti(70); } else if (G.pl[my()] && e.v.allin && !e.v.st[my()] && e.name) SFX.lose();
    return T(e.name ? 1700 : 900);
  }
  if (e.t === 'end') { $('game').classList.remove('hot'); eq = null; render(); if (e.bust.length) { banner(e.bust.map(nm).join(', ') + ' 탈락', 1, 1300); if (e.bust.includes(my())) SFX.lose(); return T(1100); } return; }
  if (e.t === 'gone') { tags[e.p] = ['퇴장', 'f']; render(); SFX.fold(); banner(nm(e.p) + ' 퇴장', 1, 1300); return; }
  if (e.t === 'ret') { tags[e.p] = null; render(); SFX.pop(); banner(nm(e.p) + ' 복귀', 1, 1300); return; }
  if (e.t === 'peek') { tags[e.p] = ['패 공개', 'r']; render(); SFX.flip(); }
}
function odds(S) { const L = S.pl.map((_, i) => i).filter(i => V.live[i]), r = E.equity(L.map(i => S.hole[i]), V.board); eq = {}; L.forEach((i, k) => eq[i] = r[k]); }
const msg = t => { $('msg').textContent = t; };

/* ── 테이블 그리기 ── */
const POS = { 1: [[50, 12]], 2: [[16, 21], [84, 21]], 3: [[14, 25], [50, 11], [86, 25]], 4: [[13, 74], [17, 21], [83, 21], [87, 74]], 5: [[13, 74], [13, 27], [50, 11], [87, 27], [87, 74]], 6: [[13, 76], [12, 30], [33, 10], [67, 10], [88, 30], [87, 76]], 7: [[13, 77], [11, 33], [22, 11], [50, 9], [78, 11], [89, 33], [87, 77]] };
const seatKey = () => G.g + G.pl.map(p => p.id).join() + my(), rel = i => my() < 0 ? i : (i - my() + G.pl.length) % G.pl.length - 1;
const seatEl = p => document.querySelector(`[data-s="${p}"]`), betEl = p => document.querySelector(`[data-b="${p}"]`) || seatEl(p);
function build() {
  $('game').classList.toggle('many', G.pl.length > 6); const m = my(), n = G.pl.length - (m >= 0 ? 1 : 0), P = POS[Math.min(7, n)], seat = (p, i, st) => `<div class="seat" data-s="${i}" style="${st}"><div class="av"></div><div class="hc"></div><div class="plate"><div class="nm">${esc(p.name)}</div><div class="stk"></div><div class="bar"></div></div></div>`; let h = '', mine = '';
  G.pl.forEach((p, i) => { if (i === m) { mine = seat(p, i, ''); h += `<div class="bt" data-b="${i}" style="left:50%;top:86%"></div>`; return; } const [x, y] = P[rel(i)] || P[P.length - 1], t = y < 15;
    h += seat(p, i, `left:${x}%;top:${y}%`) + `<div class="bt ${t ? '' : 'v'}" data-b="${i}" style="left:${t ? x + (50 - x) * .25 : x < 50 ? x + 18 : x - 18}%;top:${t ? y + 16 : y + (G.pl.length > 6 ? -2 : -1)}%"></div>`; });
  $('seats').innerHTML = h; $('seats').dataset.n = seatKey(); $('myseat').innerHTML = mine; $('hole').innerHTML = '';
}
const put = (el, h) => { if (el && el._h !== h) { el._h = h; el.innerHTML = h; } };
function render() {
  if (!V || !G) return; const m = my(), hit = win && win.name ? win.hit : null, mark = c => hit ? hit.includes(c) ? 'hit' : 'dim' : '';
  const made = spy && V.dealt ? G.pl.map((_, i) => V.live[i] && spy[i]?.length ? E.score(spy[i].concat(V.board)) : -1) : null, top = made ? Math.max(...made) : 0; // 탈락자 관전: 지금 맞은 족보
  G.pl.forEach((p, i) => { const el = seatEl(i); if (!el) return; const inn = V.dealt && V.live[i], open = V.dealt && V.rev[i] && G.hole[i]?.[0] >= 0, see = !open && inn && i !== m && spy?.[i]?.length > 0, up = open || see, hc2 = open ? G.hole[i] : see ? spy[i] : [];
    el.className = 'seat' + (V.turn === i ? ' turn' : '') + (V.place[i] > 1 || left(i) ? ' out' : '') + (V.dealt && !V.live[i] && !up ? ' fold' : '') + (see ? ' spy' : '');
    put(el.querySelector('.av'), face(p.av, moods[i] || (V.place[i] > 1 ? 'x' : ''))); el.querySelector('.stk').textContent = left(i) ? '퇴장' : V.place[i] > 1 ? V.place[i] + '등' : won(V.st[i]);
    const hc = el.querySelector('.hc'); if (V.phase !== 'draw') { const ox = el.offsetLeft; hc.className = 'hc' + (i === m ? '' : (up ? ' up' : '') + (ox < 70 ? ' L' : ox > $('stage').offsetWidth - 70 ? ' R' : '') + (el.offsetTop < $('stage').offsetHeight * .16 ? ' T' : '')); put(hc, i === m ? '' : up ? hc2.map(c => card(c, mark(c))).join('') : inn ? card(-1) + card(-1) : ''); }
    let x = ''; if (V.btn === i) x += '<div class="db">D</div>'; const t = tags[i]; if (t) x += `<div class="tag ${t[1]}">${esc(t[0])}</div>`; if (made && made[i] >= 0) x += `<div class="mk ${made[i] === top ? 'top' : ''}">${E.handName(made[i])}</div>`; if (eq && eq[i] != null) x += `<div class="eq">${eq[i]}%</div>`;
    let z = el.querySelector('.xt'); if (!z) { z = document.createElement('div'); z.className = 'xt'; el.append(z); } put(z, x);
    put(betEl(i) !== el ? betEl(i) : null, V.bets[i] ? pile(V.bets[i], E.LEVELS[V.lvl][1]) + `<b>${won(V.bets[i])}</b>` : ''); });
  put($('pot'), V.pot ? pile(V.pot, E.LEVELS[V.lvl][1]) + `<b>${won(V.pot)}</b>` : ''); put($('bd'), V.board.map(c => card(c, mark(c))).join(''));
  const mh = m >= 0 && V.dealt && hole ? hole : []; put($('hole'), mh.map(c => card(c, (V.live[m] || V.rev[m] ? '' : 'dim ') + (hit && win.w.includes(m) ? mark(c) : ''))).join(''));
  let r = ''; if (mh.length && V.live[m] && V.board.length) r = E.handName(E.score(mh.concat(V.board))); $('ctl').dataset.r = r; if (r && !win && V.phase === 'bet' && !busy) msg(''); rankLabel(r);
  level();
}
function rankLabel(r) { let e = $('rank'); if (!e) { e = document.createElement('div'); e.id = 'rank'; $('hole').parentElement.append(e); } e.textContent = r ? '내 패: ' + r : ''; }
function level() { if (!V) return; const L = E.LEVELS[V.lvl], s = Math.max(0, Math.ceil((lvEnd - (paused ? pausedAt || Date.now() : Date.now())) / 1000)), nx = V.lvl < E.LEVELS.length - 1; put($('lv'), `<b>${won(L[0])} / ${won(L[1])}</b>${L[2] ? ' 앤티 ' + won(L[2]) : ''}<br>레벨 ${V.lvl + 1}${nx ? s ? ` · ${s / 60 | 0}:${String(s % 60).padStart(2, '0')} 뒤 업` : ' · 다음 핸드에 업' : ''}`); }
let lastTick = 0;
setInterval(() => { if (!G || !V || $('game').hidden) return; level(); const t = !busy && G.phase === 'bet' ? G.turn : -1, L = G.cfg.sec, left = paused ? L : Math.max(0, L - (Date.now() - turnAt) / 1000);
  document.querySelectorAll('.bar').forEach(b => { const on = +b.closest('.seat').dataset.s === t; b.style.transform = `scaleX(${on ? left / L : 0})`; b.style.background = left < 5 ? '#ff4b3e' : ''; }); if (t === my() && t >= 0 && left < 5 && Math.ceil(left) !== lastTick) { lastTick = Math.ceil(left); if (left > 0) SFX.tick(); } }, 200);

/* ── 내 액션 ── */
function doAct(k, to) { const S = G; if (busy || S.phase !== 'bet' || S.turn !== my()) return; $('ctl').innerHTML = ''; if (host) hostDo(E.act(HS, HS.turn, k, to)); else { const o = { t: 'act', v: S.v, k, to }; Net.send(o); setTimeout(() => { if (G === S && !busy) { Net.send(o); setTimeout(() => G === S && !busy && controls(), 1500); } }, 1500); } }
function controls(fresh) {
  const c = $('ctl'), m = my(); if (!G) return;
  if (m < 0) { c.innerHTML = `<div class="wait">${G.phase !== 'over' && E.canSeat(G) ? '다음 핸드부터 같이 쳐요' : '관전 중이에요. 다음 판부터 같이 쳐요'}</div>`; return; }
  if (G.phase !== 'over' && !G.live[m] && (left(m) || G.phase === 'bet' && G.st[m])) { c.innerHTML = `<div class="wait">${G.st[m] ? '돌아왔어요. 다음 핸드부터 이어서 쳐요' : outNow(G) ? '오래 비워서 이번 판은 관전이에요. 다음 판부터 같이 쳐요' : '자리로 돌아가는 중…'}</div>`; if (!G.hole[m]?.length || left(m)) return; }
  if (G.phase === 'bet' && G.turn === m) {
    const L = E.legal(G, m), bb = E.LEVELS[G.lvl][1];
    if (auto) { auto = false; return doAct(L.call ? 'fold' : 'call'); }
    if (fresh) { SFX.turn(); buzz(50); rto = L.min; lastTick = 0; }
    if (!raising) { c.innerHTML = `<div class="acts"><button class="f0" data-k="fold">폴드</button><button class="c0" data-k="call">${L.call ? `${L.call >= G.st[m] ? '올인 콜' : '콜'}<small>${won(L.call)}</small>` : '체크'}</button><button class="go" data-k="rz" ${L.raise ? '' : 'disabled'}>${L.bet ? '벳' : '레이즈'}</button></div>`; }
    else {
      c.innerHTML = `<div class="sl"><button data-d="-1" aria-label="줄이기">−</button><input type="range" id="rg" aria-label="금액" min="${L.min}" max="${L.max}" step="50" value="${rto}"><button data-d="1" aria-label="늘리기">+</button></div><div class="rz"><button data-k="no" aria-label="취소">✕</button><button data-r="${L.min}">최소</button><button data-r="${L.cur + L.pot / 2}">½팟</button><button data-r="${L.cur + L.pot}">팟</button><button data-r="${L.max}">올인</button><button class="go" data-k="ok" id="okb"></button></div>`;
      const set = v => { rto = v >= L.max ? L.max : Math.min(L.max, Math.max(L.min, Math.round(v / 50) * 50)); $('rg').value = rto; $('okb').innerHTML = rto === L.max ? '올인!' : `${L.bet ? '벳' : '레이즈'}<br>${won(rto)}`; }; set(rto);
      $('rg').oninput = e => set(+e.target.value); c.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { set(+b.dataset.r); SFX.chip(); }); c.querySelectorAll('[data-d]').forEach(b => b.onclick = () => set(rto + b.dataset.d * bb));
    }
    c.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; if (k === 'rz' || k === 'no') { raising = k === 'rz'; controls(); } else if (k === 'ok') doAct('raise', rto); else doAct(k); }); return;
  }
  if (G.phase === 'bet' && G.live[m] && G.st[m]) { c.innerHTML = `<div class="wait"><span>${esc(nm(G.turn))} 차례</span><label><input type="checkbox" id="au" ${auto ? 'checked' : ''}> 내 차례에 자동 체크/폴드</label></div>`; $('au').onchange = e => auto = e.target.checked; return; }
  if (G.phase !== 'bet') auto = false;
  if ((G.phase === 'done' || G.phase === 'over') && hole?.length && !G.rev[m]) { c.innerHTML = '<div class="wait"><span>다음 핸드 준비 중</span><button id="shw">내 패 보여주기</button></div>'; $('shw').onclick = () => { $('shw').disabled = true; host ? hostDo(E.show(HS, my0()), true) : Net.send({ t: 'show' }); }; return; }
  c.innerHTML = `<div class="wait"><span>${G.place[m] > 1 ? `${G.place[m]}등으로 끝났어요. 이제 모두의 패가 보여요` : G.phase === 'bet' ? esc(nm(G.turn)) + ' 차례' : '다음 핸드 준비 중'}</span></div>`;
}
function finish() {
  const w = G.place.indexOf(1); $('ow').innerHTML = face(G.pl[w].av, 'win'); $('ot').textContent = nm(w) + ' 우승!';
  $('ol').innerHTML = G.pl.map((p, i) => [G.place[i], p, i]).sort((a, b) => a[0] - b[0]).map(([r, p, i]) => `<li>${face(p.av, r === 1 ? 'win' : 'x')}<span>${esc(p.name)}</span><small>${r}등${left(i) ? ' · 퇴장' : ''}</small></li>`).join('');
  $('os').textContent = `총 ${G.hand}핸드 · 최대 팟 ${won(G.rec.big)}${G.rec.who >= 0 ? ` · 최고 패 ${nm(G.rec.who)} ${E.handName(G.rec.best)}` : ''}`; roleUI(); $('over').hidden = false; confetti(260); SFX.big();
}
/* ── 이모티콘 ── */
let pend = [], pendT = 0; // 연타는 화면에 바로 띄우고, 전송은 0.25초씩 모아서 보낸다
function sendEmo(x) { const o = { who: me, ...x }; emote(o); if (solo) return; if (pend.length < 20) pend.push(o); pendT ||= setTimeout(() => { Net.send({ t: 'emo', L: pend }); pend = []; pendT = 0; }, 250); }
const mineEmo = sendEmo;
function emote(o) {
  if (!G || $('game').hidden) return; const p = G.pl.findIndex(x => x.id === o.who), a = seatEl(p); if (!a) return; const e = String(o.e || '');
  if (o.to != null) { const b = seatEl(G.pl.findIndex(x => x.id === o.to)); if (!b || !TH.includes(e)) return; SFX.pop(); fly(`<div style="font-size:44px">${e}</div>`, a, b, 620, 0, 720); return void setTimeout(() => { SFX.splat(); if (!calm) b.querySelector('.av').animate([{ transform: 'none' }, { transform: 'translateX(-9px) rotate(-14deg)' }, { transform: 'translateX(8px) rotate(12deg)' }, { transform: 'none' }], 380); pop(b, e === '🍅' ? '💥' : e, 1); }, 600); }
  if (EM.includes(e)) pop(a, e, 1); else if (PH.includes(e)) pop(a, e, 0); SFX.pop();
}
function pop(a, t, big, ms = 2300) { const old = document.querySelectorAll('.bub'); if (old.length > 36) old[0].remove(); const n = document.createElement('div'), r = a.getBoundingClientRect(); n.className = 'bub' + (big ? ' e' : ms > 3000 ? ' c' : ''); n.textContent = t; $('fx').append(n); const w = n.offsetWidth / 2 + 6; n.style.left = Math.min(innerWidth - w, Math.max(w, r.left + r.width / 2 + (Math.random() - .5) * (old.length ? 70 : 0))) + 'px'; n.style.top = Math.max(60, r.top + 8 - (old.length ? Math.random() * 60 : 0)) + 'px'; if (!calm) n.animate([{ opacity: 0, scale: .3 }, { opacity: 1, scale: 1.15, offset: .1 }, { opacity: 1, scale: 1, offset: .16 }, { opacity: 1, translate: '0 -34px', offset: .8 }, { opacity: 0, translate: '0 -70px' }], { duration: ms }); setTimeout(() => n.remove(), ms - 20); }
/* ── 채팅 ── */
let unread = 0;
const badge = () => document.querySelectorAll('.nw').forEach(b => { b.hidden = !unread; b.textContent = unread > 9 ? '9+' : unread; });
function chat(id, name, m) {
  m = String(m || '').trim().slice(0, 60); if (!m) return; const p = (G ? G.pl : lob.pl).find(x => x.id === id), l = $('log'), d = document.createElement('p'), b = document.createElement('b');
  b.textContent = p?.name || String(name || '친구').slice(0, 8); d.append(b, m); l.append(d); while (l.children.length > 100) l.firstChild.remove(); l.scrollTop = l.scrollHeight;
  if ($('csh').hidden) { unread++; badge(); } SFX.pop(); const s = G && !$('game').hidden && seatEl(G.pl.findIndex(x => x.id === id)); if (s) pop(s, m, 0, 4600);
}
$('cf').onsubmit = e => { e.preventDefault(); const m = $('ct').value.trim(); $('ct').value = ''; if (!m) return; chat(me, prof.name, m); Net.send({ t: 'chat', m, name: prof.name }); };
document.querySelectorAll('.cb').forEach(b => b.onclick = () => { $('esh').hidden = $('tsh').hidden = $('vsh').hidden = true; $('csh').hidden = !$('csh').hidden; unread = 0; badge(); if (!$('csh').hidden) { $('log').scrollTop = 1e6; $('ct').focus(); } });

/* ── 첫 화면과 대기실 ── */
const speeds = (el, c, set) => { // 프리셋 3개 + 블라인드 간격·액션 시간 직접 선택
  const row = (k, t, L, u) => `<span class="lab">${t}</span><div class="opt" role="group" aria-label="${t}">${L.map(v => `<button data-${k}="${v}" aria-pressed="${c()[k] === v}">${v}${u}</button>`).join('')}</div>`;
  el.innerHTML = `<div class="sp">${SPEED.map((s, i) => `<button data-p="${i}" aria-pressed="${c().min === s.min && c().sec === s.sec}"><b>${s.n}</b><small>${s.min}분 · ${s.sec}초</small></button>`).join('')}</div>` + row('min', '블라인드 업 간격', MINS, '분') + row('sec', '액션 제한 시간', SECS, '초');
  el.querySelectorAll('button').forEach(b => b.onclick = () => { const d = b.dataset, s = SPEED[d.p]; set(s ? { min: s.min, sec: s.sec } : d.min ? { min: +d.min } : { sec: +d.sec }); speeds(el, c, set); });
};
const setLob = x => { Object.assign(lob, x); Object.assign(conf, x); LS.set('conf', conf); push(); };
const avs = () => { $('avs').innerHTML = AV.map((_, i) => `<button aria-label="캐릭터 ${i + 1}" aria-pressed="${prof.av === i}">${face(i, prof.av === i ? 'win' : '')}</button>`).join(''); [...$('avs').children].forEach((b, i) => b.onclick = () => { prof.av = i; avs(); }); };
const saveProf = () => { prof.name = $('name').value.trim().slice(0, 8) || '나'; LS.set('prof', prof); LS.set('conf', conf); };
const BN = ['뻥카왕', '콜봇', '올인좌', '타짜곰', '쫄보', '포커페이스', '한방이'];
const addBot = () => { if (lob.pl.length >= E.MAX) return; const u = lob.pl.map(p => p.name), a = lob.pl.map(p => p.av); lob.pl.push({ id: 'b' + uid(6), bot: true, name: BN.find(n => !u.includes(n)) || '봇', av: [0, 1, 2, 3, 4, 5, 6, 7].find(i => !a.includes(i)) ?? 0 }); };
function reset() { tok++; $('log').textContent = ''; unread = 0; badge(); code = ''; host = solo = paused = false; HS = G = V = null; q = []; hole = spy = null; lastHost = 0; ep = 0; hostId = ''; bak = null; hostGone = legacy = leaving = false; resume = okAt = joinAt = 0; seen = {}; echoAt = 0; kicked.clear(); Net.close(); $('net').hidden = true; }
function lobby() {
  if (HS || G) return; scr('lobby'); $('inv').hidden = !online; $('url').value = url(); $('addb').hidden = $('start').hidden = $('lsp').hidden = !host; $('start').disabled = lob.pl.length < 2; $('addb').disabled = lob.pl.length >= E.MAX;
  $('pl').innerHTML = lob.pl.map((p, i) => `<li>${face(p.av)}<span>${esc(p.name)}</span><small>${i >= E.MAX ? '다음 판' : p.id === me ? '나' : p.bot ? '봇' : '입장'}</small>${host && p.id !== me ? `<button data-rm="${esc(p.id)}" aria-label="${esc(p.name)} 내보내기">✕</button>` : ''}</li>`).join('');
  $('pl').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { kicked.add(b.dataset.rm); lob.pl = lob.pl.filter(p => p.id !== b.dataset.rm); push(); lobby(); });
  $('ln').textContent = host ? '방장이 나가도 다음 사람이 이어받아서 게임이 계속돼요.' : lob.min ? `블라인드 ${lob.min}분마다 업 · 액션 ${lob.sec}초. 방장이 시작하면 바로 들어가요.` : '방에 들어가는 중…'; if (host) speeds($('sp2'), () => lob, setLob);
}
async function openNet() { try { await Net.open(code); } catch { $('net').hidden = false; $('net').textContent = '접속 모듈을 불러오지 못했어요. 새로고침해 주세요.'; } netUI(); }
function hostRoom(sv) {
  if (sv && sv.lob && !sv.lob.min) Object.assign(sv.lob, conf); code = sv?.code || uid(12); history.replaceState(null, '', '#' + code); lob = sv?.lob || { pl: [{ id: me, name: prof.name, av: prof.av }], ...conf };
  if (!sv) { host = true; ep = 1; hostId = me; hostAt = Date.now(); } // 내 방을 다시 열 때는 그사이 이어받은 방장이 있는지 먼저 확인한다
  else { const S = sv.S; ep = sv.ep || 1; resume = Date.now(); if (S && S.phase !== 'over') { bak = E.norm(S); lvEnd = Date.now() + S.start + (S.lvl + 1) * S.cfg.min * 60e3 - sv.at; } }
  openNet(); lobby();
}
function enter(h) { saveProf(); const sv = LS.get('host'); history.replaceState(null, '', '#' + h); if (sv?.code === h) return hostRoom(sv); code = h; host = false; lob = { pl: [] }; lobby(); openNet(); }
$('mk').onclick = () => { const h = location.hash.slice(1); if (h) enter(h); else { saveProf(); hostRoom(); } };
$('rl').onclick = e => { const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return; if (!$('name').value.trim()) { $('hn').textContent = '이름을 먼저 적어주세요.'; $('name').placeholder = '이름을 먼저 적어주세요'; return $('name').focus(); } enter(c); };
$('solo').onclick = () => { saveProf(); reset(); host = solo = true; lob = { pl: [{ id: me, name: prof.name, av: prof.av }], ...conf }; for (let i = 0; i < 4; i++) addBot(); startGame(); };
$('addb').onclick = () => { addBot(); push(); lobby(); }; $('start').onclick = startGame;
const copyUrl = async b => { const t = b.textContent; try { await navigator.clipboard.writeText(url()); b.textContent = '복사했어요'; } catch { b.textContent = '아래 주소를 길게 눌러 복사하세요'; } setTimeout(() => b.textContent = t, 1600); };
$('share').onclick = async () => { if (navigator.share) { try { return await navigator.share({ title: '친구들과 홀덤', text: '홀덤 한 판 붙자! 링크 누르면 바로 입장', url: url() }); } catch (e) { if (e.name === 'AbortError') return; } } copyUrl($('share')); };
$('url').onclick = e => e.target.select(); $('cp').onclick = e => copyUrl(e.target);
const goHome = () => { if (code) { Net.send({ t: 'bye' }); if (host && !lob.pl.some(p => !p.bot && p.id !== me)) Net.dir({ t: 'gone', c: code }); } leaving = true; if (host && !solo) LS.set('host', null); setTimeout(() => { reset(); if (location.hash) history.replaceState(null, '', location.pathname + location.search); home(); }, 120); };
$('leave').onclick = $('oh').onclick = $('quit').onclick = goHome; $('again').onclick = () => { $('over').hidden = true; startGame(); };
$('menu').onclick = () => { $('bl').textContent = E.LEVELS.map((l, i) => `${i + 1}: ${won(l[0])}/${won(l[1])}`).join('  ·  '); $('pz').hidden = !host; $('pz').textContent = paused ? '게임 이어하기' : '게임 멈추기'; $('cp').hidden = solo || !online; $('msh').hidden = false; };
$('pz').onclick = () => { pause(!paused); $('msh').hidden = true; }; const sn = () => { $('snd').textContent = mute || !vol ? '🔇' : vol < 40 ? '🔈' : '🔊'; $('vol').value = mute ? 0 : vol; $('vn').textContent = mute ? '꺼짐' : vol + '%'; $('mt').textContent = mute ? '소리 켜기' : '소리 끄기'; gain(); LS.set('mute', mute); LS.set('vol', vol); };
$('snd').onclick = () => $('vsh').hidden = !$('vsh').hidden; $('vol').oninput = e => { vol = +e.target.value; mute = !vol; sn(); }; $('vol').onchange = () => SFX.chip(); $('mt').onclick = () => { mute = !mute; if (!mute && !vol) vol = 70; sn(); SFX.chip(); }; sn();
$('em').innerHTML = EM.map(e => `<button>${e}</button>`).join(''); $('ph').innerHTML = PH.map(e => `<button>${e}</button>`).join(''); for (const b of [...$('em').children, ...$('ph').children]) b.onclick = () => { mineEmo({ e: b.textContent }); };
$('emo').onclick = () => { $('tsh').hidden = true; $('esh').hidden = !$('esh').hidden; }; let target = null; $('th').innerHTML = TH.map(e => `<button>${e}</button>`).join(''); for (const b of $('th').children) b.onclick = () => { mineEmo({ e: b.textContent, to: target }); };
$('seats').onclick = e => { const s = e.target.closest('.seat'); if (!s || my() < 0) return; const p = G.pl[+s.dataset.s]; target = p.id; $('tt').textContent = p.name + '에게 던지기'; $('esh').hidden = true; $('tsh').hidden = false; };
for (const s of document.querySelectorAll('.sheet,.pan')) s.addEventListener('click', e => { if ((e.target === s && s.id !== 'over') || e.target.dataset.x != null) s.hidden = true; });
function home() {
  scr('home'); $('name').value = prof.name === '나' ? '' : prof.name; avs(); speeds($('sp'), () => conf, x => Object.assign(conf, x)); const h = location.hash.slice(1), back = LS.get('host')?.code === h && h;
  $('spw').hidden = $('solo').hidden = !!h && online; $('mk').hidden = !online; $('mk').textContent = back ? '내 방 이어하기' : h ? '입장하기' : '친구 방 만들기'; if (!online) { $('solo').className = 'go'; $('hn').textContent = '여기서는 봇이랑만 칠 수 있어요. 친구 초대는 웹 주소로 올린 버전에서 돼요.'; } else { $('hn').textContent = h ? '이름만 적고 들어오면 돼요.' : '각자 1만 칩으로 시작해요. 2~8명까지 칠 수 있어요.'; rooms = {}; homeAt = Date.now(); Net.open('').catch(() => {}); roomList(); }
  $('rw').hidden = !online;
}
addEventListener('hashchange', () => { if (!code) home(); }); home();
}
