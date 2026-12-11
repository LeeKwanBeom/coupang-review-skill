window._res = null; window._err = null; window._log = [];
(async function () {
  const LOG = m => window._log.push(new Date().toISOString().substring(11, 19) + ' ' + m);
  const pick = (o, ...ks) => { for (const k of ks) if (o?.[k] != null) return o[k]; };   // 못 찾으면 undefined — 절대 || 0 을 붙이지 말 것
  const num = v => typeof v === 'number' ? v : (typeof v === 'string' && /^\d+(\.\d+)?$/.test(v.trim()) ? +v : null);
  const stores = [
    { id: '780573', name: '김치찜의 정석' },
    { id: '782948', name: '참 제육' },
    { id: '987605', name: '퍽퍽살이 싫어 내가 만든 곱도리' }
  ];
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = new Date();
  const monthsBack = (d, m) => {
    const i = d.getMonth() - m, y = d.getFullYear() + Math.floor(i / 12), mo = ((i % 12) + 12) % 12;
    return new Date(y, mo, Math.min(d.getDate(), new Date(y, mo + 1, 0).getDate()));
  };
  const startDate = fmt(monthsBack(today, 6));   // 최근 6개월 (2026-10-17 변경 — 그전엔 3, 처음엔 1)
  const endDate = fmt(new Date(today.getTime() + 864e5));
  LOG(`범위 ${startDate} ~ ${endDate}`);

  const API = window.__API__ || '/api/v1/merchant/reviews/search';
  const TIMEOUT = 15000;    // 서버 무응답 시 무기한 대기 방지
  const MAX_PAGES = 200;    // 총건수를 못 읽었을 때만 쓰는 안전 상한
  const CONC = 2;           // 2페이지부터의 동시 요청 수. 3 이상은 실측 없음 — 올리지 말 것 (설계 근거 참고)
  // 서버 일시 오류 재시도(2026-10-17 도입 — 설계 근거 참고). code 가 5xxxx 인 API 오류 봉투만 다시 부른다(50001 실측).
  // 1xxxx(10001·10007)는 재시도해도 같은 답이라 종전대로 즉시 실패다. 총량은 매장마다 따로 센다 — 서버가 계속 실패해도
  // 매장당 지연이 수 초로 묶이고, 다 쓰면 그 뒤로는 종전처럼 한 번에 실패로 올린다.
  const API_RETRY = /^5\d{4}$/;           // 재시도할 code. 50001 만 실측 — 나머지 5xxxx 는 같은 계열(서버 쪽)로 추정
  const API_RETRY_WAIT = [1000, 3000];    // 재시도 전 대기(ms). 요청 하나당 최대 2번 더
  const API_RETRY_BUDGET = 6;             // 매장 하나당 재시도 총량
  const apiRetryLeft = {};                // storeId → 남은 재시도 수. one() 시작에서 채운다

  async function page(storeId, p) {
    const url = `${API}?storeId=${storeId}&page=${p}&statusType=EXPOSE&startDateTime=${startDate}&exclusiveEndDateTime=${endDate}&size=5`;
    let net = 0, api = 0;   // net: 네트워크·HTTP 오류로 실패한 시도 수(2번이면 실패), api: 서버 일시 오류로 다시 부른 수
    for (;;) {
      const ac = new AbortController(); const t = setTimeout(() => ac.abort(), TIMEOUT);
      try {
        const r = await fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal: ac.signal });
        clearTimeout(t);
        // 401은 재시도해도 소용없다. 즉시 치명 실패로 올린다. 403은 WAF 제약일 수 있어 일반 오류로 다룬다.
        if (r.status === 401) return { ok: false, error: 'HTTP 401', fatal: true };
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const j = await r.json();
        // 이 API는 오류를 HTTP 200 + code≠SUCCESS + error.message 로 돌려준다(2026-09-09 실측: 없는 storeId → 10001,
        // statusType 누락 → 10007 — 재시도해도 같은 답이므로 즉시 실패로 올린다). 5xxxx 는 서버 쪽 일시 오류라
        // (2026-10-17 실측: 50001 외부 API 호출을 실패하였습니다.) 매장 총량이 남아 있으면 기다렸다 같은 요청을 다시 부른다.
        // 다시 부르는 것은 이 워커 안에서 차례로라 동시 요청 수는 CONC 그대로다. code 필드가 없는 응답은 종전대로 다룬다.
        if (j && typeof j === 'object' && 'code' in j && j.code !== 'SUCCESS') {
          const msg = `API 오류 ${j.code}: ${j?.error?.message || '(메시지 없음)'}`;
          if (API_RETRY.test(String(j.code).trim()) && api < API_RETRY_WAIT.length && apiRetryLeft[storeId] > 0) {
            apiRetryLeft[storeId]--;
            LOG(`[${storeId}] p${p} ${msg} → ${API_RETRY_WAIT[api]}ms 뒤 다시 부름`);
            await new Promise(s => setTimeout(s, API_RETRY_WAIT[api++]));
            continue;
          }
          return { ok: false, apiError: true, error: msg + (api ? ` (재시도 ${api}회 뒤)` : '') };
        }
        return { ok: true, data: j?.data ?? j?.result ?? j };
      } catch (e) {
        clearTimeout(t);
        const msg = e.name === 'AbortError' ? `TIMEOUT(${TIMEOUT}ms)` : e.message;
        if (++net >= 2) return { ok: false, error: msg };
        await new Promise(s => setTimeout(s, 500));
      }
    }
  }

  const contentOf = d => pick(d, 'content', 'reviews', 'items', 'list');

  async function one(store) {
    LOG(`[${store.name}] 시작`);
    apiRetryLeft[store.id] = API_RETRY_BUDGET;   // 서버 일시 오류 재시도 총량은 매장마다 새로
    // 기본값은 실패다. ok는 아래 검사를 전부 통과해야만 true가 된다.
    const fail = (reason, extra) => {
      LOG(`[${store.name}] 확인필요 — ${reason}`);
      return Object.assign({ storeName: store.name, ok: false, reason, warn: '', startDate, endDate,
        apiTotal: null, collected: 0, ratingFail: 0, failedPages: [], authExpired: false,
        dist: [0, 0, 0, 0, 0], lowScore: [] }, extra || {});
    };

    const first = await page(store.id, 1);
    if (!first.ok) return fail(first.fatal ? '인증만료(401) — 수집 도중 세션 종료'
      : first.apiError ? first.error : 'p1 실패 ' + first.error,   // API 오류는 서버가 준 메시지를 그대로 사유로 쓴다
      { authExpired: !!first.fatal });
    const d = first.data;
    const content = contentOf(d);
    if (!content) return fail('응답 구조 불명: ' + JSON.stringify(Object.keys(d || {})));

    // 총건수를 못 읽으면 0이 아니라 null이다. 0으로 접으면 pages=1이 되어 5건만 긁고 끝난다.
    const apiTotal = num(pick(d, 'total', 'totalCount', 'totalElements'));
    LOG(`[${store.name}] apiTotal=${apiTotal === null ? 'null(확인필요)' : apiTotal}`);

    const all = [...content];   // page 1 응답 재사용 (중복 fetch 제거)
    const failedPages = [];
    let failErr = '';   // 처음 실패한 페이지의 오류 문구 — reason 에 붙인다(2026-10-17: "페이지 실패 p3" 만으로는 원인을 몰랐다)
    let authExpired = false;

    if (apiTotal === null) {
      // 총건수 불명 — 빈 페이지가 나올 때까지 계속 받는다. 결과는 어차피 '확인필요'로 나가지만
      // 수집 자체는 끝까지 해서 사용자가 눈으로 볼 저점수를 놓치지 않는다.
      for (let p = 2; p <= MAX_PAGES; p++) {
        const r = await page(store.id, p);
        if (!r.ok) { failedPages.push(p); failErr = failErr || r.error || ''; if (r.fatal) authExpired = true; break; }
        const c = contentOf(r.data) || [];
        if (!c.length) break;
        all.push(...c);
        if (p % 10 === 0) LOG(`[${store.name}] ${p}/? (총건수 불명)`);
      }
    } else {
      const pages = Math.max(1, Math.ceil(apiTotal / 5));
      LOG(`[${store.name}] pages=${pages} (conc ${CONC})`);
      // 2페이지부터 동시 CONC개. total은 위에서 page 1 단독 응답으로만 읽었다. 결과는 페이지 순서대로 이어 붙인다.
      // 401(fatal)이 나오면 워커가 더 받지 않고 멈춘다 — 못 받은 페이지는 failedPages에 넣어 ok=false가 되게 한다.
      const results = {}; let next = 2, got = 1;
      const worker = async () => {
        while (next <= pages && !authExpired) {
          const p = next++;
          const r = await page(store.id, p);
          results[p] = r;
          if (!r.ok && r.fatal) authExpired = true;
          if (++got % 10 === 0) LOG(`[${store.name}] ${got}/${pages}`);
        }
      };
      await Promise.all(Array.from({ length: CONC }, worker));
      for (let p = 2; p <= pages; p++) {
        const r = results[p];
        if (r && r.ok) all.push(...(contentOf(r.data) || []));
        else { failedPages.push(p); failErr = failErr || r?.error || ''; }   // 실패했거나(401 뒤) 받지 못한 페이지
      }
    }
    // 수집 도중 리뷰가 추가·삭제되면 페이지가 한 칸씩 밀려 같은 리뷰가 두 페이지에 걸치거나 한 건이 빠진다(2026-09-23 실측).
    // 리뷰 고유키(orderReviewId 계열, 없으면 주문번호 계열)로 중복을 제거하고 그 건수를 collected로 쓴다. 키를 못 찾으면 제거하지 않는다.
    const seen = new Set(); let dup = 0;
    const uniq = all.filter(r => {
      const k = pick(r, 'orderReviewId', 'reviewId', 'id') ?? pick(r, 'abbrOrderId', 'orderId', 'shortOrderId', 'orderNo');
      if (k == null) return true;
      if (seen.has(String(k))) { dup++; return false; }
      seen.add(String(k)); return true;
    });
    const collected = uniq.length;
    LOG(`[${store.name}] 수집 ${collected}건 (원본 ${all.length}, 중복 제거 ${dup}, 실패 페이지 ${failedPages.length})`);

    const dist = [0, 0, 0, 0, 0];
    let ratingFail = 0;
    const norm = v => {   // 숫자 epoch 등 비-ISO 형식도 YYYY-MM-DD로 정규화
      if (!v) return '';
      if (typeof v === 'number') { const dt = new Date(v < 1e12 ? v * 1000 : v); return isNaN(dt) ? '' : dt.toISOString().substring(0, 10); }
      const s = String(v);
      if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.substring(0, 10);
      const dt = new Date(s); return isNaN(dt) ? s.substring(0, 10) : dt.toISOString().substring(0, 10);
    };
    const low = [];
    for (const r of uniq) {
      const v = num(pick(r, 'rating', 'score', 'starCount'));
      const rated = v !== null && v >= 1 && v <= 5;          // 별점을 '확인'했는가
      if (rated) dist[Math.round(v) - 1]++; else ratingFail++;
      if (rated && v > 3) continue;   // 4~5점으로 확인된 것만 제외한다. 못 읽은 별점은 남긴다.
      const info = pick(r, 'orderInfo', 'items', 'menuInfo', 'orderItems') || [];
      const menu = Array.isArray(info)
        ? info.map(o => typeof o === 'string' ? o : (pick(o, 'dishName', 'menuName', 'name') || '')).filter(Boolean).join(', ')
        : (info && typeof info === 'object' ? (pick(info, 'dishName', 'menuName', 'name') || '') : String(info || ''));
      const date = norm(pick(r, 'createdAt', 'reviewedAt', 'orderedAt', 'orderDate')) || '날짜없음';   // 리뷰 작성일 우선 — API 필터와 같은 기준(2026-09-23). 주문일은 폴백
      const raw = pick(r, 'abbrOrderId', 'orderId', 'shortOrderId', 'orderNo');
      const orderNo = raw ? String(raw) : `NOKEY_${date}_${menu.substring(0, 15)}`;   // orderNo 필드가 사라진 경우 보조키
      if (!raw) LOG(`[${store.name}] orderNo 없음 → 보조키 ${orderNo}`);
      low.push({ stars: rated ? Math.round(v) : null, reviewDate: date, orderNo, menu,
        reviewText: (rated ? '' : '[별점확인필요] ') +
          ((pick(r, 'comment', 'reviewContent', 'content', 'text') || '').trim() || '(텍스트 없음)') });
    }

    // ok는 아래를 전부 통과할 때만 true. 하나라도 걸리면 저장 단계가 이 매장을 건드리지 않는다.
    // 정확 일치 판정(2026-09-23): 수집 < 전체 → 누락 의심으로 실패. 수집 > 전체 는 수집 중 신규 등록이 정상이라 ok 유지 + warn.
    // 예전 98% 규칙은 페이지 밀림으로 생기는 ±1건 오차를 통과시켰다 — 되돌리지 말 것.
    let ok = true, reason = '', warn = '';
    if (authExpired)                                  { ok = false; reason = '인증만료(401) — 수집 도중 세션 종료'; }
    else if (apiTotal === null)                       { ok = false; reason = '총건수 확인 필요 — total 계열 필드를 못 읽음'; }
    else if (failedPages.length)                      { ok = false; reason = `페이지 실패 p${failedPages.join(',p')}${failErr ? ' — ' + failErr : ''}`; }
    else if (collected < apiTotal)                    { ok = false; reason = `누락 의심 — 수집 ${collected} < 전체 ${apiTotal}`; }
    else if (collected > 0 && ratingFail === collected)     { ok = false; reason = '별점 필드 확인 필요 — 전건 파싱 실패'; }
    else if (collected > 0 && ratingFail > collected * 0.1) { ok = false; reason = `별점 파싱 실패 ${ratingFail}/${collected} — 10% 초과`; }
    if (ok && collected > apiTotal) warn = `수집 ${collected} > 전체 ${apiTotal} — 수집 중 신규 등록 추정`;
    if (dup) warn += (warn ? '; ' : '') + `중복 제거 ${dup}건`;
    const retried = API_RETRY_BUDGET - apiRetryLeft[store.id];   // 재시도 끝에 받았으면 ok 그대로 — 몇 번 다시 불렀는지만 남긴다
    if (retried) warn += (warn ? '; ' : '') + `서버 일시 오류 재시도 ${retried}회`;
    if (ok) LOG(`[${store.name}] 정상 완료 ${collected}건 (저점수 ${low.length})${warn ? ' ⚠ ' + warn : ''}`);
    else LOG(`[${store.name}] 확인필요 — ${reason}`);

    return { storeName: store.name, ok, reason, warn, startDate, endDate,
      apiTotal, collected, ratingFail, failedPages, authExpired, dist, lowScore: low };
  }

  try {
    const out = [];
    for (const s of stores) { out.push(await one(s)); await new Promise(r => setTimeout(r, 500)); }
    window._res = out; LOG('전체 완료 (ok ' + out.filter(s => s.ok).length + '/' + out.length + ')');
  } catch (e) { window._err = e.message; LOG('오류 ' + e.message); }
})();
'수집 시작'
