---
name: "coupang-review"
description: "쿠팡이츠 사장님 포털에서 저점수(1~3점) 리뷰를 자동 수집해 엑셀에 저장하는 스킬. 사용자가 \"쿠팡 리뷰\", \"쿠팡이츠 리뷰\", \"저점수 리뷰 확인\", \"coupang review\", \"쿠팡 리뷰 조회\", \"쿠팡 리뷰 해줘\" 등 쿠팡이츠 리뷰와 관련된 요청을 할 때 반드시 이 스킬을 사용할 것. 크롬의 인증 컨텍스트에서 내부 API를 호출해 3개 매장의 최근 6개월 리뷰를 수집하고, \"전체\" 단일 시트 엑셀에 저장한다."
---
# 쿠팡이츠 저점수 리뷰 수집

## 매장 정보

| 매장명 | storeId |
|---|---|
| 김치찜의 정석 | 780573 |
| 참 제육 | 782948 |
| 퍽퍽살이 싫어 내가 만든 곱도리 | 987605 |

URL: `https://store.coupangeats.com/merchant/management/reviews/<storeId>`

## 설계 근거 (건드리기 전에 읽을 것)

- **API를 쓰는 이유**: `/api/v1/merchant/reviews/search`는 포털과 **same-origin**이라 페이지 컨텍스트에서 그대로 호출된다. UI 조작·스크롤이 전혀 필요 없다. (배민은 API가 다른 오리진이라 브라우저 확장 스크립트에서 전부 차단된다 — 두 스킬의 구조가 다른 이유다.)
- **`size=5` 고정**: 다른 값을 넣으면 WAF가 403을 돌려준다. 페이지 수가 늘더라도 이 값을 바꾸지 말 것.
- **매장은 순차, 페이지는 page 1 단독 뒤 동시 4개(`CONC = 4`, 2026-12-11 사용자 승인 — 2026-09-23부터 동시 2)**: 2026-06-22에 매장×페이지를 **전부 동시에** 부르고(`Promise.all`) `total`을 그 병렬 응답에서 읽었을 때 API가 잘못된 `total`을 돌려준 사례가 있었다(곱도리 45, 실제 261). 지금은 `total`을 **page 1 단독 응답에서만** 읽고, 2페이지부터 동시 `CONC`개로 받는다(2026-09-23 실측 참 제육 43페이지 동시 2: 모든 페이지 `total` 43/43 일치·orderReviewId 집합 동일·소요 −54%). 동시 4 실측(2026-12-11 · 같은 날 같은 범위): 동시 2(그날 첫 조회) 173.5초 ↔ 동시 4(그 직후) 75.8초, 3매장 orderReviewId 953·1,676·734건 차이 0 · 저점수 6·8·6건 완전 일치 · 403 0 · 실패 쪽 0, 같은 조건 쌍(곱도리만 · 따뜻) 28.6 → 15.7초. 쪽별 `total` 일치는 동시 4에서 재지 않았다(코드는 page 1의 `total`만 읽는다). **그날 첫 조회(콜드)에서 동시 4는 아직 안 쟀다** — 첫 실측은 병합 뒤 첫 실사용이다. **되돌릴 문턱: 50001로 인한 `ok:false` 또는 403이 한 번이라도 나면 `CONC`를 2로 되돌린다.** 재시도 총량(매장당 6, 아래)은 그대로다 — 동시 4에서 '1초 뒤 재시도도 50001'인 몰림이 떠 있는 워커 4개에 한꺼번에 걸리면 4 × 2 = 8 > 6이라 그 매장이 `ok:false`가 될 수 있다(요란 · 엑셀 보존 · 재실행). 동시 5 이상은 실측이 없다 — 올리지 말 것. 매장 사이는 500ms 간격 순차 그대로다.
- **API 오류 봉투는 `code` 5xxxx만 다시 부른다(2026-10-17 도입)**: 이 API는 오류를 HTTP 200 + `code`≠`SUCCESS`로 돌려준다. `1xxxx`(10001 없는 매장 · 10007 입력값 오류)는 다시 불러도 같은 답이라 즉시 실패다. `50001 외부 API 호출을 실패하였습니다.`는 서버 쪽 일시 오류다 — 도입 무렵(2026-10-17 02:00~10:06) 다섯 번, 모두 매장의 6개월 조회를 시작한 뒤 몇 초 안의 앞쪽 페이지(p1~p7)에서 났다 — 매장의 첫 요청만은 아니다(김치찜: 기간 변경 사전 실측 p1 · `/q-review-all` 실행 p1은 50001 실측, 재수집 p3은 HTTP 200·418바이트·재시도 흔적 없음이라 같은 봉투로 추정 — 그 응답 1,156ms는 같은 회차 정상 응답 146건(중앙값 466ms·최대 1,029ms)보다 느렸다 / 곱도리: 이 재시도를 넣은 회차의 리허설 p6·p7 — 1초 뒤 다시 불러 둘 다 정상). 다시 부른 요청은 정상이었다(사전 실측 p1은 1.5초 간격으로 같은 요청 4번, 곱도리 p6·p7은 1초 뒤 — 김치찜 실행 p1·재수집 p3은 재시도 없는 옛 코드라 다시 부르지 않았다). 그래서 5xxxx면 같은 요청을 1초 뒤, 다시 3초 뒤(처음 실패로부터 4초) 최대 2번 더 부르고, 매장 하나당 6번까지만 쓴다(서버가 계속 실패해도 매장당 재시도 대기가 합쳐 최대 약 12초 — 요청 3개 × 4초 — 로 묶인다. 응답 시간은 따로). 도입 뒤 재시도 코드 아래의 50001은 2026-10-20까지 9번(위 곱도리 p6·p7 포함) 모두 회복됐지만, 한 번은 1초 뒤 재시도도 50001이라 3초 뒤 두 번째에 받았다(2026-10-17 10:55 김치찜 p1 — 요청당 한도를 다 씀). 다시 부르는 것은 그 페이지를 맡은 워커 안에서 차례로라 동시 요청 수(`CONC`)와 "`total`은 page 1 단독 응답에서만" 규칙은 그대로다. 재시도 끝에 받으면 `ok`는 그대로이고 `warn`에 `서버 일시 오류 재시도 N회`가 남는다. 재시도해도 실패하면 종전처럼 그 매장만 `ok:false`다(그 요청을 다시 불렀으면 사유 끝에 `(재시도 N회 뒤)` — N은 그 요청에서 다시 부른 수라, 매장 총량을 먼저 다 쓴 뒤 실패한 요청에는 붙지 않거나 작게 나온다. 매장 전체 재시도 수는 `warn`의 `서버 일시 오류 재시도 N회`).
- **Step 1은 로그인 확인만 한다(2026-12-11 — 워밍업 걷어냄)**: 2026-10-20 워밍업 겸용 요청(Step 1 확인 요청을 김치찜 p1과 같은 6개월 URL로)은 2026-10-22 효과 없음 2:1 판정(그 뒤 26회 `warm` 50001 21회 가운데 18회에도 재시도 — `warm` SUCCESS 5회는 모두 김치찜 재시도가 났고, 재시도 0인 3회는 `warm` 50001) — 걷어냈다. 50001은 Step 2의 재시도가 받는다. Step 1 확인 요청은 워밍업 전 URL(`storeId=780573&page=1&size=5` — 2026-09-23 로그아웃 실측 때의 바로 그 URL, `q-coupang-takedown` 도 같은 URL을 쓴다)로 돌아갔고, 로그인 판정은 HTTP 상태(`st`)만으로 한다. 15초 시간 제한(`AbortController`)은 워밍업과 함께 들어왔지만 워밍업과 무관해 남긴다 — 빼면 서버 무응답 때 Step 1이 끝나지 않는다.
- **`javascript_tool` 호출은 45초에서 CDP 타임아웃**이 난다. 수집은 백그라운드로 돌리고 폴링으로 확인한다.
- **`javascript_tool` 반환값은 1,000자에서 잘린다**(2026-09-05 실측, 2026-09-09·2026-09-23 재확인 — 정확히 1,000자). 예외는 없고 끝에 `[TRUNCATED]` 표식과 함께 끊기므로 결과는 처음부터 매장 단위로 나눠 읽는다(아래 "결과 읽기"). 또 반환값에 **쿼리 파라미터가 2개 이상(`&`)인 URL**이 들어가면 결과 전체가 `[BLOCKED: Cookie/query string data]`로 바뀐다(2026-09-23 실측: 파라미터 1개는 통과, 2개부터 차단) — 반환 JSON에 `location.href`를 넣지 않는다.
- **엑셀 `날짜` 열은 리뷰 작성일(`createdAt`)**: API 필터 `startDateTime`과 같은 기준이다(2026-09-23 변경 — 그전엔 주문일 `orderedAt`이라 둘이 달랐다). 배민 엑셀도 리뷰 작성일이다. 삭제 판정은 날짜가 아니라 주문번호 대조로만 한다.
- **엑셀은 사용자 PC에서 직접 처리**한다(`device_bash`). 클라우드 컨테이너엔 `/sessions` 경로 자체가 없으므로 `find /sessions/*/mnt/...` 같은 탐색을 되살리지 말 것. 스테이징·전송·커밋 왕복도 필요 없다.

### 조용한 0건을 막는 세 가지 원칙 (2026-09-06 도입 — 되돌리지 말 것)

이 스킬의 가장 위험한 실패는 "조용히 0건"이다. 리뷰가 없어서 0건인지, 필드명이 바뀌어서 0건인지 구분하지 못하면 **"저점수 리뷰 없음"이라는 잘못된 안심**을 주고, 이어지는 저장 단계가 기존 엑셀 행까지 지운다. 아래 셋은 그 사고를 막는 장치다.

1. **필드를 못 찾으면 0이 아니라 `null`이다.** `pick()` 결과에 `|| 0`을 붙이지 말 것. `null`은 "확인 필요"를 뜻하고, 그 매장은 저장 단계에서 **읽지도 쓰지도 않는다**(기존 행 보존).
2. **`rating`이 숫자가 아니면 조용히 건너뛰지 않는다.** `ratingFail`로 세고, 그 리뷰는 `[별점확인필요]`를 붙여 저점수 목록에 남기며, 최종 보고에 건수를 올린다. 4~5점으로 **확인된** 리뷰만 제외한다.
3. **매장 성공/실패는 `error` 필드 유무가 아니라 `ok` 플래그로 판정한다.** `ok: true`는 "총건수를 읽었고 · 모든 페이지를 받았고 · 중복을 뺀 수집 건수가 총건수보다 적지 않고(정확 일치 — 2026-09-23 도입, 98% 규칙 삭제) · 별점 파싱 실패가 10% 이하이고 · 401이 없었다"를 전부 만족할 때만 붙는다. 기본값은 실패다. 저장 스크립트는 `ok !== true`인 매장을 통째로 건너뛴다.

---

## Step 0: 환경 확인 + 실행 전 백업

`device_bash`로 폴더·파이썬·잠금파일을 확인한다. 세 검사는 **각각 따로** 출력한다 — 예전의 `A && B && C && echo LOCKED || echo UNLOCKED` 한 줄은 폴더나 openpyxl이 없어도 마지막 `|| echo UNLOCKED`가 찍혀 환경 실패가 통과로 보였고, 이어지는 백업 블록의 `mkdir -p`가 마운트되지 않은 로컬 경로에 폴더를 만들어 Step 3가 사용자에게 보이지 않는 파일에 "저장 완료"를 보고했다(2026-09-23 재현). 되돌리지 말 것.

```bash
[ -d "$HOME/mnt/review" ] && echo FOLDER_OK || echo NO_FOLDER
python3 -c "import openpyxl" 2>/dev/null && echo OPENPYXL_OK || echo NO_OPENPYXL
[ -e "$HOME/mnt/review/~\$쿠팡_저점수리뷰.xlsx" ] && echo LOCKED || echo UNLOCKED
mkdir -p "$HOME/skillwork" && date +%s > "$HOME/skillwork/coupang.t0"
```

- 세 줄이 `FOLDER_OK` · `OPENPYXL_OK` · `UNLOCKED` 이어야 정상이다. 하나라도 빠지면 아래를 따른다.
- 넷째 줄은 아무것도 찍지 않는다 — 시작 시각을 남겨 저장 스크립트가 관찰 줄의 `sec_total`(Step 0 → 저장 끝 초)을 채운다(2026-12-11 · Step 3-2 "관찰 한 줄"). 실패해도 수집·저장과 무관하다(`sec_total: null`).
- `NO_FOLDER` → 폴더가 연결되지 않은 것. **백업 블록과 Step 3를 실행하지 않는다.** PC에 연결되어 있지 않다고 알리고, 수집은 진행하되 결과를 채팅 표로만 출력한다. `device_bash` 자체가 실패하는 경우도 같다.
- `NO_OPENPYXL` → 사용자 PC에 openpyxl이 없다. `pip install openpyxl`을 시도하고 실패하면 Step 3를 건너뛰고 결과를 채팅 표로만 출력한다.
- `LOCKED` → 엑셀을 닫아달라고 요청하고 재확인한다.

엑셀 경로는 `$HOME/mnt/review/쿠팡_저점수리뷰.xlsx` 이다.

세 줄이 모두 정상(`FOLDER_OK` · `OPENPYXL_OK` · `UNLOCKED`)일 때만 **실행 전 백업**을 사용자 폴더 안에 남긴다. 이 스킬은 스냅샷 동기화라 Step 3가 기존 행을 지우므로 백업이 유일한 되돌리기 수단이다. `$HOME/skillwork`나 `$HOME` 아래는 세션별 홈이라 세션이 끝나면 접근할 수 없으니(2026-09-09 실측) 거기에 두지 말 것. 아래 블록은 폴더가 없으면 `mkdir -p`를 하지 않고 `NO_FOLDER`를 다시 찍는다.

```bash
if [ ! -d "$HOME/mnt/review" ]; then echo "NO_FOLDER — 백업 건너뜀 (Step 3도 실행하지 않는다)"; else mkdir -p "$HOME/mnt/review/backup" && if [ -f "$HOME/mnt/review/쿠팡_저점수리뷰.xlsx" ]; then cp "$HOME/mnt/review/쿠팡_저점수리뷰.xlsx" "$HOME/mnt/review/backup/쿠팡_저점수리뷰_$(date +%Y%m%d_%H%M%S).xlsx" && echo "백업 완료: $(ls -t $HOME/mnt/review/backup/ | head -1)" || echo "백업 실패 — 중단하고 사용자에게 알린다"; else echo "백업 대상 없음(첫 실행)"; fi; fi
```

백업은 `backup/` 폴더에 회차마다 쌓인다. 정리는 사용자 몫이며 스킬이 지우지 않는다.

---

## Step 1: 탭 열기 + 로그인 확인

```
tabs_context_mcp(createIfEmpty=true)
navigate(url=https://store.coupangeats.com/merchant/management/reviews/780573, tabId=<탭ID>)
```

페이지 로드 후 한 번에 확인한다.

```javascript
window.__API__ = '/api/v1/merchant/reviews/search';   // 엔드포인트 변경 시 이 줄만 고치면 Step 2도 함께 반영된다
// 반환 JSON에 URL을 담지 않는다 — 쿼리 파라미터가 2개 이상(&)인 URL이 들어가면 브라우저 도구가 결과 전체를
// [BLOCKED: Cookie/query string data]로 바꿔 실제 상태 코드(401 등)를 못 본다(2026-09-23 실측: 1개는 통과, 2개부터 차단).
// 로그인 리다이렉트 URL(/merchant/login?redirectUrl=…)에도 쿼리가 붙으므로 host+pathname만 돌려준다. 상태 코드만 돌려준다.
// st 는 HTTP 상태만으로 정한다(본문은 읽지 않는다 — 2026-12-11 워밍업 걷어냄, 설계 근거 참고). 응답 머리가 15초 안에 안 오면 FETCH_ERROR.
const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 15000);
const st = await fetch(window.__API__ + '?storeId=780573&page=1&size=5',
  { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal: ac.signal })
  .then(r => 'STATUS:' + r.status)
  .catch(e => 'FETCH_ERROR:' + (e.name === 'AbortError' ? 'TIMEOUT(15000ms)' : e.message))
  .finally(() => clearTimeout(t));
JSON.stringify({ st, path: location.host + location.pathname, isLogin: /login|signin|auth|oauth|account|member/i.test(location.pathname),
  hasPw: !!document.querySelector('input[type=password]'), preview: document.body.innerText.substring(0, 150) })
```

**중단 조건** — `isLogin` / `hasPw` / `st === 'STATUS:401'` / 결과가 `[BLOCKED:`로 시작:
> 쿠팡이츠 스토어에 로그인이 필요합니다. 크롬에서 로그인 후 '완료했어요'라고 알려주세요.

사용자 확인 후 Step 1부터 재시작한다.

`STATUS:403`은 WAF 제약일 수 있으니 중단하지 않고 Step 2로 진행한다. 결과가 `[BLOCKED:`로 시작하면 → 반환값에 파라미터 2개 이상인 URL이 들어간 것이다(정상 경로에서는 반환값에 URL이 없어 차단되지 않는다). **로그인 필요로 간주**하고 위 문구로 요청한다 — "무시하고 진행"하지 않는다(2026-09-23 결함 2).

> 이 확인은 **시작 시점 한 번뿐**이다. 수집 도중 세션이 풀리는 경우는 Step 2가 401을 직접 잡아 그 매장을 실패로 돌린다(아래). 로그아웃 상태 실측(2026-09-23): 매장 URL이 `store.coupangeats.com/merchant/login?redirectUrl=…`로 리다이렉트되어 `path` 는 `store.coupangeats.com/merchant/login`, `isLogin: true`, `hasPw: true`, `st: STATUS:401` 셋이 함께 성립한다.

---

## Step 2: 3개 매장 순차 수집

날짜 범위는 오늘 기준 최근 6개월(2026-10-17 변경 — 2026-09-23부터 3개월, 그전엔 1개월). 월말 overflow는 해당 월 마지막 날로 클램핑한다(8/31 − 6개월 = 2/28, 윤년 2/29).

```javascript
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
  const CONC = 4;           // 2페이지부터의 동시 요청 수(2026-12-11 2 → 4). 50001 ok:false 또는 403 한 번이면 2로 되돌린다 · 5 이상은 실측 없음 (설계 근거 참고)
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
```

### 완료 폴링

Step 2를 실행한 직후 곧바로 아래를 호출한다. 호출 **안에서** 완료될 때까지 기다리다가(250ms 간격, 상한 30초 — 45초 CDP 타임아웃에 15초 여유) 완료 즉시 돌아오므로, 별도의 `wait` 액션이나 "첫 5초 대기"는 두지 않는다(2026-09-23 S2: 종전 "5초 후, 10초 간격" 방식은 완료→감지 지연이 4.7초에 도구 왕복이 폴링마다 얹혔고, 이 방식은 감지 지연 0.25초 안팎).

```javascript
const t0 = Date.now();
while (!window._res && !window._err && Date.now() - t0 < 30000) await new Promise(r => setTimeout(r, 250));
window._err ? 'ERROR:' + window._err
  : window._res ? 'DONE'
  : 'LOG:' + JSON.stringify(window._log.slice(-4))
```

- `ERROR:` → 사용자에게 알리고 중단.
- `LOG:` → 30초가 지나도 아직 진행 중. 매장·페이지 진행 상황을 보며 같은 호출을 반복한다.
- 최대 14회(30초 × 14 = 약 7분 — 종전 40회 × 10초 간격과 같은 수준). 그 이상이면 `window._log` 전체를 보고한다.
- 소요 기준(6개월): 동시 4(2026-12-11 실측, 그날 첫 조회 직후) 3매장 3,363건·674페이지에 **75.8초** — 그날 첫 조회(콜드)는 약 95초로 본다[추론]. 동시 2 시절(2026-10-17: 3,579건·717페이지·166초 → 폴링 5회째 `DONE` · 2026-12-11 콜드 173.5초). 14회 상한(약 7분)은 동시 2로도 지금 리뷰 양의 2.5배까지 여유가 있다.
- **폴링 호출 자체가 도구 오류를 반환하는 경우**(예: 브라우저 미연결)는 페이지 안의 수집과 무관하다. 페이지의 JS는 계속 돌고 있으므로 데이터 손실 없이 같은 폴링을 그대로 재시도하면 되고, 이 오류는 14회 상한에 포함하지 않는다.
- 탭이 숨김 상태면 250ms 대기가 1초로 늘어나지만(타이머 클램프) 상한 30초는 그대로다 — 감지 간격만 성겨진다.

### 결과 읽기

**먼저 판정 요약 한 줄을 읽는다.** 어느 매장이 저장 대상인지 여기서 결정된다.

```javascript
JSON.stringify(window._res.map(s => [s.storeName, s.ok, s.reason, s.warn, s.apiTotal, s.collected, s.ratingFail, s.lowScore.length]))
```

**그다음 매장 단위로 3번 나눠 읽는다.** 한 번에 전체를 읽지 않는다.

```javascript
JSON.stringify(window._res[0])   // 이어서 [1], [2]
```

**이어서 재시도 줄**(관찰 한 줄의 `extra.retry` 로 넘긴다 — Step 3-2 · 2026-12-11). 50001 등으로 다시 부른 요청의 `[storeId] p<페이지>` 만 뽑는다(한 줄 약 16자 — 매장당 최대 6번이라 1,000자 안):

```javascript
JSON.stringify((window._log || []).filter(l => l.includes('다시 부름')).map(l => l.split(' ').slice(1, 3).join(' ')))
```

위의 요약 1개 + 매장 3개 + 재시도 줄 1개, JS 5개는 **`browser_batch` 1회로 묶어 실행한다**(도구 왕복 5회 → 1회; 2026-09-23 실측 한 왕복 12초 안팎). 배치로 묶어도 1,000자 절단은 **실행 단위마다 그대로** 적용된다(2026-09-23 실측: 4개 실행이 각각 102·585·409·218자로 온전히 반환됨) — 즉 "한 번에 전체를 읽기"로 되돌리는 것이 아니라, 나눠 읽기 5개를 한 왕복에 싣는 것이다. 어느 실행이든 끝에 `[TRUNCATED]`가 보이면 그 실행만 아래처럼 더 잘게 다시 읽는다. Step 2 실행과 폴링은 배치로 묶지 않는다.

```
browser_batch(actions=[
  {javascript_tool: <판정 요약 한 줄>},
  {javascript_tool: JSON.stringify(window._res[0])},
  {javascript_tool: JSON.stringify(window._res[1])},
  {javascript_tool: JSON.stringify(window._res[2])},
  {javascript_tool: <재시도 줄>}
])
```

> **왜 나눠 읽는가**: `javascript_tool` 반환값은 정확히 1,000자에서 잘린다(2026-09-23 실측). 2026-09-23 실측에서 저점수가 3개 매장 합계 4건뿐인 결과도 전체 JSON이 1,216자였다(2026-09-09에는 5건에 1,243자, 2026-09-05에는 7건에 1,214자) — 매장별 메타데이터가 약 200자씩 붙어 금방 한계를 넘는다. 잘림은 예외 없이 끝에 `[TRUNCATED]` 표식과 함께 일어나므로, 표식이 보이면 그 결과는 버리고 더 잘게 읽는다. 매장 하나는 메타데이터 약 200자 + 저점수 1건당 약 100~240자(리뷰 길이에 따라; 2026-09-23 실측 97~239자)라, 저점수 3~5건이면 1,000자 근처이고 그 이상이면 아래처럼 3건씩 읽는다.

매장 하나의 저점수가 많아 그 매장마저 잘리면(끝에 `[TRUNCATED]` 표식), 그때만 그 매장의 `lowScore`를 3건씩 쪼개 읽는다. 잘린 매장의 `lowScore.length`는 판정 요약 줄(마지막 값)에 이미 있으므로 `ceil(length / 3)`개의 실행을 **`browser_batch` 1회**로 묶는다(2026-10-17 6개월 실측: 매장당 저점수 6~7건, 매장 JSON 904·960·1,053자 — 김치찜은 잘린다. 이 정도면 2~3개). 본문이 길어 3건도 잘리면 그 조각만 1건씩 다시 읽는다.
```javascript
JSON.stringify({s: window._res[0].storeName, i: 0, r: window._res[0].lowScore.slice(0, 3)})   // 이어서 slice(3, 6), slice(6, 9) …
```

**판정**

- `ok === true` → 저장 대상. 정상 수집이 확인된 매장이다.
- `ok === false` → **확인 필요**. 사용자에게 `reason`을 그대로 알리고, 나머지 매장은 계속 진행한다. 이 매장은 저장 스크립트가 건너뛰므로 기존 엑셀 행이 지워지지 않는다.
- `authExpired === true`가 하나라도 있으면 → 수집 도중 세션이 끊긴 것이다. 최종 보고에 반드시 올리고 이렇게 안내한다:
  > ⚠️ 수집 도중 로그인이 풀렸습니다([매장명]). 크롬에서 다시 로그인한 뒤 '완료했어요'라고 알려주시면 해당 매장만 다시 수집합니다.
- `ratingFail > 0`인데 `ok === true` → 일부 리뷰(10% 이하)만 별점을 못 읽은 것이다. 진행하되 건수를 최종 보고에 올린다. 그 리뷰는 `[별점확인필요]`가 붙어 엑셀에 남는다. 10%를 넘으면 `ok === false`(`별점 파싱 실패 N/M — 10% 초과`)로 나온다.
- `warn`이 비어 있지 않은데 `ok === true` → 정상 저장 대상이다. `수집 N > 전체 M — 수집 중 신규 등록 추정`(수집 도중 새 리뷰가 달려 페이지가 밀린 것, 그 리뷰는 다음 실행에서 들어온다)과 `중복 제거 N건`, `서버 일시 오류 재시도 N회`(API가 50001 같은 5xxxx 오류를 돌려줘 같은 요청을 다시 불러 받은 것 — 데이터는 온전하다)가 여기 온다. 최종 보고의 상태 열에 그대로 적는다.
- **3개 매장 모두 `apiTotal === 0`** → 리뷰가 정말 없을 수도 있지만 파라미터가 안 먹었을 가능성이 더 크다. 이상 신호로 보고 사용자에게 "쿠팡이츠 화면에 최근 6개월 리뷰가 보이는지" 확인을 요청한 뒤 저장한다.
- 한 매장만 `apiTotal === 0`이고 `ok === true` → 정상으로 본다(그 매장은 실제로 리뷰가 없는 것).

---

## Step 3: 엑셀 저장

### 3-1. JSON 기록

특수문자가 들어갈 수 있으므로 반드시 따옴표로 감싼 heredoc을 쓴다. 위에서 나누어 읽은 매장 3개를 **`ok === false`인 매장까지 그대로 포함해** 하나의 배열로 합쳐 기록한다. 저장 스크립트가 `ok` 플래그를 보고 스스로 건너뛴다 — 사람이 골라내지 않는다.

각 매장 객체에 최소한 `storeName` · `ok` · `reason` · `apiTotal` · `collected` · `ratingFail` · `lowScore`가 들어가야 한다(`warn`은 있으면 그대로 싣는다). `lowScore` 원소의 날짜 키는 `reviewDate`(리뷰 작성일)다.

```bash
mkdir -p $HOME/skillwork && cat > $HOME/skillwork/coupang.json << 'ENDJSON'
[{"storeName":"...","ok":true,"reason":"","apiTotal":0,"collected":0,"ratingFail":0,"lowScore":[]}, ...]
ENDJSON
```

기록 직후 `python3 -c "import json;json.load(open(...))"`로 파싱되는지 한 번 확인한다 — 읽기 단계에서 잘린 조각을 붙였다면 여기서 잡힌다. 다만 **파싱 검증은 잘림만 잡는다.** 빈 `lowScore`가 진짜인지 실패인지는 `ok` 플래그만이 구분한다.

`$HOME/skillwork`는 사용자에게 보이지 않는 세션별 작업 공간이다(세션이 끝나면 사라진다 — 그래서 백업은 여기 두지 않는다). 사용자 폴더에 임시 파일을 만들지 않는다.

### 3-2. 저장 스크립트

시트: **"전체" 단일 시트**. 열: `매장명 | 날짜 | 별점 | 주문번호 | 주문메뉴 | 리뷰내용`. 날짜는 `YYYY-MM-DD`(배민 스킬과 동일 형식)이고, **`날짜`는 리뷰 작성일(`createdAt`)**이다(2026-09-23 변경 — 그전엔 주문일). 헤더명은 `날짜` 그대로 둔다.

동기화 정책 — **`ok === true`인 매장에만 적용한다.** 그 매장의 행 중 **이번 수집 결과에 주문번호가 없는 행**을 삭제한다. 범위 밖으로 밀려난 리뷰, 삭제된 리뷰, 게시중단(SUSPEND)·차단(BLIND)으로 바뀐 리뷰(수집 대상은 `statusType=EXPOSE`뿐 — 2026-09-23 실측), 4~5점으로 수정된 리뷰가 전부 여기에 들어간다.

**엑셀의 `날짜` 열로는 삭제를 판정하지 않는다 — 삭제는 주문번호 대조만으로 한다.** `날짜` 열은 2026-09-23부터 리뷰 작성일(`createdAt`)이라 API의 `startDateTime` 기준과 같아졌지만(그전엔 주문일 `orderedAt`이라 둘이 달랐다 — 2026-09-09 실측: 수집 580건 중 58건이 주문일만 범위 밖, 2026-09-23: 469건 중 43건), 날짜 규칙을 다시 넣으면 경계·시간대 차이로 매 회차 삭제→재추가 오보고("신규 1건, 삭제 1건")가 되살아난다. 주문번호 대조만으로 범위 밖 행은 이미 지워지므로 날짜 규칙은 불필요하다. **이번 수집에 있는 기존 행의 `날짜`는 이번 값으로 덮어쓴다** — 주문일로 저장돼 있던 옛 행이 리뷰 작성일로 바뀐다. `YYYY-MM-DD`로 읽히지 않으면 옛 값을 두고 `date_unparsed`로 세어 경고한다.

`ok !== true`인 매장의 행은 **읽지도 쓰지도 않는다.** 삭제도, 신규 추가도 하지 않고 그대로 둔다. 정상 수집된 매장이 하나도 없으면 파일을 열기만 하고 저장 없이 종료한다.

엑셀은 "최근 6개월 현황"이며(2026-10-17 변경 — 2026-09-23부터 3개월, 그전엔 1개월), 과거 리뷰가 지워지는 것은 의도된 동작이다. 3개월→6개월로 넓힌 뒤 **첫 실행**에서는 약 91~180일 전 저점수가 한꺼번에 "신규"로 들어온다 — 예상된 1회성 동작이다.

**이번 수집에 있는 기존 행의 `별점` · `리뷰내용`도 이번 값으로 바꾼다(2026-12-11 — 그전엔 날짜만).** 저점수 안에서 별점이 바뀌거나(3→1) 손님이 글을 고치면 엑셀이 옛 값으로 남아, 쿠팡 게시중단의 사전 대조가 `PRECHECK 다름`으로 막히고 다시 수집해도 풀리지 않았다(2026-11 김치찜 1VM52L 본문). 규칙:
1. `ok === true` 매장의, 이번 수집에 주문번호가 있는 행만 바꾼다. `ok !== true` 매장의 행과 JSON에 없는 매장 이름의 행은 한 칸도 안 바꾼다. 신규·삭제 판정(주문번호 대조)은 그대로다.
2. 이번 별점을 못 읽었으면(`?점` — 본문 앞에 `[별점확인필요] `가 붙어 온다) 그 행은 별점·본문 **둘 다 그대로** 둔다. 옛 칸이 `?점`이고 이번에 읽혔으면 둘 다 바꾼다.
3. 본문은 양쪽을 정규화(`None` → 빈 글 · `\r\n`/`\r` → `\n` · 32,767자 자르기)한 뒤 다를 때만 바꾸고, 정규화한 이번 본문을 쓴다. 이번 본문이 비었으면 그대로 둔다(openpyxl 왕복에서 `''` → `None`, `\r\n` → `\n`이 되어 정규화 없이 비교하면 매회 헛 갱신).
4. 바꾼 별점은 `star()`가 만든 `★…☆` 5글자 꼴이다(두 게시중단 `candidates.py`가 읽는 꼴).
5. 바꾼 행은 저장 결과 `updated_rows`(매장 · 주문번호 · `[옛 별점, 새 별점]` · `[옛 본문 전문, 새 본문]`)에 남고 최종 보고에 한 줄씩 나열한다 — 조용히 바뀌지 않고, 보고만으로 되돌릴 수 있게. 저장 뒤 검증(`verified`)은 바꾼 칸도 다시 읽어 본다.

**관찰 한 줄(2026-12-11)**: 저장 스크립트가 돌 때마다(정상 매장 0이라 저장하지 않을 때도) 엑셀과 같은 폴더의 `리뷰수집_관찰.jsonl`(운영 `D:\review\리뷰수집_관찰.jsonl`)에 한 줄(JSON)을 덧붙인다 — 매장별 판정·건수 · 저장 결과(신규·삭제·별점 갱신·본문 갱신·행 수·검증) · `sec_total`(Step 0 → 저장 끝 초, Step 0 넷째 줄이 남긴 시각이 없거나 3시간 넘게 낡았으면 `null`) · `extra`. 결과 출력 **뒤에** 쓰고, 실패하면 stderr에 `[WARN] 관찰 기록 실패` 한 줄만 남긴다 — 저장 결과·종료 코드는 그대로다. `extra`는 스크립트가 모르는 것만 모델이 셋째 인자(짧은 JSON 한 줄, 작은따옴표로 감쌈 — 값 안에 작은따옴표를 넣지 않는다)로 넘긴다: `{"conc":<Step 2 의 지금 CONC 값>,"retry":<결과 읽기의 재시도 줄 배열 그대로>,"login":<이번에 로그인을 요청한 수>,"recall":<스킬·저장을 다시 부른 수>}`. 아래 블록의 셋째 인자는 **꼴 예시다 — 그대로 넘기지 말고 이번 회차 값으로 바꾼다**(예시를 그대로 옮기면 재시도가 있어도 `retry: []` 로 조용히 틀린다). 빠지거나 깨져도 줄은 쌓인다(`extra: null`). 리허설은 이 절을 돌지 않는다 — 리허설 관찰 줄은 `/q-review-all`의 신규 대조 블록이 쓴다.

```bash
python3 - "$HOME/skillwork/coupang.json" "$HOME/mnt/review/쿠팡_저점수리뷰.xlsx" '{"conc":4,"retry":[],"login":0,"recall":0}' << 'ENDPY'
import json, sys, re, os, time
from datetime import date, datetime
import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.styles.numbers import FORMAT_TEXT

DATA, XLSX = sys.argv[1], sys.argv[2]
EXTRA = sys.argv[3] if len(sys.argv) > 3 else None   # 관찰 줄 extra(모델이 넘기는 짧은 JSON) — 없거나 깨지면 null
HEADER = ['매장명','날짜','별점','주문번호','주문메뉴','리뷰내용']
WIDTHS = [24,14,10,16,40,60]

def star(n):
    try: n = int(n)
    except: return '?점'
    return '★'*n + '☆'*(5-n) if 1 <= n <= 5 else '?점'

def parse(s):
    m = re.match(r'(\d{4})-(\d{2})-(\d{2})$', str(s or '').strip())
    return date(int(m.group(1)), int(m.group(2)), int(m.group(3))) if m else None

def norm_text(v):
    # 본문 비교·쓰기용 정규화(2026-12-11) — openpyxl 왕복에서 '' → None, \r\n → \n 이 된다
    return str(v or '').replace('\r\n', '\n').replace('\r', '\n')[:32767]

def observe(stores, save):
    """관찰 한 줄(2026-12-11) — 결과 출력 뒤에 부른다. 실패해도 저장 결과·종료 코드는 그대로, stdout 에는 아무것도 안 찍는다."""
    try:
        sec = None
        t0p = os.path.join(os.path.dirname(os.path.abspath(DATA)), 'coupang.t0')   # Step 0 넷째 줄이 남긴 시작 시각
        try:
            with open(t0p, encoding='utf-8') as f: el = int(time.time()) - int(f.read().strip())
            if 0 <= el <= 3 * 3600: sec = el
        except Exception: pass
        try: os.remove(t0p)
        except Exception: pass
        try: extra = json.loads(EXTRA) if EXTRA else None
        except Exception: extra = None
        line = {'v': 1, 'ts': datetime.now().astimezone().isoformat(timespec='seconds'), 'platform': 'coupang', 'rehearsal': False,
                'stores': [{'name': s.get('storeName'), 'ok': s.get('ok') is True, 'reason': s.get('reason', ''),
                            'total': s.get('apiTotal'), 'collected': s.get('collected'),
                            'low': len(s.get('lowScore') or []), 'warn': s.get('warn', '')} for s in stores],
                'save': save, 'sec_total': sec, 'extra': extra}
        with open(os.path.join(os.path.dirname(os.path.abspath(XLSX)), '리뷰수집_관찰.jsonl'), 'a', encoding='utf-8') as f:
            f.write(json.dumps(line, ensure_ascii=False, default=str) + '\n')
    except Exception as e:
        try: print(f'[WARN] 관찰 기록 실패 ({type(e).__name__}: {e})', file=sys.stderr)
        except Exception: pass

with open(DATA, encoding='utf-8') as f:
    stores = json.load(f)

# ok가 정확히 True인 매장만 동기화 대상이다. 키가 없으면 실패로 본다(기본값 실패).
ok_stores = [s for s in stores if s.get('ok') is True]
skipped   = [s for s in stores if s.get('ok') is not True]
skip_names = {s['storeName'] for s in skipped}

if not ok_stores:
    print(json.dumps({'saved': False, 'reason': '정상 수집된 매장이 없어 저장하지 않음',
                      'skipped': [[s['storeName'], s.get('reason','')] for s in skipped]}, ensure_ascii=False))
    observe(stores, {'saved': False})   # 저장하지 않은 회차도 관찰 줄은 남긴다(출력 뒤)
    sys.exit(0)

try:
    wb = openpyxl.load_workbook(XLSX); print('[OK] 기존 엑셀 로드', file=sys.stderr)
except FileNotFoundError:
    wb = openpyxl.Workbook()
    if 'Sheet' in wb.sheetnames: del wb['Sheet']
    print('[OK] 새 엑셀 생성', file=sys.stderr)

if '전체' in wb.sheetnames:
    ws = wb['전체']
else:
    ws = wb.create_sheet('전체'); ws.append(HEADER)

if '삭제' in wb.sheetnames: wb.remove(wb['삭제'])   # 예전 버전이 만들던 시트 정리

rows = [list(r) for r in ws.iter_rows(min_row=2, values_only=True) if any(v not in (None,'') for v in r)]

current = {s['storeName']: {str(x['orderNo']).strip(): x for x in s.get('lowScore', [])} for s in ok_stores}

kept, deleted, untouched, date_updated, date_unparsed = [], 0, 0, 0, 0
star_updated, text_updated, updated_rows, deleted_rows = 0, 0, [], []
for r in rows:
    name, no = str(r[0] or '').strip(), str(r[3] or '').strip()
    if name in skip_names:            # 확인 필요 매장 — 손대지 않는다
        kept.append(r); untouched += 1; continue
    # 날짜 열로는 판정하지 않는다 — 삭제는 주문번호 대조만. (날짜 열은 2026-09-23부터 리뷰 작성일)
    # 이번 수집에 없는 주문번호만 지운다. 범위 밖·삭제·게시중단·4~5점 수정이 전부 여기 걸린다.
    missing = name in current and no not in current[name]
    if missing:
        deleted += 1; deleted_rows.append([name, no, r[1], r[2]]); continue
    if name in current:
        x = current[name][no]
        # 이번 수집에 있는 행 — 날짜(리뷰 작성일)를 이번 값으로 덮어쓴다. YYYY-MM-DD 로 읽힐 때만.
        nd = str(x.get('reviewDate', '')).strip()
        if parse(nd):
            if str(r[1] or '').strip() != nd: date_updated += 1
            r[1] = nd
        else:
            date_unparsed += 1
        # 별점·본문도 이번 값으로(2026-12-11). 이번 별점을 못 읽었으면(?점) 둘 다 그대로 — 본문에 [별점확인필요] 머리가 붙어 온다.
        ns = star(x.get('stars'))
        if ns != '?점':
            old_star, old_text, nt = r[2], r[5], norm_text(x.get('reviewText'))
            s_chg = str(r[2] or '').strip() != ns
            t_chg = nt.strip() not in ('', '(텍스트 없음)') and nt != norm_text(r[5])   # 이번 본문이 비었거나 자리표시('(텍스트 없음)' — 수집 JS 가 빈 본문에 넣는 글)면 그대로
            if s_chg: r[2] = ns; star_updated += 1
            if t_chg: r[5] = nt; text_updated += 1
            if s_chg or t_chg:
                updated_rows.append({'store': name, 'key': no, 'star': [old_star, ns] if s_chg else None,
                                     'text': [old_text, nt] if t_chg else None})
    kept.append(r)

existing = {(str(r[0]).strip(), str(r[3]).strip()) for r in kept}
new = []
for s in ok_stores:
    for x in s.get('lowScore', []):
        no = str(x.get('orderNo','')).strip()
        if not no: continue
        key = (s['storeName'], no)
        if key in existing: continue
        existing.add(key)
        new.append([s['storeName'], x.get('reviewDate',''), star(x.get('stars')), no,
                    x.get('menu',''), x.get('reviewText','')])

data = kept + new
data.sort(key=lambda r: (parse(r[1]) or date(1970,1,1)))

# 셀 값만 None으로 비우면 빈 행이 남아 max_row가 계속 부풀고 파일이 커진다.
if ws.max_row >= 2:
    ws.delete_rows(2, ws.max_row - 1)

ws.row_dimensions[1].height = 20.0
for i, w in enumerate(WIDTHS, start=1):
    ws.column_dimensions[chr(64+i)].width = w
fill = PatternFill(patternType='solid', fgColor='2F5496')
for c in ws[1]:
    c.font = Font(name='Arial', bold=True, color='FFFFFF')
    c.fill = fill
    c.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)

align = Alignment(horizontal='center', vertical='center', wrap_text=True)
for i, row in enumerate(data, start=2):
    ws.row_dimensions[i].height = 40.0
    for j, v in enumerate(row, start=1):
        c = ws.cell(row=i, column=j)
        if j == 4:
            c.value = str(v); c.number_format = FORMAT_TEXT   # 주문번호는 텍스트 강제
        else:
            c.value = v
        c.alignment = align; c.font = Font(bold=False)

try:
    wb.save(XLSX); saved = XLSX
except Exception as e:
    # 세션별 홈($HOME/skillwork)은 세션이 끝나면 접근 불가라 사용자 폴더의 backup/ 에 둔다
    bdir = os.path.join(os.path.dirname(os.path.abspath(XLSX)), 'backup'); os.makedirs(bdir, exist_ok=True)
    saved = os.path.join(bdir, '쿠팡_저점수리뷰_저장실패_' + date.today().strftime('%Y%m%d') + '.xlsx')
    wb.save(saved)
    print(f'[WARN] 원본 저장 실패 ({e}) → {saved}', file=sys.stderr)

# 저장 후 검증(2026-09-23) — 파일을 다시 열어 행수와 (매장명,주문번호) 집합이 kept+new 와 같은지 본다.
# 2026-12-11: 별점·본문을 바꾼 행은 그 두 칸도 다시 읽어 본다.
# 다르면 오류로 보고만 한다(저장 취소는 하지 않는다 — Step 0 백업이 있다).
key = lambda r: (str(r[0]).strip(), str(r[3]).strip())
expected = {key(r) for r in data}
upd_keys = {(u['store'], u['key']) for u in updated_rows}
try:
    ws2 = openpyxl.load_workbook(saved)['전체']
    rows2 = [r for r in ws2.iter_rows(min_row=2, values_only=True) if any(v not in (None,'') for v in r)]
    got = {key(r) for r in rows2}
    want_cells = {key(r): (r[2], norm_text(r[5])) for r in data if key(r) in upd_keys}
    got_cells = {key(r): (r[2], norm_text(r[5])) for r in rows2 if key(r) in upd_keys}
    cell_diff = sum(1 for k in want_cells if got_cells.get(k) != want_cells[k])
    verified = (len(rows2) == len(data) and got == expected and cell_diff == 0)
    verify_msg = '' if verified else f'재열기 행수 {len(rows2)} vs 예상 {len(data)}, 집합 차이 {len(got ^ expected)}건, 갱신 칸 다름 {cell_diff}건'
except Exception as e:
    verified, verify_msg = False, f'재열기 실패: {e}'

print(json.dumps({'saved': True, 'new': len(new), 'deleted': deleted, 'rows': len(data),
                  'untouched_rows': untouched, 'date_updated': date_updated, 'date_unparsed': date_unparsed,
                  'star_updated': star_updated, 'text_updated': text_updated,
                  'verified': verified, 'verify_msg': verify_msg,
                  'synced': [s['storeName'] for s in ok_stores],
                  'skipped': [[s['storeName'], s.get('reason','')] for s in skipped],
                  'saved_to': saved, 'new_rows': new, 'updated_rows': updated_rows, 'deleted_rows': deleted_rows},
                 ensure_ascii=False, default=str))
observe(stores, {'saved': True, 'new': len(new), 'deleted': deleted, 'star_updated': star_updated,
                 'text_updated': text_updated, 'rows': len(data), 'verified': verified})
ENDPY
```

- `saved: false` → 저장하지 않았다. `skipped` 사유를 그대로 사용자에게 알리고 재실행을 안내한다.
- 저장 성공 → `[OK] 엑셀 저장 (신규 N건, 삭제 N건, 총 N행, 검증 통과)`. `skipped`가 비어 있지 않으면 **반드시 함께 보고한다.**
- `verified: false` → 저장된 파일이 예상(kept+new)과 다르다. `verify_msg`를 그대로 보고하고, 실행 전 백업(`backup/`)이 있음을 안내한다. 저장을 되돌리지는 않는다.
- `date_updated > 0` → 기존 행의 날짜가 리뷰 작성일로 갱신된 것(첫 실행 때 옛 주문일 행이 한꺼번에 바뀐다 — 정상). `date_unparsed > 0`이면 "날짜를 읽지 못해 옛 값을 둔 행 N건"으로 경고한다.
- `star_updated` · `text_updated > 0` → 기존 행의 별점·본문을 이번 수집 값으로 바꾼 것(2026-12-11 — 손님이 별점·글을 고친 리뷰). `updated_rows`를 최종 보고에 한 줄씩 그대로 옮긴다(옛 본문 전문 포함 — 줄이지 않는다). 2026-12-11 판의 첫 실행은 김치찜 1VM52L 본문 갱신 1건이 예상된 1회성이다(그때까지 1VM52L 이 노출 중이면 — 12/11 리허설에서 아직 노출 · 본문이 엑셀과 다름을 확인).
- `deleted_rows` → 지운 행(매장 · 주문번호 · 날짜 · 별점). 최종 보고의 "삭제 N건" 뒤에 그대로 적는다 — 저장 스크립트에 삭제 행 출력을 따로 끼워 넣지 않는다.
- stderr의 `[WARN] 관찰 기록 실패` → 저장과 무관하다. 저장 결과대로 보고하고 그 줄을 최종 보고 끝에 한 줄 덧붙인다.
- `saved_to`가 `backup/…저장실패…` 경로면 → 원본에 쓰지 못한 것이다. 엑셀을 닫고 다시 실행해달라고 알린다.

---

## Step 4: 정리

```
tabs_close_mcp(tabId=<탭ID>)
```

---

## 최종 보고 형식

```
조회 기간: YYYY-MM-DD ~ YYYY-MM-DD (최근 6개월)

| 매장 | 전체(API) | 수집 | 저점수 | 신규 | 별점분포(1~5) | 상태 |
|---|---|---|---|---|---|---|
| 김치찜의 정석 | N건 | N건 | N건 | N건 | .../... | 정상 |
| 참 제육 | ... | | | | | ⚠️ 확인필요: <reason> |
| 퍽퍽살이 싫어 내가 만든 곱도리 | ... | | | | | 정상 — <warn> |

엑셀: 신규 N건 추가, N건 삭제, 총 N행 (검증 통과 / 날짜 갱신 N건 / 별점 갱신 N건 · 본문 갱신 N건)
```

- 별점·본문 갱신이 있으면 엑셀 줄 아래에 한 줄씩: `갱신 — <매장> <주문번호>: 별점 <옛> → <새> · 본문 "<옛 본문 전문>" → "<새 본문>"`(바뀐 칸만). 삭제가 있으면 `삭제 — <매장> <주문번호> <날짜> <별점>`을 한 줄씩.

- `전체(API)` 열은 `apiTotal`을, `수집` 열은 `collected`를 그대로 쓴다. 둘을 합쳐 쓰지 않는다 — 두 값이 벌어지는 것 자체가 신호다. `apiTotal`이 `null`이면 `확인필요`라고 적는다.
- `ok === false`인 매장은 상태 열에 `⚠️ 확인필요: <reason>`을 쓰고, **그 매장은 엑셀에 반영되지 않았음을 한 줄로 덧붙인다**("기존 행은 그대로 두었습니다").
- `warn`이 있으면 상태 열에 `정상 — <warn>`으로 **그대로** 적는다(예: `정상 — 수집 167 > 전체 166 — 수집 중 신규 등록 추정`, `정상 — 중복 제거 1건`, `정상 — 서버 일시 오류 재시도 1회`). 줄이지 않는다.
- 엑셀 줄에는 저장 결과의 `verified`(통과/실패 + `verify_msg`)와 `date_updated` · `star_updated` · `text_updated`를 함께 적는다.
- `ratingFail > 0`이면 표 아래에 `별점을 읽지 못한 리뷰 N건 — [별점확인필요] 표시로 저장됨`을 덧붙인다.
- `authExpired`가 있으면 재로그인 안내를 맨 위에 올린다.
- 신규 저점수 리뷰가 있으면 매장별로 내용을 나열한다. 없으면 "신규 저점수 리뷰 없음"이라고만 쓴다. 단 `ok === false`인 매장이 있으면 "없음"이라고 단정하지 말고 "확인 필요"라고 쓴다.

---

## 트러블슈팅

| 증상 | 원인 | 대응 |
|---|---|---|
| 결과 JSON이 끝에서 `[TRUNCATED]` 표식과 함께 끊김 | `javascript_tool` 반환값 1,000자 제한(정확히 1,000자 — 2026-09-23 실측, `browser_batch` 안에서도 실행 단위마다 적용) | 그 결과는 버리고 매장 단위(그래도 넘으면 3건씩)로 나눠 읽는다. 전체를 한 번에 읽는 방식으로 되돌리지 말 것 |
| 한 매장만 저점수가 통째로 사라짐 | 실패를 모르고 빈 `lowScore`로 동기화함 | `ok` 플래그가 살아 있는지 확인. 저장 스크립트의 `ok_stores` 필터를 제거하지 말 것 |
| `apiTotal: null` (확인필요) | `total`/`totalCount`/`totalElements`가 전부 없음 = 응답 스키마 변경 | 로그의 응답 키 목록으로 `pick()` 후보 추가. **`\|\| 0`으로 되돌리지 말 것** — 5건만 긁고 끝난다 |
| `누락 의심 — 수집 N < 전체 M` | 중간 페이지 누락, 또는 수집 도중 리뷰가 삭제·숨김되어 페이지가 한 칸 당겨짐(2026-09-23 실측: 리뷰 1건 추가만으로 모든 페이지 내용이 1칸 밀림) | 재실행. 반복되면 `size`·필터 파라미터 확인. 98% 규칙으로 되돌리지 말 것 — ±1건 오차를 통과시킨다 |
| 상태 열에 `수집 N > 전체 M — 수집 중 신규 등록 추정` / `중복 제거 N건` (`ok` 유지) | 수집 도중 새 리뷰가 달려 페이지가 한 칸 밀림 → 같은 리뷰가 두 페이지에 걸침 | 정상 진행. 새 리뷰는 다음 실행에서 들어온다. 중복은 orderReviewId 로 이미 제거됨 |
| `ratingFail`이 수집 건수와 같음 (`별점 필드 확인 필요 — 전건 파싱 실패`) | `rating` 계열 필드명 변경 | 로그의 응답 키로 `pick()` 후보 추가. 그동안 리뷰는 `[별점확인필요]`로 보존된다 |
| `별점 파싱 실패 N/M — 10% 초과` | 별점 필드가 일부 리뷰에서 바뀌었거나 값 형식이 섞임 | 로그의 응답 키·값 형식 확인. 10% 이하면 `ok` 유지로 정상 진행(엑셀에 `?점` + `[별점확인필요]`) |
| `verified: false` (저장 후 재열기 불일치) | 저장은 됐지만 다시 연 파일의 행수·주문번호 집합이 kept+new 와 다름 — 파일 잠금·동시 편집·openpyxl 오류 | `verify_msg`를 보고하고 `backup/` 의 실행 전 백업으로 되돌릴 수 있음을 안내. 엑셀을 닫고 재실행 |
| Step 1 결과가 `[BLOCKED: Cookie/query string data]` | 반환값에 쿼리 파라미터 2개 이상인 URL이 들어감(로그인 리다이렉트 URL 등) | 로그인 필요로 간주하고 로그인 요청. 반환 JSON에 `location.href`를 넣지 말 것(`path`만). 2026-09-23 실측 |
| `STATUS:403` / 수집 중 403 | `size` 값을 바꿨을 가능성 (WAF 제약) | `size=5` 고정 확인. 403은 중단 조건이 아니다 |
| `STATUS:401` (Step 1) | 시작 시점 인증 만료 | 로그인 요청 후 Step 1 재시작 |
| `인증만료(401) — 수집 도중 세션 종료` | Step 2 진행 중 세션 만료 | 그 매장은 실패 처리되어 엑셀이 보존된다. 재로그인 후 재실행 |
| `API 오류 <code>: <message>` (HTTP 200이지만 `code`≠`SUCCESS`) | 서버가 거절한 요청. 실측: 없는 storeId → `10001 상점 정보를 찾을 수 없습니다`, `statusType` 누락 → `10007 입력 된 정보가 유효하지 않습니다`(틀린 값도 같을 것으로 추정, 미실측) | `error.message`를 그대로 읽는다. 10001이면 매장 정보 표의 storeId, 10007이면 `statusType`·날짜 파라미터를 확인. `1xxxx`는 재시도하지 않는다(같은 답). `5xxxx`는 아래 행 |
| `API 오류 50001: 외부 API 호출을 실패하였습니다.` — 상태 열 `정상 — 서버 일시 오류 재시도 N회`, 또는 사유 끝 `(재시도 N회 뒤)`·`페이지 실패 pN — API 오류 50001: …` | 서버 쪽 일시 오류. 2026-10-17 02:00~10:06 실측: 매장의 6개월 조회를 시작한 뒤 몇 초 안의 앞쪽 페이지(p1~p7)에서 다섯 번(김치찜 기간 변경 사전 실측 p1·실행 p1은 50001, 재수집 p3은 418바이트 봉투 — 같은 회차 최장 응답 1,156ms / 곱도리 재시도 리허설 p6·p7은 50001 → 1초 뒤 다시 불러 정상). 다시 부른 요청은 정상이었고(도입 뒤 한 번은 1초 뒤 재시도도 50001 이라 3초 뒤 두 번째에 받음 — 10-17 10:55 김치찜 p1), 그 밖의 페이지에서는 0회 | 5xxxx는 같은 요청을 1초·3초 뒤 최대 2번 더 부른다(매장당 6번까지 — 설계 근거 참고). `정상 — 재시도 N회`면 그대로 저장 대상이다. 재시도 뒤에도 실패해 `ok:false`면 엑셀 행은 보존된다 — 재실행. 재시도가 매 실행 나오거나 매장당 6번을 다 쓰면 서버 쪽 장애이니 시간을 두고 재실행 |
| `응답 구조 불명: [...]` | (1) `code` 필드가 없는 응답으로 스키마가 바뀜 (2) `code` 검사를 지나쳤는데 `content` 계열 키가 없음 | 사유에 찍힌 키 목록을 본다. `data`·`error`·`code`가 보이면 API 오류 봉투가 그대로 온 것이니 위 행으로. 그 외에는 로그의 응답 키 목록으로 `pick()` 후보 추가 |
| `apiTotal=0`인데 화면엔 리뷰가 보임 | 날짜 파라미터가 안 먹었거나 API 필터 기준이 바뀜 | 3개 매장 모두 0이면 특히 의심. `statusType` 파라미터가 빠진 경우는 0이 아니라 `API 오류 10007`(구버전이면 `응답 구조 불명: ["statusType"]`)로 나타난다(2026-09-09 실측) — 그 행을 볼 것 |
| 특정 매장만 `ok:false` | 그 매장 API 실패 | 나머지 매장은 계속 진행. 그 매장 엑셀 행은 보존됨. 재실행으로 복구 |
| 페이지 수가 매우 많아 오래 걸림 | 6개월 리뷰가 많은 매장 (size=5 고정 — 2026-12-11 실측 3매장 3,363건·674페이지 동시 4 75.8초 · 동시 2 시절 2026-10-17 3,579건·717페이지·166초) | 정상. 폴링 로그의 `받은 페이지/pages`로 진행 확인 |
| 동시 4(2026-12-11) 뒤 `페이지 실패 pN — API 오류 50001: …`(`ok:false`) 또는 수집 중 403 | 떠 있는 요청 4개에 서버 일시 오류가 몰려 매장 재시도 총량 6을 다 썼거나(동시 2 일 때 4 ≤ 6 · 동시 4 일 때 최대 8 > 6), 요청 빈도(약 2.3배)를 WAF 가 막음 | **되돌릴 문턱** — 한 번이라도 나면 Step 2 의 `CONC` 를 2로 되돌린다(설계 근거). `tests/test_step2_k2.js`(K2)의 기대 `CONC` 값(지금 4 · diff 2→4)도 같이 2로 고친다. 그 매장 엑셀 행은 보존됐으니 재실행 |
| 관찰 줄의 `sec_total: null` | Step 0 넷째 줄(`coupang.t0`)이 없거나 3시간 넘게 낡음 — Step 0 을 건너뛴 회차·이어서 재수집한 회차(리허설 줄은 저장 스크립트가 아니라 `/q-review-all` 신규 대조 블록이 쓴다) | 정상. 저장과 무관하다 |
| stderr `[WARN] 관찰 기록 실패` | `리뷰수집_관찰.jsonl` 을 못 엶(잠김·권한·경로) | 저장 결과는 그대로다. 보고 끝에 한 줄 덧붙인다 |
| 저장 결과 `text_updated` 가 매 회차 같은 행에서 나옴 | 본문 정규화가 빠졌거나(헛 갱신) 사이트가 매번 다른 본문을 줌 | `norm_text` 가 비교·쓰기 둘 다에 쓰이는지 확인. `updated_rows` 의 옛·새 본문을 나란히 본다 |
| 저장은 됐는데 파일이 계속 커짐 | 빈 행 누적 | `delete_rows`를 쓰는지 확인 |
| 날짜가 `날짜없음`으로 저장됨 | 날짜 필드명 변경(`createdAt` → `reviewedAt` → `orderedAt` → `orderDate` 순으로 찾는다) | `norm()`의 `pick()` 후보에 새 필드 추가 |
| 첫 실행에서 `date_updated`가 기존 행 수만큼 나옴 | 2026-09-23 이전엔 `날짜` 열이 주문일이었고 이제 리뷰 작성일로 덮어씀 | 정상. 한 번만 일어난다 |