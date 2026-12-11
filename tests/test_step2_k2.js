// K2 — 쿠팡 Step 2(3개 매장 순차 수집) 흐름 시험 (2026-12-11 리뷰 수집 개선 회차 · 안 1 · 큰 시험)
// 실행(저장소 맨 위에서): node tests/test_step2_k2.js [SKILL.md]
// SKILL.md 의 Step 2 블록을 글자 그대로 가짜 fetch(가짜 서버) + 가상 시계(setTimeout · Date)로 돌린다. CONC 4(지금 값)와
// CONC 2(그 줄만 바꾼 것 — 되돌릴 문턱의 값) 두 번씩. 갈래:
//   ① 정상 3매장  ② 앞쪽 쪽 첫 시도만 50001 → 회복  ③ 떠 있는 요청 전부가 1초 뒤까지 50001 → CONC 2 ok(재시도 4) · CONC 4 ok:false
//   ④ 수집 도중 401  ⑤ 병렬 응답의 틀린 total 무시  ⑥ 쪽 밀림(앞쪽 새 리뷰 · 앞쪽 삭제) + 응답 순서 뒤바뀜(무작위 지연, 씨앗 고정)
//      → ok:true 면 수집 집합 ⊇ page 1 시점 서버 집합(빠진 것이 있으면 반드시 ok:false). 중간 삽입(재노출)은 이월 5 라 뺀다.
// 완료 기준 11(Step 2 블록 diff = CONC 한 줄 · 재시도 1초/3초·매장당 6 그대로) · 12(total 은 page 1 단독 응답에서만 · ok ⇒ 집합 일치).
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const SKILL = process.argv[2] || path.join(__dirname, '..', 'SKILL.md');
const OLD_STEP2 = fs.readFileSync(path.join(__dirname, 'fixtures', 'step2_main_03b6656.js'), 'utf8');   // main 03b6656(md5 c7c9aedf…)
let pass = 0, fail = 0; const failures = [];
function check(name, cond, detail) {
  if (cond) pass++; else { fail++; failures.push(name + (detail ? ' — ' + detail : '')); console.log(`FAIL ${name}${detail ? ' — ' + detail : ''}`); }
}

const md = fs.readFileSync(SKILL, 'utf8').replace(/\r\n/g, '\n');
function stepBlock(s) { const i = s.indexOf('## Step 2:'); const re = /```javascript\n([\s\S]*?)```/g; re.lastIndex = i; return re.exec(s)[1]; }
const S2 = stepBlock(md);
const CONC_LINE = /^  const CONC = (\d+);.*$/m;
const withConc = n => S2.replace(CONC_LINE, m => m.replace(/= \d+;/, `= ${n};`));

// ---------- 완료 기준 11: Step 2 블록 diff = CONC 한 줄 ----------
{
  const a = OLD_STEP2.split('\n'), b = S2.split('\n');
  const diff = a.length === b.length ? a.map((x, i) => [i, x, b[i]]).filter(([, x, y]) => x !== y) : null;
  check('Step 2 블록 줄 수 같음', diff !== null, `${a.length} vs ${b.length}`);
  check('Step 2 블록 diff = CONC 한 줄', diff && diff.length === 1 && /const CONC = 2;/.test(diff[0][1]) && /const CONC = 4;/.test(diff[0][2]),
    diff && JSON.stringify(diff.map(d => d[0] + 1)));
  check('재시도 줄 그대로(1초/3초 · 매장당 6 · 5xxxx)', /const API_RETRY_WAIT = \[1000, 3000\];/.test(S2) && /const API_RETRY_BUDGET = 6;/.test(S2) && /const API_RETRY = \/\^5\\d\{4\}\$\/;/.test(S2));
  check('CONC 지금 값 4', (S2.match(CONC_LINE) || [])[1] === '4');
}

// ---------- 가짜 서버 + 가상 시계 ----------
const STORES = { '780573': 53, '782948': 87, '987605': 40 };   // 매장별 리뷰 수(쪽 11 · 18 · 8)
function lcg(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
function mkItems(storeId, n, from = 0) {
  return Array.from({ length: n }, (_, i) => { const k = from + i; const rating = k % 7 === 3 ? 1 + (k % 3) : 5;
    return { orderReviewId: `${storeId}-${k}`, abbrOrderId: `O${storeId}${k}`, rating, createdAt: '2026-12-01T10:00:00',
      comment: `리뷰 ${k}`, orderInfo: [{ dishName: '메뉴' }] }; });
}

async function runStep2(code, opts = {}) {
  const now = { t: 0 }; const timers = []; let seq = 0;
  const setT = (fn, ms) => { const id = ++seq; timers.push({ id, at: now.t + Math.max(0, ms || 0), fn }); return id; };
  const clearT = id => { const i = timers.findIndex(x => x.id === id); if (i >= 0) timers.splice(i, 1); };
  const server = {}; for (const [id, n] of Object.entries(STORES)) server[id] = mkItems(id, n);
  const p1Snapshot = {};   // page 1 응답 시점의 서버 집합 — total 이 가리키는 집합
  const reqLog = []; const rnd = lcg(opts.seed || 1);
  const ctx = { console, AbortController, DOMException, setTimeout: setT, clearTimeout: clearT, __API__: '/api/v1/merchant/reviews/search' };
  ctx.fetch = (url, o) => {
    const u = new URL('http://x' + url); const sid = u.searchParams.get('storeId'), p = +u.searchParams.get('page');
    const attempt = reqLog.filter(r => r.sid === sid && r.p === p).length + 1;
    const sentAt = now.t; reqLog.push({ sid, p, attempt, sentAt });
    if (opts.onRequest) opts.onRequest({ sid, p, attempt, sentAt, server, now });
    const lat = opts.latency ? opts.latency(rnd, sid, p) : 400;
    return new Promise((res, rej) => {
      if (o && o.signal) o.signal.addEventListener('abort', () => rej(new DOMException('aborted', 'AbortError')));
      setT(() => {
        const items = server[sid];
        let body;
        const fx = opts.fault ? opts.fault({ sid, p, attempt, sentAt, now: now.t }) : null;
        if (fx === 401) return res({ status: 401, ok: false, json: async () => ({}) });
        if (fx === '50001') body = { code: '50001', data: null, error: { message: '외부 API 호출을 실패하였습니다.' } };
        else {
          const total = (opts.wrongTotal && p >= 2) ? 45 : items.length;
          body = { code: 'SUCCESS', data: { content: items.slice(5 * (p - 1), 5 * p).map(x => ({ ...x })), total }, error: null };
          if (p === 1 && !p1Snapshot[sid]) p1Snapshot[sid] = new Set(items.map(x => x.orderReviewId));
        }
        res({ status: 200, ok: true, json: async () => JSON.parse(JSON.stringify(body)) });
      }, lat);
    });
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(`(() => { const R = Date; const N = () => ${Date.UTC(2026, 11, 11, 4, 0, 0)} + __now.t;
    class D extends R { constructor(...a) { if (a.length) super(...a); else super(N()); } static now() { return N(); } }
    globalThis.Date = D; })()`, Object.assign(ctx, { __now: now }));
  vm.runInContext(code, ctx);
  const drain = async () => { for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r)); };
  let steps = 0;
  for (;;) {
    await drain();
    if (ctx._res || ctx._err) break;
    if (!timers.length) break;
    timers.sort((a, b) => a.at - b.at || a.id - b.id);
    const t = timers.shift(); now.t = t.at; t.fn();
    if (++steps > 200000) throw new Error('너무 많은 걸음');
  }
  return { res: ctx._res, err: ctx._err, log: ctx._log, reqLog, p1Snapshot, server, ms: now.t };
}
const byName = (res, i) => res[i];
const ids = s => (s.lowScore || []).map(x => x.orderNo);

(async () => {
  const results = {};
  for (const conc of [2, 4]) {
    const code = withConc(conc);
    const T = s => `CONC ${conc} ${s}`;

    // ① 정상
    const r1 = await runStep2(code);
    results[conc] = r1;
    check(T('① 끝남'), r1.res && !r1.err, r1.err);
    if (r1.res) {
      check(T('① ok 3/3'), r1.res.every(s => s.ok), JSON.stringify(r1.res.map(s => [s.ok, s.reason])));
      check(T('① 수집 = 전체'), r1.res.every((s, i) => s.collected === s.apiTotal && s.apiTotal === Object.values(STORES)[i]));
      check(T('① warn 없음'), r1.res.every(s => s.warn === ''));
      check(T('① 저점수 = 서버 저점수'), r1.res.every((s, i) => { const sid = Object.keys(STORES)[i];
        const want = r1.server[sid].filter(x => x.rating <= 3).map(x => x.abbrOrderId).sort().join(); return ids(s).slice().sort().join() === want; }));
      const maxInFlight = (() => { let m = 0; const ev = []; for (const q of r1.reqLog) ev.push([q.sentAt, 1], [q.sentAt + 400, -1]);
        ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]); let c = 0; for (const [, d] of ev) { c += d; m = Math.max(m, c); } return m; })();
      check(T('① 동시 요청 최대 = CONC'), maxInFlight === conc, String(maxInFlight));
      check(T('① page 1 은 단독(그 매장의 첫 요청이 끝난 뒤 나머지)'), Object.keys(STORES).every(sid => {
        const q = r1.reqLog.filter(x => x.sid === sid); return q[0].p === 1 && q.slice(1).every(x => x.sentAt >= q[0].sentAt + 400); }));
    }

    // ② 앞쪽 쪽 첫 시도만 50001
    const r2 = await runStep2(code, { fault: ({ sid, p, attempt }) => (sid === '780573' && p <= 2 && attempt === 1 ? '50001' : null) });
    check(T('② ok 3/3'), r2.res && r2.res.every(s => s.ok), r2.res && JSON.stringify(r2.res.map(s => [s.ok, s.reason])));
    check(T('② 김치찜 warn 재시도 2회'), r2.res && /서버 일시 오류 재시도 2회/.test(r2.res[0].warn), r2.res && r2.res[0].warn);
    check(T('② 다시 부름 1초 뒤'), r2.reqLog.filter(q => q.sid === '780573' && q.attempt === 2).every(q => {
      const a1 = r2.reqLog.find(x => x.sid === q.sid && x.p === q.p && x.attempt === 1); return q.sentAt - a1.sentAt === 1400; }));

    // ③ 떠 있는 요청 전부가 1초 뒤까지 50001(김치찜 · 병렬 구간 시작부터 1.5초)
    let tpar = null;
    const r3 = await runStep2(code, { fault: ({ sid, p, sentAt }) => {
      if (sid !== '780573' || p < 2) return null;
      if (tpar === null) tpar = sentAt;
      return sentAt < tpar + 1500 ? '50001' : null; } });
    const k3 = r3.res && r3.res[0];
    if (conc === 2) {
      check(T('③ 김치찜 ok(재시도 4)'), k3 && k3.ok && /재시도 4회/.test(k3.warn), k3 && JSON.stringify([k3.ok, k3.reason, k3.warn]));
    } else {
      check(T('③ 김치찜 ok:false 페이지 실패(재시도 총량 6 < 4 × 2)'), k3 && !k3.ok && /^페이지 실패 p/.test(k3.reason) && /API 오류 50001/.test(k3.reason),
        k3 && JSON.stringify([k3.ok, k3.reason]));
    }
    check(T('③ 다른 매장 ok'), r3.res && r3.res[1].ok && r3.res[2].ok);
    check(T('③ 김치찜 재시도 ≤ 6'), r3.reqLog.filter(q => q.sid === '780573' && q.attempt > 1).length <= 6);

    // ④ 수집 도중 401(참 제육 p5)
    const r4 = await runStep2(code, { fault: ({ sid, p }) => (sid === '782948' && p === 5 ? 401 : null) });
    check(T('④ 참 제육 ok:false 인증만료'), r4.res && !r4.res[1].ok && r4.res[1].authExpired && /인증만료\(401\)/.test(r4.res[1].reason),
      r4.res && JSON.stringify([r4.res[1].ok, r4.res[1].reason]));
    check(T('④ 김치찜·곱도리 ok'), r4.res && r4.res[0].ok && r4.res[2].ok);
    check(T('④ 401 뒤 새 쪽을 거의 안 부름'), (() => { const q = r4.reqLog.filter(x => x.sid === '782948');
      const t401 = q.find(x => x.p === 5).sentAt + 400; return q.filter(x => x.sentAt > t401).length === 0; })());

    // ⑤ 병렬 응답의 틀린 total(45) 무시
    const r5 = await runStep2(code, { wrongTotal: true });
    check(T('⑤ ok 3/3 · total 은 page 1 값'), r5.res && r5.res.every((s, i) => s.ok && s.apiTotal === Object.values(STORES)[i]),
      r5.res && JSON.stringify(r5.res.map(s => [s.ok, s.apiTotal, s.reason])));

    // ⑥ 쪽 밀림 + 응답 순서 뒤바뀜 — 씨앗 30개
    let okN = 0, failN = 0, viol = 0, dupLow = 0, firedN = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const target = Object.keys(STORES)[seed % 3]; const kind = seed % 2 ? 'insert' : 'delete';
      let fired = false; const atReq = 2 + (seed % 6); const r6counter = {};
      const r6 = await runStep2(code, { seed, latency: (rnd) => 50 + Math.floor(rnd() * 1450),
        onRequest: ({ sid, server }) => {
          if (fired || sid !== target) return;
          const n = r6counter[sid] = (r6counter[sid] || 0) + 1;
          if (n < atReq) return;
          fired = true;
          if (kind === 'insert') server[sid].unshift(...mkItems(sid, 1, 9000 + seed));
          else server[sid].splice(0, 1);
        } });
      if (fired) firedN++;
      if (!r6.res) { viol++; continue; }
      r6.res.forEach((s, i) => {
        const sid = Object.keys(STORES)[i];
        const lowIds = ids(s); if (new Set(lowIds).size !== lowIds.length) dupLow++;
        if (!s.ok) { failN++; return; }
        okN++;
        const snap = r6.p1Snapshot[sid];
        const wantLow = [...snap].map(k => r6.server[sid].concat(mkItems(sid, STORES[sid])).find(x => x.orderReviewId === k))
          .filter(x => x && x.rating <= 3).map(x => x.abbrOrderId);
        if (!wantLow.every(o => lowIds.includes(o))) viol++;
        if (s.collected < snap.size) viol++;
      });
    }
    check(T('⑥ ok:true 면 page 1 시점 집합의 저점수를 다 가짐(빠짐 = ok:false)'), viol === 0, `위반 ${viol}`);
    check(T('⑥ 저점수 중복 0'), dupLow === 0, String(dupLow));
    check(T('⑥ 밀림이 30회 모두 일어남'), firedN === 30, String(firedN));
    check(T('⑥ 밀림이 실제로 ok:false 를 낸 회차가 있음(시험이 살아 있음)'), failN > 0, `ok ${okN} · false ${failN}`);
    console.log(`  ${T('⑥')} 매장 결과 ok ${okN} · ok:false ${failN}`);
  }
  // CONC 2 ↔ 4 결과 집합 같음
  if (results[2] && results[4] && results[2].res && results[4].res) {
    check('① CONC 2 ↔ 4 저점수 집합 같음', results[2].res.every((s, i) => ids(s).join() === ids(results[4].res[i]).join()));
    check('① CONC 4 가 더 빠름(가상 시계)', results[4].ms < results[2].ms, `${results[4].ms} vs ${results[2].ms}`);
    console.log(`  가상 시계: CONC 2 ${results[2].ms}ms · CONC 4 ${results[4].ms}ms`);
  }
  console.log(`K2 PASS ${pass} / FAIL ${fail}`);
  if (fail) { console.log(failures.join('\n')); process.exit(1); }
})();
