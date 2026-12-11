// K3 — 쿠팡 Step 1(탭 열기 + 로그인 확인) 시험 (2026-12-11 리뷰 수집 개선 회차 · 계산)
// 실행(저장소 맨 위에서): node tests/test_step1_k3.js [SKILL.md]
// 2026-10-20 T1(step1_test.js, PASS 277)에서 로그인 판정만 남긴 것 — 워밍업(warm · 날짜 식) 시험은 걷어냈다.
// 완료 기준 10: Step 1 은 로그인 확인만 — st 는 HTTP 상태만 · 15초 제한 유지 · warm 없음.
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const SKILL = process.argv[2] || path.join(__dirname, '..', 'SKILL.md');
let pass = 0, fail = 0; const failures = [];
function check(name, cond, detail) {
  if (cond) pass++; else { fail++; failures.push(name + (detail ? ' — ' + detail : '')); }
  if (!cond) console.log(`FAIL ${name}${detail ? ' — ' + detail : ''}`);
}

const md = fs.readFileSync(SKILL, 'utf8').replace(/\r\n/g, '\n');
function blocks(s) { const re = /```([a-z]*)\n([\s\S]*?)```/g; const r = []; let m; while ((m = re.exec(s))) r.push({ lang: m[1], code: m[2], at: m.index }); return r; }
function sectionBlock(s, heading) { const i = s.indexOf(heading); if (i < 0) throw new Error('no heading ' + heading); return blocks(s).find(b => b.at > i && b.lang === 'javascript'); }
const s1 = sectionBlock(md, '## Step 1:').code;
function wrapStep1(code) {
  const k = code.lastIndexOf('\nJSON.stringify(');
  if (k < 0) throw new Error('Step 1 마지막 식(JSON.stringify) 없음');
  return `(async () => {\n${code.slice(0, k)}\nreturn ${code.slice(k + 1)};\n})()`;
}

function makeClock() {
  const timers = new Map(); let id = 0;
  return { timers, setTimeout: (fn, ms) => { const k = ++id; timers.set(k, { fn, ms }); return k; },
    clearTimeout: k => { timers.delete(k); }, fire(ms) { for (const [k, t] of [...timers]) if (ms == null || t.ms === ms) { timers.delete(k); t.fn(); } } };
}
const tick = (n = 20) => new Promise(r => { let i = 0; const f = () => (++i >= n ? r() : setImmediate(f)); f(); });
const PAGES = {
  in: { location: { host: 'store.coupangeats.com', pathname: '/merchant/management/reviews/780573' }, pw: false, text: '리뷰 관리\n김치찜의 정석\n' + '리뷰 '.repeat(60) },
  out: { location: { host: 'store.coupangeats.com', pathname: '/merchant/login' }, pw: true, text: '쿠팡이츠 스토어 로그인\n아이디\n비밀번호' },
};
function makeCtx(page, fetchImpl, clock) {
  const ctx = { fetch: fetchImpl, location: page.location, console,
    document: { querySelector: sel => (sel === 'input[type=password]' && page.pw ? {} : null), body: { innerText: page.text } },
    AbortController, DOMException, setTimeout: clock.setTimeout, clearTimeout: clock.clearTimeout };
  ctx.window = ctx; vm.createContext(ctx); return ctx;
}
// 본문을 읽으면 표시가 남는 가짜 응답 — Step 1 은 본문을 읽지 않아야 한다(warm 걷어냄)
function resp(status, bodyText) {
  return async () => { const r = new Response(bodyText, { status }); r._read = false;
    const j = r.json.bind(r), t = r.text.bind(r); r.json = () => { r._read = true; return j(); }; r.text = () => { r._read = true; return t(); }; return r; };
}
const SC = {
  '401 HTML': [401, '<html>401</html>'], '403 HTML': [403, '<html>403</html>'], '403 빈': [403, ''], '500': [500, 'x'],
  '200+SUCCESS': [200, JSON.stringify({ code: 'SUCCESS', data: { content: [], total: 1 } })],
  '200+50001': [200, JSON.stringify({ code: '50001', error: { message: '외부 API 호출을 실패하였습니다.' } })],
  '200+10007': [200, JSON.stringify({ code: '10007' })], '200 비JSON': [200, '<html>login</html>'],
};
const decide = r => {   // SKILL Step 1 중단 조건 그대로
  if (typeof r !== 'string') return 'NO_RESULT';
  if (r.startsWith('[BLOCKED:')) return 'STOP';
  const o = JSON.parse(r);
  return (o.isLogin || o.hasPw || o.st === 'STATUS:401') ? 'STOP' : 'GO';
};
async function run(page, fetchFn, fireAt) {
  const clock = makeClock(); const calls = [];
  const f = (url, opt) => { calls.push({ url, opt }); return fetchFn(url, opt); };
  const ctx = makeCtx(page, f, clock);
  let res = null, err = null, done = false;
  vm.runInContext(wrapStep1(s1), ctx).then(v => { res = v; done = true; }, e => { err = e; done = true; });
  await tick();
  const pendingBefore = !done;
  if (fireAt != null && !done) { clock.fire(fireAt); await tick(); }
  return { res, err, done, pendingBefore, calls, clock };
}

(async () => {
  // 글 — warm · 날짜 식이 없다
  check('Step 1 에 warm 없음', !/warm/.test(s1));
  check('Step 1 에 날짜 식 없음', !/monthsBack|startDate|endDate/.test(s1));
  check('Step 1 에 15초 AbortController', /setTimeout\(\(\) => ac\.abort\(\), 15000\)/.test(s1) && /signal: ac\.signal/.test(s1));
  check('Step 1 st = STATUS:+status(본문 안 읽음)', /\.then\(r => 'STATUS:' \+ r\.status\)/.test(s1));
  check('Step 1 블록 컴파일', (() => { try { new vm.Script(wrapStep1(s1)); return true; } catch (e) { return false; } })());

  for (const [name, [status, body]] of Object.entries(SC)) {
    for (const pg of ['in', 'out']) {
      let r0; const fn = async (u, o) => (r0 = await resp(status, body)(u, o));
      const r = await run(PAGES[pg], fn);
      const tag = `${name} × ${pg}`;
      check(`${tag} 끝남`, r.done && !r.err, String(r.err));
      if (!r.res) continue;
      const o = JSON.parse(r.res);
      check(`${tag} st`, o.st === 'STATUS:' + status, o.st);
      check(`${tag} 키 = st·path·isLogin·hasPw·preview`, JSON.stringify(Object.keys(o)) === '["st","path","isLogin","hasPw","preview"]', Object.keys(o).join(','));
      check(`${tag} 판정`, decide(r.res) === ((pg === 'out' || status === 401) ? 'STOP' : 'GO'), decide(r.res));
      check(`${tag} 본문 안 읽음`, r0 && r0._read === false);
      check(`${tag} URL`, r.calls.length === 1 && r.calls[0].url === '/api/v1/merchant/reviews/search?storeId=780573&page=1&size=5', r.calls[0] && r.calls[0].url);
      check(`${tag} 반환에 URL 쿼리 없음`, !/[?&]\w+=/.test(r.res));
      check(`${tag} 타이머 정리`, r.clock.timers.size === 0, String(r.clock.timers.size));
      check(`${tag} 1,000자 이하`, r.res.length <= 1000, String(r.res.length));
    }
  }
  // 네트워크 오류
  {
    const r = await run(PAGES.in, async () => { throw new TypeError('Failed to fetch'); });
    check('네트워크 오류 → FETCH_ERROR', r.res && JSON.parse(r.res).st === 'FETCH_ERROR:Failed to fetch' && decide(r.res) === 'GO', r.res);
  }
  // 무응답 → 15초에 끊김
  {
    const hang = (url, opt) => new Promise((_, rej) => opt.signal.addEventListener('abort', () => rej(new DOMException('aborted', 'AbortError'))));
    const r = await run(PAGES.in, hang, 15000);
    check('무응답: 15초 전엔 안 끝남', r.pendingBefore);
    check('무응답: 15초에 FETCH_ERROR:TIMEOUT(15000ms)', r.res && JSON.parse(r.res).st === 'FETCH_ERROR:TIMEOUT(15000ms)', r.res);
    check('무응답: 타이머 하나·정리됨', r.clock.timers.size === 0);
    const r2 = await run(PAGES.out, hang, 15000);
    check('무응답 × 로그인 화면 → STOP', decide(r2.res) === 'STOP');
  }
  // 변이 — 시험이 잡는가
  {
    const mutants = {
      'M1 warm 되살림(본문 읽기)': s1.replace(".then(r => 'STATUS:' + r.status)", ".then(async r => { try { await r.json(); } catch (e) {} return 'STATUS:' + r.status; })"),
      'M2 15초 제한 뺌': s1.replace(', signal: ac.signal', ''),
      'M3 URL 에 6개월 조건': s1.replace("'?storeId=780573&page=1&size=5'", "'?storeId=780573&page=1&statusType=EXPOSE&size=5'"),
    };
    for (const [name, code] of Object.entries(mutants)) {
      if (code === s1) { check(name + ' 변이 만들어짐', false); continue; }
      let caught = false;
      if (name.startsWith('M1')) { let r0; const r = await (async () => { const clock = makeClock(); const ctx = makeCtx(PAGES.in, async (u, o) => (r0 = await resp(200, '{"code":"SUCCESS"}')(u, o)), clock); await vm.runInContext(wrapStep1(code), ctx); })(); caught = r0._read === true; }
      if (name.startsWith('M2')) { const clock = makeClock(); let done = false; const ctx = makeCtx(PAGES.in, (u, o) => new Promise((_, rej) => o && o.signal && o.signal.addEventListener('abort', () => rej(new DOMException('a', 'AbortError')))), clock); vm.runInContext(wrapStep1(code), ctx).then(() => { done = true; }); await tick(); clock.fire(15000); await tick(); caught = !done; }
      if (name.startsWith('M3')) { const urls = []; const clock = makeClock(); const ctx = makeCtx(PAGES.in, async (u) => { urls.push(u); return new Response('', { status: 200 }); }, clock); await vm.runInContext(wrapStep1(code), ctx); caught = urls[0] !== '/api/v1/merchant/reviews/search?storeId=780573&page=1&size=5'; }
      check(name + ' 잡힘', caught);
    }
  }
  console.log(`K3 PASS ${pass} / FAIL ${fail}`);
  if (fail) { console.log(failures.join('\n')); process.exit(1); }
})();
