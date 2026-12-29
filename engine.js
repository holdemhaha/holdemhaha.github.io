/* 텍사스 홀덤 토너먼트 규칙 엔진 2~8명 (화면과 무관한 순수 로직)
   카드: 0..51, 숫자 = c>>2 (0=2 … 12=A), 무늬 = c&3 (0♣ 1♦ 2♥ 3♠) */
var E = (() => {
  const UNIT = 50, START = 10000, MAX = 8;
  const LEVELS = [[50,100,0],[100,200,0],[150,300,300],[200,400,400],[300,600,600],[400,800,800],
    [500,1000,1000],[600,1200,1200],[800,1600,1600],[1000,2000,2000],[1500,3000,3000],
    [2000,4000,4000],[3000,6000,6000],[4000,8000,8000],[5000,10000,10000]];
  const RN = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
  const CAT = ['하이카드','원페어','투페어','트리플','스트레이트','플러시','풀하우스','포카드','스트레이트 플러시'];

  const straight = m => {
    for (let h = 12; h >= 4; h--) if (((m >> (h - 4)) & 31) === 31) return h;
    return (m & 0x100f) === 0x100f ? 3 : -1;
  };
  const pack = (cat, k) => { let s = cat; for (let i = 0; i < 5; i++) s = s * 13 + (k[i] || 0); return s; };
  function score(cs) {
    const n = Array(13).fill(0), sm = [0,0,0,0], sc = [0,0,0,0]; let m = 0;
    for (const c of cs) { const r = c >> 2, s = c & 3; n[r]++; sm[s] |= 1 << r; sc[s]++; m |= 1 << r; }
    const fl = sc.findIndex(x => x >= 5);
    if (fl >= 0) { const h = straight(sm[fl]); if (h >= 0) return pack(8, [h]); }
    const q = [], t = [], p = [], hi = [];
    for (let r = 12; r >= 0; r--) { if (n[r]) hi.push(r); if (n[r] === 4) q.push(r); else if (n[r] === 3) t.push(r); else if (n[r] === 2) p.push(r); }
    const rest = (...x) => hi.filter(r => !x.includes(r));
    if (q.length) return pack(7, [q[0], rest(q[0])[0]]);
    if (t.length && (t.length > 1 || p.length)) return pack(6, [t[0], Math.max(t[1] ?? -1, p[0] ?? -1)]);
    if (fl >= 0) return pack(5, hi.filter(r => sm[fl] >> r & 1).slice(0, 5));
    const st = straight(m); if (st >= 0) return pack(4, [st]);
    if (t.length) return pack(3, [t[0], ...rest(t[0]).slice(0, 2)]);
    if (p.length > 1) return pack(2, [p[0], p[1], rest(p[0], p[1])[0]]);
    if (p.length) return pack(1, [p[0], ...rest(p[0]).slice(0, 3)]);
    return pack(0, hi.slice(0, 5));
  }
  const cat = s => Math.floor(s / 13 ** 5);
  function handName(s) {
    const k = cat(s), a = Math.floor(s / 13 ** 4) % 13, b = Math.floor(s / 13 ** 3) % 13;
    if (k === 8) return a === 12 ? '로열 플러시' : RN[a] + ' 스트레이트 플러시';
    if (k === 6) return `${RN[a]}·${RN[b]} 풀하우스`;
    if (k === 2) return `${RN[a]}·${RN[b]} 투페어`;
    if (k === 0) return RN[a] + ' 하이';
    return RN[a] + ' ' + CAT[k];
  }
  function best5(cs) {
    if (cs.length <= 5) return cs.slice();
    const goal = score(cs);
    const go = (i, pick) => {
      if (pick.length === 5) return score(pick) === goal ? pick : null;
      for (let j = i; j < cs.length; j++) { const r = go(j + 1, [...pick, cs[j]]); if (r) return r; }
      return null;
    };
    return go(0, []);
  }
  function rnd(n) { // 치우침 없는 난수
    const u = new Uint32Array(1), lim = Math.floor(2 ** 32 / n) * n;
    do crypto.getRandomValues(u); while (u[0] >= lim);
    return u[0] % n;
  }
  function shuffle() {
    const d = Array.from({ length: 52 }, (_, i) => i);
    for (let i = 51; i > 0; i--) { const j = rnd(i + 1); [d[i], d[j]] = [d[j], d[i]]; }
    return d;
  }
  function equity(holes, board, runs = 2500) { // 올인으로 패가 공개됐을 때의 승률(%)
    const used = new Set([...holes.flat(), ...board]), d = []; for (let i = 0; i < 52; i++) if (!used.has(i)) d.push(i);
    const need = 5 - board.length, w = holes.map(() => 0); let n = 0;
    const run = x => { const b = board.concat(x), s = holes.map(h => score(h.concat(b))), m = Math.max(...s), k = s.filter(y => y === m).length;
      n++; s.forEach((y, i) => { if (y === m) w[i] += 1 / k; }); };
    if (!need) run([]); else if (need === 1) d.forEach(x => run([x]));
    else for (let k = 0; k < runs; k++) { const x = []; while (x.length < need) { const c = d[Math.floor(Math.random() * d.length)]; if (!x.includes(c)) x.push(c); } run(x); }
    return w.map(x => Math.round(x / n * 100));
  }
  const copy = o => JSON.parse(JSON.stringify(o));
  const VK = ['phase','hand','btn','sb','bb','st','bets','pot','board','street','turn','rev','live','lvl','dealt','allin','place','open'];
  const view = S => { const v = {}; for (const k of VK) v[k] = S[k]; return copy(v); };
  const ev = (S, t, x) => S.ev.push({ t, ...x, v: view(S) });
  const next = (S, i, ok) => { const n = S.pl.length; for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (ok(j)) return j; } return -1; };
  const alive = S => S.st.map((x, i) => i).filter(i => S.st[i] > 0);
  const lives = S => S.live.map((x, i) => i).filter(i => S.live[i]);

  function newGame(pl, cfg, now) {
    const n = pl.length, d = shuffle(), z = v => Array(n).fill(v);
    const S = { g: now + '-' + rnd(1e6), v: 1, cfg: copy(cfg), start: now, pl: copy(pl), phase: 'draw', hand: 0,
      st: z(START), bets: z(0), put: z(0), live: z(false), rev: z(false), place: z(0), pot: 0, board: [], street: 0, turn: -1,
      btn: -1, sb: -1, bb: -1, lvl: 0, dealt: false, allin: false, hole: z(0).map(() => []), ev: [], rec: { big: 0, best: 0, who: -1 } };
    const c = d.slice(0, n); S.btn = c.indexOf(Math.max(...c)); // 하이카드로 첫 버튼 (동률이면 ♠>♥>♦>♣)
    ev(S, 'draw', { c }); return S;
  }
  function addPlayer(S0, p) { // 레이트 레지스트레이션
    const S = copy(S0); S.ev = []; S.v++; S.pl.push(copy(p));
    S.st.push(START); S.bets.push(0); S.put.push(0); S.live.push(false); S.rev.push(false); S.place.push(0); S.hole.push([]); return S;
  }
  const levelAt = (S, now) => Math.min(LEVELS.length - 1, Math.max(0, Math.floor((now - S.start) / (S.cfg.min * 60e3))));
  const begin = S0 => { const S = copy(S0); S.v++; S.ev = []; return S; };
  const pay = (S, p, n) => { S.st[p] -= n; S.bets[p] += n; S.put[p] += n; };

  function deal(S0, now) {
    const S = begin(S0), ok = i => S.st[i] > 0, n = S.pl.length, z = v => Array(n).fill(v), A = alive(S);
    const first = S.phase === 'draw';
    if (A.length === 2) { // 헤즈업: 버튼이 스몰블라인드
      S.bb = next(S, first ? S.btn : S.bb, ok); S.btn = S.sb = next(S, S.bb, ok);
    } else if (first || S.hu) { S.sb = next(S, S.btn, ok); S.bb = next(S, S.sb, ok); }
    else { const b = next(S, S.bb, ok); S.btn = S.sb; S.sb = S.bb; S.bb = b; } // 데드버튼: 빅블라인드는 건너뛰지 않는다
    S.hu = A.length === 2;
    const lv = levelAt(S, now), up = lv > S.lvl; S.lvl = lv; const [sb, bb, an] = LEVELS[lv], d = shuffle();
    Object.assign(S, { phase: 'bet', open: false, hand: S.hand + 1, bets: z(0), put: z(0), pot: 0, board: [], street: 0, turn: -1, rev: z(false),
      live: S.st.map(x => x > 0), dealt: false, allin: false, aggr: -1, acted: z(false), seen: z(0), minR: bb, cur: bb, dead: 0, st0: S.st.slice(), hole: z(0).map(() => []) });
    ev(S, 'hand', { up });
    if (ok(S.sb)) pay(S, S.sb, Math.min(sb, S.st[S.sb])); // 탈락한 자리면 데드 스몰
    pay(S, S.bb, Math.min(bb, S.st[S.bb]));
    const a = Math.min(an, S.st[S.bb]); S.st[S.bb] -= a; S.pot += a; S.dead = a; // 빅블라인드 앤티 (블라인드 우선)
    ev(S, 'post', { ante: a });
    const from = S.hu ? S.btn : S.btn;
    for (let r = 0; r < 2; r++) for (let k = 1; k <= n; k++) { const j = (from + k) % n; if (S.live[j]) S.hole[j].push(d.pop()); }
    S.deck = d; S.dealt = true; ev(S, 'deal');
    go(S, S.bb); return S;
  }
  const others = (S, p) => lives(S).filter(i => i !== p);
  const need = (S, p) => others(S, p).some(i => S.st[i] > 0) ? S.cur : Math.max(0, ...others(S, p).map(i => S.bets[i])); // 맞춰야 할 금액
  const needs = (S, p) => S.live[p] && S.st[p] > 0 && lives(S).length > 1 &&
    (S.bets[p] < need(S, p) || (!S.acted[p] && others(S, p).some(i => S.st[i] > 0)));
  function legal(S, p) {
    const to = need(S, p), call = Math.min(Math.max(0, to - S.bets[p]), S.st[p]), max = S.bets[p] + S.st[p];
    const open = !S.acted[p] || S.cur - S.seen[p] >= S.minR; // 풀레이즈에 못 미친 올인은 액션을 다시 열지 않는다
    return { call, bet: S.cur === 0, max, min: Math.min(max, S.cur + S.minR), raise: open && max > S.cur && S.st[p] > call && others(S, p).some(i => S.st[i] > 0),
      pot: S.pot + S.bets.reduce((a, b) => a + b, 0) + call, cur: S.cur };
  }
  function act(S0, p, k, to) {
    if (S0.phase !== 'bet' || S0.turn !== p) return null;
    const L = legal(S0, p), S = begin(S0); let kind = k, amt = 0;
    if (k === 'fold') S.live[p] = false;
    else if (k === 'call') { amt = L.call; pay(S, p, amt); kind = !amt ? 'check' : S.st[p] ? 'call' : 'allin'; amt = S.bets[p]; }
    else if (k === 'raise') {
      to = +to; if (!L.raise || !(to > 0)) return null;
      to = to >= L.max ? L.max : Math.min(L.max, Math.max(L.min, Math.round(to / UNIT) * UNIT));
      const size = to - S.cur; pay(S, p, to - S.bets[p]); amt = to; S.aggr = p; S.cur = to;
      if (size >= S.minR) S.minR = size;
      kind = !S.st[p] ? 'allin' : L.bet ? 'bet' : 'raise';
    } else return null;
    S.acted[p] = true; S.seen[p] = S.cur; S.turn = -1;
    ev(S, 'act', { p, k: kind, amt }); go(S, p); return S;
  }
  function go(S, from) {
    const p = next(S, from, i => needs(S, i));
    if (p >= 0) { S.turn = p; return ev(S, 'turn'); }
    close(S);
  }
  function close(S) {
    const o = S.bets.map((b, i) => i).sort((a, b) => S.bets[b] - S.bets[a]), x = S.bets[o[0]] - S.bets[o[1]];
    if (x > 0) { S.bets[o[0]] -= x; S.put[o[0]] -= x; S.st[o[0]] += x; ev(S, 'back', { p: o[0], amt: x }); } // 콜 안 된 금액 반환
    const sum = S.bets.reduce((a, b) => a + b, 0);
    if (sum) { S.pot += sum; S.bets.fill(0); ev(S, 'collect'); }
    const L = lives(S); if (L.length === 1) return award(S, null);
    if (!S.allin && L.filter(i => S.st[i] > 0).length < 2) { S.allin = true; L.forEach(i => S.rev[i] = true); ev(S, 'reveal'); }
    if (S.street === 3) return showdown(S, L);
    S.street++; S.deck.pop(); for (let i = S.street === 1 ? 3 : 1; i--;) S.board.push(S.deck.pop()); // 번 카드 후 오픈
    S.acted.fill(false); S.seen.fill(0); S.cur = 0; S.minR = LEVELS[S.lvl][1]; S.aggr = -1; ev(S, 'street');
    S.allin ? close(S) : go(S, S.btn);
  }
  function showdown(S, L) {
    const sc = S.pl.map((_, i) => S.live[i] ? score(S.hole[i].concat(S.board)) : -1);
    if (!S.allin) {
      const f = S.aggr >= 0 && S.live[S.aggr] ? S.aggr : next(S, S.btn, i => S.live[i]), any = L.some(i => !S.st[i]); let top = -1;
      for (let k = 0, i = f; k < L.length; k++, i = next(S, i, j => S.live[j])) { // 마지막 공격자부터 시계방향, 지는 패는 머크
        const sh = any || sc[i] >= top; top = Math.max(top, sc[i]); if (sh) S.rev[i] = true;
        ev(S, sh ? 'show' : 'muck', { p: i, name: sh ? handName(sc[i]) : '' });
      }
    }
    award(S, sc);
  }
  function pots(S) { // 메인팟 + 사이드팟
    const L = lives(S), lv = [...new Set(L.map(i => S.put[i]))].sort((a, b) => a - b), out = []; let prev = 0;
    for (const x of lv) {
      const amt = S.put.reduce((a, q) => a + Math.max(0, Math.min(q, x) - prev), 0), el = L.filter(i => S.put[i] >= x), z = out[out.length - 1];
      if (z && z.el.length === el.length) z.amt += amt; else out.push({ amt, el }); prev = x;
    }
    out[0].amt += S.dead; out[out.length - 1].amt += S.pot - out.reduce((a, p) => a + p.amt, 0); return out;
  }
  function award(S, sc) {
    const P = pots(S), all = S.pot; S.turn = -1;
    if (all > S.rec.big) S.rec.big = all;
    for (let q = P.length - 1; q >= 0; q--) {
      const { amt, el } = P[q], m = sc ? Math.max(...el.map(i => sc[i])) : 0, w = sc ? el.filter(i => sc[i] === m) : el;
      const each = Math.floor(amt / w.length / UNIT) * UNIT, got = {}; let odd = amt - each * w.length;
      for (let i = next(S, S.btn, j => w.includes(j)), k = 0; k < w.length; k++, i = next(S, i, j => w.includes(j))) { // 홀수칩: 버튼 왼쪽부터
        const u = Math.min(odd, UNIT); odd -= u; got[i] = each + u; S.st[i] += each + u;
      }
      S.pot -= amt; if (sc && m > S.rec.best) { S.rec.best = m; S.rec.who = w[0]; }
      ev(S, 'win', { w, got, amt, side: q, n: P.length, name: sc ? handName(m) : '', cat: sc ? cat(m) : -1, hit: sc ? [...new Set(w.flatMap(i => best5(S.hole[i].concat(S.board))))] : [] });
    }
    S.open = true; S.rev = S.hole.map(x => x.length > 0); // 핸드가 끝나면 폴드한 사람까지 모두 공개
    ev(S, 'open', { names: S.hole.map(x => x.length && S.board.length ? handName(score(x.concat(S.board))) : '') });
    const A = alive(S), bust = S.st.map((x, i) => i).filter(i => !S.st[i] && !S.place[i]).sort((a, b) => S.st0[b] - S.st0[a]);
    bust.forEach((i, k) => S.place[i] = A.length + 1 + k); // 동시 탈락은 시작 칩이 많은 쪽이 상위
    S.phase = A.length > 1 ? 'done' : 'over'; if (A.length === 1) S.place[A[0]] = 1;
    ev(S, 'end', { bust });
  }
  function show(S0, p) { if (!['done', 'over'].includes(S0.phase) || !S0.hole[p] || !S0.hole[p].length || S0.rev[p]) return null; const S = begin(S0); S.rev[p] = true; ev(S, 'peek', { p }); return S; }
  function bot(S, p) { // 간단한 봇: 몬테카를로 승률 + 팟오즈 + 가끔 블러프
    const L = legal(S, p), o = others(S, p).length, used = new Set([...S.hole[p], ...S.board]), d = []; for (let i = 0; i < 52; i++) if (!used.has(i)) d.push(i);
    let w = 0; const N = 160, nb = 5 - S.board.length, r = Math.random();
    for (let k = 0; k < N; k++) {
      for (let j = 0; j < nb + 2 * o; j++) { const t = j + Math.floor(Math.random() * (d.length - j)); [d[j], d[t]] = [d[t], d[j]]; }
      const b = S.board.concat(d.slice(0, nb)), me = score(S.hole[p].concat(b)); let win = 1;
      for (let j = 0; j < o; j++) if (score(d.slice(nb + 2 * j, nb + 2 * j + 2).concat(b)) > me) { win = 0; break; }
      w += win;
    }
    const e = w / N * (o + 1), odds = L.call / (L.pot || 1), q = w / N, bb = LEVELS[S.lvl][1], short = S.st[p] < bb * 10;
    const size = f => ['raise', S.street ? L.cur + Math.max(bb, L.pot * f) : Math.max(L.min, bb * (2 + Math.floor(Math.random() * 2)))];
    if (L.raise && short && e > 1.35 && S.street === 0) return ['raise', L.max];
    if (L.raise && (e > 1.5 && r < .7 || r < .06)) return e > 1.75 && r < .12 ? ['raise', L.max] : size(.4 + r * .5);
    if (!L.call) return ['call'];
    const risky = L.call > S.st[p] * .4;
    return q > odds + (risky ? .12 : .02) ? ['call'] : ['fold'];
  }
  return { UNIT, START, MAX, LEVELS, RN, CAT, score, cat, handName, best5, equity, newGame, addPlayer, deal, act, legal, levelAt, show, bot, pots };
})();
if (typeof module !== 'undefined') module.exports = E;
