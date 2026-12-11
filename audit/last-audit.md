# 점검 기준선

점검일: 2026-09-23 (2회차 — 진단만. 수정은 사용자가 항목을 고른 뒤 별도 회차)
결함 3건 / 개선안(정확성) 5건 / 속도 개선안 3건(후보 1건 포함) / 인용불가로 제외 0건
직전 기준선 대비: 해결 5건(결함 1·2·3 + 개선안 1·2 — 저장소·설치본에 수정 원문 실재, 실측 재현), 미해결(이월) 3건(개선안 1·2·3 → 이번 순위 갱신), 근거없음 0건, 신규 결함 3건
점검 대상: 저장소 `SKILL.md` 495행(`wc -l`; 마지막 줄 개행 없음 → 실제 줄 수 496. **아래 행 번호는 실제 줄 번호 = Read 도구 번호**), md5 `abeb17eb030fbd03a483a398cd7d0401` — 설치본(`/root/.claude/skills/synced/<id>/coupang-review/SKILL.md`)·사용자 폴더 `coupang-review.skill`(09-09 11:16) 안 SKILL.md 와 **셋 모두 동일**(frontmatter `name: coupang-review` 따옴표 없음, 본문 md5 `34b264e3…` 동일) /
          실제 실행: 3매장 전부 Step 0~2 + 결과 읽기(Step 3 은 실제 파일 대상 미실행, 저장 스크립트는 엑셀 **사본** dry-run 5종) /
          엑셀 백업: `$HOME/mnt/claude/backup/쿠팡_저점수리뷰_20260923_060257.xlsx`(Step 0 백업 블록 실동작, 원본 md5 `5508d87b1ad9e6f66c22a34f24a2971f` mtime 2026-09-20 01:33:49 UTC — 점검 전후 4회 확인 불변) /
          브라우저: Claude in Chrome(크롬 확장)만 사용. 시작 시 로그인 상태(`STATUS:200`), 수집 중 401 없음. P6 로그아웃은 사용자가 수행. 점검 모델: Claude Fable 5.1(Cowork 클라우드)
1차 커밋(진단): `audit/last-audit.md` 만. `SKILL.md`·`checklist.md` 는 손대지 않았다. 사용자 폴더에 사본 `coupang-review_last-audit_2026-09-23.md` 도 내려놓았다.
2차 커밋(수정 회차, 같은 날 같은 세션 — 사용자 지시): 사용자가 고른 결함 1·2·3 + 개선안 ①②④ + 날짜 열 `createdAt` 전환 + 속도 S2·S5(i) + 개정안 10 + frontmatter `name` 따옴표를 저장소 `SKILL.md`(495→563행, `wc -l`)에 반영, 점검표 개정안 1~14 (14 = 개선안 ④(날짜 열 `createdAt`) 채택에 따라 점검표 A 항목·[의도된 동작]·"되돌리면 안 되는 것" 표의 날짜 열 서술을 "둘 다 `createdAt`"으로 갱신 — 수정 회차에서 사용자 지시로 신설, 번호는 2026-09-23 기록 정정 회차에 부여) 를 `audit/checklist.md`(v3, 381→441행)에 반영, 이 파일에 "수정 기록" 절 추가. **재패키징·재업로드는 하지 않았다** — 검증은 다른 세션에서 받고, 그 뒤 사용자가 직접 한다. 그 전까지 설치본은 진단 시점 버전(md5 `abeb17eb…`)이다.
검증 회차(다른 세션, 2026-09-23): 재현 실패 0건, `.skill` 패키징(패키징 전후 md5 동일) → 사용자 재업로드 완료. 아래 "검증 회차 결과 기록" 절.
3차 커밋(기록 정정 회차, 2026-09-23 — 사용자 지시): 검증 회차 지적의 기록 문구만 `audit/` 두 파일에서 정정. `SKILL.md` 무변경, 재패키징·재업로드 없음. 시작 시 설치본 = 저장소 실측(563행, md5 `71068968f4b3b99a792cb625a99a658c`, 2행 `name: "coupang-review"`) — **저장소에 따옴표 형태를 둔 뒤 재업로드하면 설치본 md5 가 저장소와 같다(2026-09-23 실측).** 아래 "기록 정정" 절.

> 이번 회차의 두 목표(사용자 지시): ① 정확성 — 빠뜨리거나 잘못 읽는 리뷰 0건인지, ② 속도 — 같은 결과를 더 짧은 시간·더 적은 도구 호출로. 우선순위는 점검표 안전 규칙 > 이번 지시의 범위 > 정확성 > 속도. 속도 개선안은 "결과 집합이 현재 코드와 동일"이라는 실측이 있는 것만 올렸다(S4). 실측 없는 절감치는 [추론]으로 표시하고 "후보"로만 뒀다(S5).

## 시작 전 확인 결과

- 토큰: 지시문에 그대로 들어옴(대화에 남음). **작업이 끝나면 GitHub 에서 폐기할 것.** 파일·remote 어디에도 남기지 않았다.
- 정본 대조: 저장소 = 설치본 = 사용자 폴더 `.skill` 내 SKILL.md, md5 `abeb17eb…`, 495행(wc -l). 사용자 참고값(2026-09-20 확인)과 일치. backup/ 의 `coupang-review_20260909_111655.skill` 은 정정 전 구버전(`c9753868…`)이라 대조 대상 아님.
- 엑셀 백업: Step 0 원문(39행) → `UNLOCKED`, 백업 블록(50행) → `백업 완료: 쿠팡_저점수리뷰_20260923_060257.xlsx`(md5 원본과 동일).
- Step 0 자동 백업의 실사용 근거: 사용자 폴더 `backup/` 에 `쿠팡_저점수리뷰_20260911_063400 · 20260912_015529 · 20260919_072730 · 20260920_013154.xlsx` 4건이 점검과 무관한 실제 실행에서 쌓여 있음 → 지난 회차 개선안 2 는 실사용에서 돌고 있다.
- 기준선: `audit/last-audit.md` 있음(2026-09-09 회차 + 수정·기록정정·정정 회차). 배민 저장소(`baemin-review-skill` HEAD f57cc88, `audit/last-audit.md` 764행)도 clone 해 P7 대조에 썼다.
- 사용자 폴더 CLAUDE.md 의 coupang-review v2~v8 이력은 2026-09-05 개정 이전 구조라 참고만. 단 v3(2026-06-22)의 "`Promise.all` 병렬 시 API 가 잘못된 total 반환(곱도리 total=45, 실제 261)" 은 S4 판정에 반영했다 — 그때는 **매장×페이지 전부 동시**(`Promise.all(stores.map(fetchStore))` + `Promise.all(pageNums.map(...))`)였고 total 을 그 병렬 응답에서 읽었다. 이번 S4 는 page 1 단독 → 2페이지 이후 동시 2개, total 은 page 1 에서만 읽는 설계라 조건이 다르다.
- 현재 엑셀(점검 전): 6행 — 김치찜 114SR5(08-06)·0E0R5H(09-09)·02LD1V(09-14), 곱도리 14D7ZC(08-18), 참 제육 2VXGS1(08-27)·0FJ8NT(09-11). 매장명 분포 3/1/2 로 수집 3매장과 일치(N-3 조건 해당 0건).

## 직전 기준선 판정

| 항목 | 판정 | 근거(지금 원문·실측) |
|---|---|---|
| 결함 1 (`too_old` 날짜 규칙) | **해결됨** | 315행 `그 매장의 행 중 **이번 수집 결과에 주문번호가 없는 행**을 삭제한다.` / 317행 `**엑셀의 \`날짜\` 열로는 삭제를 판정하지 않는다.**` / 382행 `missing = name in current and no not in current[name]`. `too_old`·`cutoff`·`months_back`·`calendar` 잔존 0건. [실측] T2 dry-run `{"new":1,"deleted":3,"rows":4}` — 삭제 3건은 전부 실제 사유(114SR5·14D7ZC 는 리뷰 작성일이 범위 밖, 0E0R5H 는 게시중단(SUSPEND) 전환), 오보고 0건 |
| 결함 2 (잘림 서술) | **해결됨** | 23행 `예외는 없고 끝에 \`[TRUNCATED]\` 표식과 함께 끊기므로` / 274·276·481행 표식 기준. `끝이 끊긴` 0건, `조용히/오류 없이` 는 28·31행 "조용히 0건" 원칙 2건뿐. [실측] `'A'.repeat(1000)+'\|END'` → 1,000자 뒤 `[TRUNCATED]`(ASCII·한글 동일, 정확히 1,000자) |
| 결함 3 + 개선안 1 (API 오류 봉투) | **해결됨** | 131~132행 `if (j && typeof j === 'object' && 'code' in j && j.code !== 'SUCCESS') return { ok: false, apiError: true, error: \`API 오류 ${j.code}: …\` }` / 157행 `first.apiError ? first.error : 'p1 실패 ' + first.error` / 490~492행 트러블슈팅 3행. [실측] storeId=1 로 실제 `page()`/`one()` 경로 실행 → `reason: "API 오류 10001: 상점 정보를 찾을 수 없습니다."`, `_log` 동일 문장 |
| 개선안 2 (Step 0 자동 백업) | **해결됨 + 실사용 확인** | 47~53행 백업 문단·블록. [실측] 오늘 실동작 + backup/ 에 9/11·9/12·9/19·9/20 실사용 백업 4건 |
| 이월 개선안 1 (`apiTotal===null` 경로 reason 구분) | **미해결(이월)** | 174~181행 `for (let p = 2; p <= MAX_PAGES; p++) { … if (!c.length) break; … }` 에 상한 도달 표식 없음, 225행 `else if (apiTotal === null) { ok = false; reason = '총건수 확인 필요 — total 계열 필드를 못 읽음'; }` 가 226행 `failedPages` 검사보다 앞. 이번에도 조건은 만들지 않음(코드상 명확, `ok=false` 라 저장은 막힘) |
| 이월 개선안 2 (저장 후 재열기) | **미해결(이월)** | 3-2 스크립트는 434~437행 `print(json.dumps({'saved': True, …}))` 로 끝나고 재열기 없음. [실측] 점검자가 dryrun_T2.xlsx 를 다시 열어 4행 = `kept 3 + new 1` 확인 — 스크립트가 하면 될 일 |
| 이월 개선안 3 (`ratingFail` 비율·`collected≠apiTotal`) | **미해결(이월) → 순위 1 로 상향** | 227행 `else if (apiTotal > 0 && all.length < apiTotal * 0.98)` / 228행 `ratingFail === all.length`. [실측] 페이지 밀림 재현(아래 개선안 ①): 수집 중 리뷰 1건 추가·삭제로 생기는 ±1건 오차를 98% 규칙이 통과시키고 orderReviewId 중복도 검사하지 않는다 |
| 정정 회차 N-3 (모르는 매장 행 영구 잔존) | **의도된 동작 유지** | 엑셀 6행 매장명 분포 김치찜 3 / 곱도리 1 / 참 제육 2 = 수집 3매장. 해당 0건 |
| "다음 회차에서 대조할 것" — 495행 유지·백업 문장 4곳·잘림 5곳 | **전부 확인** | `grep 백업` 47·50·53·309행 4건(전부 자동 백업 체계와 일관), `grep 잘리면\|잘린\|TRUNCATED` 23·274·276·307·481행 5건(표식 기준 4곳 + 307행 파싱 검증) |
| 〃 — 응답 스키마 3키/4키/18키 | **동일** | 최상위 `data, error, code` / `data` `content, pageNumber, pageSize, total` / 리뷰 18키 순서까지 동일. 신규 관측: `orderType` 값 `PICKUP`(김치찜 1·참 제육 1, 9/9 는 `REGULAR` 만) |
| 〃 — `createdAt` 최소값 = startDate | **유지** | 3매장 모두 `2026-08-23`(= startDate). `orderedAt` 최소 08-06 / 07-30 / 08-02 |
| 〃 — `size=10` 재실측 안 함 | **준수** | 대신 UI 가 보내는 요청을 기록: UI 도 `size=5` 를 쓴다(아래 S3) — WAF 허용값의 근거 |
| 〃 — `[TRUNCATED]` 계속 붙는지 | **붙음** | 위 결함 2 행 |
| 〃 — 폴링 소요 | **갱신** | 96페이지 40.3초(9/9: 119페이지 54초). 아래 속도 기준선 |
| 〃 — isLogin 정규식·`[BLOCKED]` 주석(2회 연속 [추론]) | **둘 다 [실측] 완료** | 아래 P6 · 결함 2 |

## 결함

행 번호는 496줄(실제 줄 수, Read 도구 번호) 기준. 심각도 순.

| # | 심각도 | 위치(절·함수) | 행 | 문제 원문(그대로) | 실측/추론 | 왜 틀렸는지 | 수정 방향 |
|---|---|---|---|---|---|---|---|
| 1 | 중 | Step 0 환경 확인 (한 줄 판정) + 백업 블록 | 39, 47, 50 | 39: `ls -d $HOME/mnt/claude && python3 -c "import openpyxl;print('openpyxl ok')" && ls $HOME/mnt/claude/'~$쿠팡_저점수리뷰.xlsx' 2>/dev/null && echo LOCKED \|\| echo UNLOCKED` / 47: `` `UNLOCKED`면 **실행 전 백업**을 사용자 폴더 안에 남긴다. `` / 50: `mkdir -p $HOME/mnt/claude/backup && if [ -f "$HOME/mnt/claude/쿠팡_저점수리뷰.xlsx" ]; then cp … else echo "백업 대상 없음(첫 실행)"; fi` | [실측] 조건 재현 (PC, `device_bash`) | **폴더·openpyxl 이 없어도 마지막 `\|\| echo UNLOCKED` 가 찍혀 통과한다**(배민 2026-09-09 결함 3 과 동일). 재현: (a) 없는 경로 `$HOME/mnt/NOPE_없는폴더` 로 39행 실행 → stderr `ls: cannot access …: No such file or directory` 뒤 **`UNLOCKED`, exit 0**. (b) `import openpyxl_없는모듈` 로 모사 → `ModuleNotFoundError` 뒤 **`UNLOCKED`, exit 0**. (c) 마운트 폴더가 없는 HOME 에서 39→50행 연쇄: `UNLOCKED` → 50행의 `mkdir -p` 가 **마운트되지 않은 로컬 경로에 `mnt/claude/backup` 을 새로 만들고** `백업 대상 없음(첫 실행)` 출력 → 그 경로로 3-2 저장 스크립트를 돌리면 `[OK] 새 엑셀 생성`, `{"saved": true, "new": 4, "rows": 4}` — 사용자에게는 보이지 않고 세션 종료와 함께 사라지는 파일에 "저장 완료"로 보고된다. 43행의 "`device_bash` 자체가 실패하면" 분기는 도구 실패만 잡고 마운트 부재는 못 잡는다. 실제 엑셀은 건드리지 않았다(md5 불변) | 배민(2026-09-09 결함 3 수정)처럼 세 줄로 분리: `[ -d "$HOME/mnt/claude" ] && echo FOLDER_OK \|\| echo NO_FOLDER` / `python3 -c "import openpyxl" 2>/dev/null && echo OPENPYXL_OK \|\| echo NO_OPENPYXL` / `[ -e "$HOME/mnt/claude/~\$쿠팡_저점수리뷰.xlsx" ] && echo LOCKED \|\| echo UNLOCKED`. 47행을 "`FOLDER_OK`·`OPENPYXL_OK`·`UNLOCKED` 셋 다일 때만 백업·진행, `NO_FOLDER` 면 43행 분기(채팅 표만)로, `NO_OPENPYXL` 이면 설치 안내" 로. 50행 `mkdir -p` 는 `FOLDER_OK` 뒤에만 |
| 2 | 하 | Step 1 로그인 확인 (주석 vs 반환 필드) + 판정 규칙 | 68~69, 73, 82 | 68~69: `// 결과에 URL(쿼리스트링)을 담지 않는다 — 담으면 브라우저 도구가 [BLOCKED]로 결과 자체를 막아` `// 실제 상태 코드(401 등)를 못 본다. 상태 코드만 돌려준다.` / 73: `JSON.stringify({ st, url: location.href, isLogin: /login\|signin\|auth\|oauth\|account\|member/i.test(location.href),` / 82: `결과가 \`[BLOCKED:\`로 시작하면 무시하고 진행한다.` | [실측] 차단 조건 재현, 사이트 조건은 부분 | **주석은 "URL 을 담지 않는다"고 하는데 같은 블록이 `url: location.href` 를 담는다.** 로그아웃 상태에서 매장 URL 로 가면 `https://store.coupangeats.com/merchant/login?redirectUrl=/merchant/management/reviews/780573` 로 리다이렉트되어 `location.href` 에 쿼리스트링이 들어간다(P6 실측). 도구의 차단 규칙을 합성 문자열로 재현: 파라미터 1개(`?a=1`, `?page=1`, `?storeId=780573`, `?redirectUrl=/…`)는 통과, **파라미터 2개 이상(`&` 포함: `?a=1&b=2`, `?redirectUrl=/…&z=1`, 배민의 `?returnUrl=…&__ts=`)은 결과 전체가 `[BLOCKED: Cookie/query string data]`**. 오늘 쿠팡 리다이렉트는 파라미터 1개라 Step 1 원문이 정상 반환됐다(`st: STATUS:401, isLogin: true, hasPw: true`). 쿠팡이 파라미터를 하나 더 붙이는 날 Step 1 결과는 통째로 차단되고, 82행 규칙이 그 결과를 **"무시하고 진행"** 시켜 로그인 확인이 정확히 필요한 순간에 건너뛰어진다(Step 2 가 매장마다 401 을 잡아 `ok:false` 로 끝나므로 데이터 유실은 없지만 3매장 수집 시도 + "재로그인" 안내가 늦어진다). 사이트가 두 번째 파라미터를 붙이는 조건은 만들 수 없었다 — 그래서 심각도 하, 지금 틀린 것은 주석과 코드의 불일치 | 73행 `url: location.href` → `path: location.host + location.pathname`, `isLogin` 도 `location.pathname` 기준(오늘 값 `/merchant/login` 에 `login` 매칭). 82행을 "결과가 `[BLOCKED:` 로 시작하면 **로그인 필요로 간주**해 78행 문구로 요청" 으로(배민 2026-09-20 결함 2 와 같은 수정). 68~69행 주석은 "파라미터 2개 이상인 URL" 로 정밀화 |
| 3 | 하 | 결과 읽기 (인용 블록) — 낡은 수치 | 274 | `매장 하나는 메타데이터 약 200자 + 저점수 1건당 약 100~160자라, 저점수 5건 안팎이면 1,000자 근처이고 그 이상이면 아래처럼 3건씩 읽는다.` | [실측] | 오늘 매장별 JSON 585 / 409 / 218자(저점수 2 / 2 / 0건), 전체 `_res` 1,216자(4건), 요약 102자. 저점수 1건당 **97~239자**(김치찜 1VNPTE 장문 리뷰 239자) — "100~160자" 상한이 낡았다. 장문 리뷰 3건이면 200+3×239 ≈ 917자로 "5건 안팎" 전에 한계에 닿는다. 표식이 붙으면 3건씩 읽는 fallback 이 있어 데이터 유실은 없다(문구 갱신 대상) | `저점수 1건당 약 100~240자(리뷰 길이에 따라)라, 저점수 3~5건이면 1,000자 근처` 로. 2026-09-23 실측 수치를 274행 앞부분(1,243자/5건)과 함께 갱신 |

## 개선안 (정확성, 최대 5)

| # | 내용 | 이유 | 우선순위 |
|---|---|---|---|
| ① (이월 3 확장) | `ok` 판정을 정확 일치로: `all.length < apiTotal` → `ok=false, reason='누락 의심 N/M'`(98% 규칙 대체), `all.length > apiTotal` 또는 **orderReviewId 중복** → `ok` 유지 + 보고에 "수집 중 신규 리뷰 유입 의심" 경고, `ratingFail > all.length * 0.1` → `ok=false`(228행 전건 조건에 추가). 배민 2회차 채택 기준("수집<전체 → ok:false, 초과 → 경고")과 동일 | [실측] 페이지 밀림 재현: 김치찜 수집 직후 리뷰 1건이 추가되자(166→167, 15:06 KST) p33 이 `A[159..163]`(수집 때 `A[160..164]`), p34 가 `A[164..165]`(수집 때 `A[165]`)로 **모든 페이지 내용이 1칸씩 밀렸다.** 수집 도중 이런 추가가 일어나면 1건 중복(collected=apiTotal+1), 삭제가 일어나면 1건 누락(collected=apiTotal−1)인데 227행 `all.length < apiTotal * 0.98` 은 166건 기준 ≥163 을 통과시키고 orderReviewId 중복은 어디서도 검사하지 않는다(204행 `for (const r of all)` 에 dedup 없음). 오늘 3매장은 `uniqIds === n`(166/211/92) 이었다. 저장 스크립트의 `existing` 집합(386행)이 엑셀 중복 행은 막지만 누락은 못 막는다 | 1 |
| ② (이월 2) | 저장 후 엑셀을 다시 열어 행수·(매장명,주문번호) 집합이 `kept + new` 와 같은지 확인하고 `verified` 필드로 출력 | 점검표 D. [실측] dry-run 4종을 점검자가 손으로 재열어 확인했다(T2 4행·T4 6행). 비용 3~4줄 | 2 |
| ③ (이월 1) | `apiTotal === null` 경로에서 `MAX_PAGES` 도달·페이지 실패를 `reason` 에 구분 표기(`총건수 확인 필요(200p 상한 도달)` / `총건수 확인 필요 + 페이지 실패 pN`) | 174~181행 루프에 상한 표식 없음, 225행 검사가 226행보다 앞. `ok=false` 라 저장은 막히니 결함 아님(1회차 판정 유지) | 3 |
| ④ (P3, **사용자 결정**) | 엑셀 `날짜` 열을 `orderedAt`(주문일) → `createdAt`(리뷰 작성일)로 전환(213행 `pick(r, 'orderedAt', 'orderDate', 'createdAt', 'reviewedAt')` 순서 변경). 전환 시 저장 스크립트에서 kept 행의 날짜를 이번 수집값으로 덮어써 한 파일에 두 의미가 섞이지 않게 함. 헤더명 `날짜` 유지 | 아래 P3 수치. 배민 엑셀(리뷰 작성일)과 의미가 맞고 API 범위와 열이 일치한다. 오늘 저점수 4건은 전환 여부와 무관하게 삭제·추가 건수 동일 | 4 |
| ⑤ [추론] | 저장 스크립트가 `kept` 행(382~384행 `missing` 아니면 `kept.append(r)`)을 그대로 두므로 **별점·리뷰내용이 수정된 리뷰가 엑셀에 옛 값으로 남는다.** `current` 에 있는 주문번호는 별점·메뉴·리뷰내용을 이번 수집값으로 갱신하고, 바뀐 건수를 `updated` 로 출력 | API 에 `modifiedAt` 필드가 있어 수정이 실제로 일어난다(값 분포는 이번에 집계하지 않아 [추론]). 4~5점으로 수정된 리뷰는 315행대로 삭제되지만 1점→3점처럼 저점수 안에서 바뀐 것은 반영되지 않는다. ④ 채택 시 같은 갱신 경로를 쓴다 | 5 |

## 속도 기준선 (이번 회차 신설 — 현재 설치본 코드 그대로, 실험 전에 측정)

조회 기간 `2026-08-23 ~ 2026-09-24`(startDate/endDate). 수집 스크립트는 Step 2 원문(93~242행)에 audit-only 1줄만 추가(아래 실행 실측 기록). 페이지별 시간은 스크립트가 아니라 `performance.getEntriesByType('resource')`(Resource Timing, 버퍼 3,000 으로 확장)에서 읽었다 — 판정 로직·페이지 루프 불변. 시각은 페이지 시계(`Date.now()`/`performance.now()`, UTC). `document.hidden` 은 수집 내내 `false`.

| 매장 | apiTotal | collected | ratingFail | 저점수 | 페이지 수 | 페이지당 평균 ms(최소/최대) | 그중 서버 응답(TTFB) 평균 | 매장 소요(초) — 첫 요청 시작→마지막 응답 끝 / `_log` 초 단위 |
|---|---|---|---|---|---|---|---|---|
| 김치찜의 정석 | 166 | 166 | 0 | 2 | 34 | 396.1 (222.8 / 660.8) | 393.9 | 13.5 / 06:05:58→06:06:12 (14) |
| 참 제육 | 211 | 211 | 0 | 2 | 43 | 403.0 (215.9 / 692.8) | 400.0 | 17.4 / 06:06:12→06:06:30 (18) |
| 퍽퍽살이 싫어 내가 만든 곱도리 | 92 | 92 | 0 | 0 | 19 | 410.9 (261.5 / 566.1) | 408.8 | 7.8 / 06:06:30→06:06:38 (8) |
| 합계 | 469 | 469 | 0 | 4 | 96 | 401.6 | ≈399.6 | 38.7 + 매장 간 대기 0.5×3 = **40.3** (06:05:58.72 → `_res` 세팅 ≈06:06:38.97) |

전체 항목:
- 수집 시작→완료(`_log`): `06:05:58 범위 …` → `06:06:38 전체 완료 (ok 3/3)` = 40초(ms 기준 40.25초).
- 폴링: 3회 — ① 06:06:03.73(시작 +5.0초, 지시대로 5초 대기) ② 06:06:19.36(+20.6초) ③ 06:06:43.66(+44.9초) → `DONE`. 지시된 대기는 5·10·10초인데 실제 간격은 15.6·24.3초 — 도구 왕복·해석이 5.6·14.3초 얹힘.
- 완료 시각 vs 폴링이 감지한 시각: ≈06:06:38.97 vs 06:06:43.66 → **감지 지연 4.7초**.
- 결과 읽기: 4회(판정 요약 1 + 매장 3), `browser_batch` 1회 왕복으로 실행(실행 단위마다 585/409/218/102자 전부 정상 반환 — 절단 한계는 실행 단위로 적용됨). 읽기 끝 06:06:55.79.
- 벽시계(navigate 발행 06:04:08.19 클라우드 시계 → 결과 읽기 끝 06:06:55.79 페이지 시계): **167.6초**. 이 중 점검용 준비(Step 2 원문을 bash 로 추출·검증·재확인)가 ≈50초 섞여 있어 스킬 절차만이면 **≈118초**[추론] — 분해: navigate+Step 1 ≈20 · **Step 2 코드 블록 생성·전송 42.0**(배치 발행 06:05:16.66 → 페이지에서 실행 시작 06:05:58.72; 8.1KB) · 수집 40.3 · 감지 지연 4.7 · 결과 읽기 12.1(06:06:43.66→06:06:55.79, 배치 생성 포함). 두 시계는 NTP 동기 가정, 사건 순서는 전부 일관(오차 ≤1초).
- 도구 호출 수(스킬 규정분): **7회** — `tabs_context` 1 · `navigate` 1 · Step 1 JS 1 · Step 2 배치 1(스크립트 + 5초 대기 + 폴링 ①) · 폴링 배치 2(10초 대기 + 폴링) · 읽기 배치 1(JS 4). 브라우저 액션으로 세면 JS 11 + wait 3 = 14. 감사용 추가: JS 2(Resource Timing 버퍼 설정, `READ_END` 시각) + Bash `date` 3.
- 2026-09-09 기준값 대비: 3매장 119페이지 약 55초 → **96페이지 40.3초**(페이지 수 −23, 리뷰 580→469건). 페이지당 450~480ms(누적 역산) → **396~411ms(직접 측정, 그중 TTFB 394~409)**. 폴링 3회(8·28·46초) → 3회(5·20.6·44.9초). 결과 읽기 4회 동일.
- 매장별 orderReviewId 집합(166/211/92, 중복 0)은 같은 오리진 `localStorage` `_audit_A_kimchi`/`_audit_A_cham`/`_audit_A_gopdori` 에 보관해 S4 와 대조했고, 점검 종료 시 삭제했다(로그아웃 후에도 같은 오리진에서 삭제 가능 — 실측).

## 속도 개선안 (최대 5 — 이번 회차 신설)

합격 기준(공통, 사용자 지시): 같은 매장·같은 세션에서 A(현재 코드) / B(후보) 각 1회, **orderReviewId 집합 동일 + apiTotal 동일 + 403·오류 0건**. 실험은 전부 페이지 안 `window` 함수로만 했고 저장소·설치본 SKILL.md 는 건드리지 않았다. S1·S3 는 "개선 대상 아님"으로 판정만 적는다.

| # | 후보 | (a) 현재 코드 원문 | (b) 실측 | (c) 예상 절감 | (d) 정확성 리스크 · 검증 방법 | 판정 |
|---|---|---|---|---|---|---|
| S1 | 페이지당 ≈400ms 정체의 정체 | 123행 `const r = await fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal: ac.signal });` (순차 `await`) | [실측] Resource Timing 96건: duration 평균 396~411ms 중 **TTFB(requestStart→responseStart) 394~409ms = 99%+**, 다운로드 1.1~2.0ms, 연결 ≈1ms, 응답 끝→다음 요청 시작 공백 1.3~1.5ms. UI 가 보내는 같은 요청도 412ms | 0 — 서버 응답 시간이 전부라 **순차 호출로는 못 줄인다** | 해당 없음 | **개선 대상 아님** (S4 로 넘김) |
| S2 | 완료 폴링을 "호출 안에서 완료까지 대기(상한 30초, 250ms 간격)" 로 — `computer wait` 액션 제거 | 247행 `첫 확인은 5초 후, 이후 10초 간격.` / 250~252행 `window._err ? 'ERROR:' + window._err : window._res ? 'DONE' : 'LOG:' + JSON.stringify(window._log.slice(-4))` | [실측] 현재: 감지 지연 4.7초, 폴링 3회, 폴링 간 실제 간격 15.6·24.3초(도구 왕복 포함). 후보 검증(가짜 완료 플래그, 실제 수집과 무관): 12초 뒤 플래그 세팅 → 호출은 **12,257ms 대기 후 정상 반환, 감지 지연 247ms**, CDP 타임아웃 없음 | 40초 수집 기준 폴링 2회(0→30초 `LOG`, 30→40.3초 `DONE`), 감지 지연 4.7→≈0.3초, `wait` 액션 3회 제거 → **≈4~5초 + 도구 호출 1회**. 지시된 대안(첫 15초 후 5초)은 도구 왕복 5~14초가 얹혀 실효 간격이 10~20초로 남아 절감 0~3초·호출 +1~2회라 비권장 | 폴링만 바뀌므로 결과 집합 영향 없음. 상한 30초는 45초 CDP 한계에 15초 여유, 숨김 탭에서 250ms 가 1초로 클램프돼도 상한 유지. 실제 수집과 함께는 미실측 → **수정 회차 검증 항목**(3매장 1회) | **개선안** |
| S3 | 저점수만 요청(별점 필터·정렬) | 119행 `statusType=EXPOSE&startDateTime=${startDate}&exclusiveEndDateTime=${endDate}&size=5` | [실측] 리뷰 관리 화면 UI 관찰: 필터는 **기간**(오늘/최근 1주일/1개월/3개월/6개월/1년 + 날짜 직접 선택)과 **상태**(노출 리뷰/차단 리뷰/게시 중단 리뷰), 탭은 전체/답변/미답변. **별점 필터·정렬 없음**(본문의 별점 문구는 통계 표기 `평균별점` 뿐). UI 조작 시 실제 요청(xmlhttprequest): `storeId=780573&page=1&statusType=EXPOSE&startDateTime=2026-08-23&exclusiveEndDateTime=2026-09-23&size=5`, 차단 리뷰 → `statusType=BLIND`, 게시 중단 리뷰 → `statusType=SUSPEND`. 파라미터를 지어내 보내지 않았다(403 0건) | 0 | 해당 없음 | **해당 없음(UI 에 수단 없음)** |
| S4 | 제한적 동시 호출: page 1 단독 → 2페이지 이후 동시 2개 (사용자 허락 후 참 제육 1회) | 185~186행 `for (let p = 2; p <= pages; p++) { const r = await page(store.id, p);` / 21행 `**매장·페이지 모두 순차 호출**: 병렬로 부르면 API가 잘못된 \`total\`을 반환하는 사례가 있었다.` | [실측] 참 제육(782948) B: 43페이지 **7,968ms**(page 1 단독 333ms) vs A(기준선 순차) **17,389ms** → **−9,421ms(−54%)**. 요청당 평균 361ms(210/609) — 동시 2개에도 서버가 느려지지 않음. HTTP 200 43/43, `code` SUCCESS 43/43, **모든 페이지의 `total` = 211(43/43 일치)**, `pageNumber` 정상, n = uniq = 211, **onlyA 0 · onlyB 0**(집합 동일), 403·오류 0 | 3매장 환산 40.3 → ≈20초(**≈−20초**)[추론: 1매장 비례. 2매장은 미실측] | v3(2026-06-22) 사고는 매장×페이지 전면 `Promise.all` 이었고 total 을 병렬 응답에서 읽었다. 이번 설계는 total 을 page 1 에서만 읽고(현재 코드와 동일) 동시성 2. 그래도 [의도된 동작] 목록의 설계를 바꾸는 것이라 **사용자 결정, 기본값 미채택**. 채택 시 검증: 3매장 A/B 각 1회 + 다른 날 1회, 합격 기준 동일. 동시 3 이상은 실측 없음 — 올리지 말 것 | **개선안(조건부, 사용자 결정)** |
| S5 | Step 2 코드 블록(8.1KB) 생성·전송 비용 절감 — (i) 폴링·결과 읽기를 `browser_batch` 로 묶기(이번 회차 실행 방식) (ii) 수집 스크립트를 같은 오리진 `localStorage` 에 버전 키와 함께 1회 저장하고 이후 실행은 한 줄 호출 | 93~242행 스크립트 전체(매 실행마다 에이전트가 다시 내보냄) | [실측] 배치 발행 06:05:16.66 → 페이지 실행 시작 06:05:58.72 = **42.0초**, 수집 자체(40.3초)와 맞먹는다. (i) 는 이번 회차에서 그대로 실행: 읽기 4회를 1왕복(12.1초, 생성 포함)에, 폴링 대기+확인을 1왕복에 — 실행 단위 절단 한계 유지 확인 | (i) 왕복 2~3회분 ≈10~15초[추론] (ii) ≈40초[추론 — 절감치 미실측] | (i) 결과 집합 무관. (ii) 세션·회차 간 stale 코드 위험(SKILL.md 수정 뒤 옛 스크립트가 살아남음) → 버전 키·md5 대조 없이는 위험, 배민 S6(ii) 와 같은 판단. **절감치는 실측 아님** | **후보(승인 필요)** |

하지 않은 것(지시대로): 매장 간 500ms 대기(합 1.5초), `size` 변경 실측, 결과 읽기 분할을 한 번에 읽기로 되돌리기, 동시 3 이상.

### 실험 코드 원문 (수정 회차가 그대로 쓴다)

S2 — 폴링 대체 코드(실제 수집에는 미적용, 가짜 플래그 `window._fakeRes` 로 12초 대기만 검증):
```javascript
const t0 = Date.now();
while (!window._res && !window._err && Date.now() - t0 < 30000) await new Promise(r => setTimeout(r, 250));
window._err ? 'ERROR:' + window._err : window._res ? 'DONE' : 'LOG:' + JSON.stringify(window._log.slice(-4))
```

S4 — `_s4(storeId, conc)` (참 제육 `_s4('782948', 2)` 1회):
```javascript
window._s4 = async function (storeId, conc) {
  const sd = window._resA[0].startDate, ed = window._resA[0].endDate;
  const API = '/api/v1/merchant/reviews/search';
  const url = p => `${API}?storeId=${storeId}&page=${p}&statusType=EXPOSE&startDateTime=${sd}&exclusiveEndDateTime=${ed}&size=5`;
  const t0 = performance.now(); const errs = []; const codes = {}; const totals = {};
  const fetchPage = async p => {
    const r = await fetch(url(p), { credentials: 'same-origin', headers: { Accept: 'application/json' } });
    codes[r.status] = (codes[r.status] || 0) + 1;
    if (!r.ok) { errs.push([p, 'HTTP ' + r.status]); return { p, content: [] }; }
    const j = await r.json();
    if (j.code !== 'SUCCESS') { errs.push([p, 'code ' + j.code]); return { p, content: [] }; }
    totals[j.data.total] = (totals[j.data.total] || 0) + 1;
    return { p, total: j.data.total, content: j.data.content, pageNumber: j.data.pageNumber };
  };
  const first = await fetchPage(1);                      // page 1 단독 (total은 여기서만 읽음 — 현재 코드와 동일)
  const t1 = performance.now();
  const total = first.total, pages = Math.max(1, Math.ceil(total / 5));
  const results = { 1: first }; let next = 2;
  const worker = async () => { while (next <= pages) { const p = next++; results[p] = await fetchPage(p); } };
  await Promise.all(Array.from({ length: conc }, worker));   // 2페이지 이후를 동시 conc개
  const all = []; for (let p = 1; p <= pages; p++) all.push(...(results[p].content || []));
  const ids = all.map(r => r.orderReviewId);
  const pageNums = Object.values(results).map(r => r.pageNumber);
  return { storeId, conc, total, pages, n: all.length, uniq: new Set(ids).size, errs, codes, totals, p1ms: +(t1 - t0).toFixed(0), ms: +(performance.now() - t0).toFixed(0), ids, pageNumOk: pageNums.every((v, i) => typeof v === 'number') };
};
```
결과 원문: `{"storeId":"782948","conc":2,"total":211,"pages":43,"n":211,"uniq":211,"errs":[],"codes":{"200":43},"totals":{"211":43},"p1ms":333,"ms":7968,"pageNumOk":true,"onlyA":[],"onlyB":[],"Alen":211}` / Resource Timing: `{"n":43,"avg":361.1,"min":210.1,"max":608.8,"ttfbAvg":355.4,"span":7966}`.

S1 계측(스크립트 무변경, 수집 뒤 읽기만):
```javascript
performance.getEntriesByType('resource').filter(e => e.name.includes('/api/v1/merchant/reviews/search')).map(e => ({ s: new URL(e.name).searchParams.get('storeId'), p: +new URL(e.name).searchParams.get('page'), st: e.startTime, d: e.duration, ttfb: e.responseStart - e.requestStart, dl: e.responseEnd - e.responseStart, conn: e.requestStart - e.startTime }))
```
결과 원문(매장별 요약): `{"780573":{"n":34,"avg":396.1,"min":222.8,"max":660.8,"ttfbAvg":393.9,"dlAvg":1.1,"connAvg":1.1,"span":13515,"gapAvg":1.4},"782948":{"n":43,"avg":403,"min":215.9,"max":692.8,"ttfbAvg":400,"dlAvg":2,"connAvg":1,"span":17389,"gapAvg":1.5},"987605":{"n":19,"avg":410.9,"min":261.5,"max":566.1,"ttfbAvg":408.8,"dlAvg":1.2,"connAvg":1,"span":7831,"gapAvg":1.3}}`

## 정확성 판정 (이번 회차 지시 P1~P7)

- **P1 Step 0 한 줄 판정(배민 결함 3 이식 여부)** → **재현됨 → 결함 1.** 없는 경로·없는 모듈·마운트 없는 HOME 세 가지로 `UNLOCKED` + 백업 블록 통과 + 3-2 가 보이지 않는 경로에 새 엑셀을 만드는 연쇄까지 실측(위 결함 1 행). 세 줄 분리(참고로 같은 PC 에서 `FOLDER_OK / OPENPYXL_OK / UNLOCKED` 출력 확인)가 수정 방향.
- **P2 이월 개선안 1·2·3** → 셋 다 미해결(코드 원문은 직전 기준선 판정표). 순위 갱신: 3(정확 일치·중복·ratingFail) → **1**(페이지 밀림 실측이 근거), 2(재열기) → 2, 1(null 경로 reason) → 3.
- **P3 `날짜` 열 orderedAt→createdAt 보류 건(결정은 사용자)** — 이번 수집 숫자:
  - `orderedAt < startDate`(주문일은 범위 밖, 리뷰는 범위 안): 김치찜 9 / 참 제육 23 / 곱도리 11 = **43건 / 469건(9.2%)**. 9/9 는 58/580(10%).
  - 그중 **저점수 0건** → 오늘 저점수 4건(1VNPTE 09-21 · 02LD1V 09-14 · 0FJ8NT 09-11 · 2VXGS1 08-27, 모두 주문일)은 전환 여부와 무관하게 삭제·추가 건수가 같다(T2 `new 1, deleted 3`).
  - **바꾸면**: 열 값이 리뷰 작성일이 되어 API 범위(`createdAt` 기준)와 엑셀 날짜가 일치하고 배민 엑셀(리뷰 작성일)과 의미가 같아진다. 기존 행 4건의 날짜를 이번 값으로 덮어써야 한 파일에 두 의미가 섞이지 않는다(개선안 ④·⑤ 의 갱신 경로). `createdAt` 최소값 = startDate 이므로 "1개월 현황" 표에 범위 밖 날짜가 남지 않는다.
  - **안 바꾸면**: 주문일이 컷오프보다 오래된 행이 현황판에 남을 수 있다(오늘 저점수 중 0건, 전체 리뷰 기준 9.2%). 정렬(399행 `parse(r[1])`)도 주문일 기준으로 유지된다. 어느 쪽도 데이터 유실은 없다.
- **P4 응답 스키마** → **동일.** 최상위 `data, error, code`(정상 `error:null, code:"SUCCESS"`) / `data` `content, pageNumber, pageSize, total` / 리뷰 18키 `orderReviewId, storeId, orderId, abbrOrderId, comment, memberId, images, replies, rating, statusType, tags, createdAt, modifiedAt, orderedAt, orderInfo, orderCount, customerName, orderType`(순서 동일) / `orderInfo` 원소 `dishId, createdAt, dishName`. 타입: `rating` number, `createdAt/orderedAt` `"2026-09-23T15:06…"`(로컬 KST, TZ 없음), `memberId` null, `orderType` `REGULAR`/**`PICKUP`(신규 관측)**. `createdAt` 최소값 = `2026-08-23` = startDate(3매장). 없는 storeId(1) → HTTP 200 `{data:null, code:"10001", error:{message:"상점 정보를 찾을 수 없습니다."}}` → 스킬 `reason` = `API 오류 10001: 상점 정보를 찾을 수 없습니다.` **보고됨.** 마지막 페이지 다음(p35): 200, `total:0, content:[], pageNumber:0`(9/9 와 동일 — total 은 page 1 에서만).
- **P5 저장 스크립트 사본 dry-run**(PC `$HOME/skillwork/`, 스크립트는 PC 에서 clone 한 저장소 SKILL.md 325~437행을 `sed` 로 추출, `ast.parse` 통과) — 실제 파일 md5 `5508d87b…` · mtime `2026-09-20 01:33:49` **4회 확인 불변**:
  - T2 현재 스크립트 / 원본 사본 → `{"new":1,"deleted":3,"rows":4,"untouched_rows":0}` — 삭제 114SR5·0E0R5H(김치찜)·14D7ZC(곱도리), 신규 1VNPTE. 재열기 4행 = kept 3 + new 1.
  - T3 가짜 행 2개(참 제육 `FAKE01` 2026-09-10 범위 안, `FAKE02` 2026-07-01 범위 밖 — 둘 다 이번 수집에 없음) → `{"new":1,"deleted":5,"rows":4}` — **삭제 기능 생존.**
  - T4 가짜 행 2개 + 참 제육 `ok:false` → `{"new":1,"deleted":3,"rows":6,"untouched_rows":4,"skipped":[["참 제육","TEST 강제 실패(사본 dry-run)"]]}` — 참 제육 4행(실제 2 + 가짜 2) 보존, **`ok_stores` 필터 생존.**
  - T5 3매장 전부 `ok:false` → `{"saved": false, "reason": "정상 수집된 매장이 없어 저장하지 않음", …}`, 사본 md5 불변.
  - T6(결함 1 연쇄) 마운트 없는 HOME 경로 → `[OK] 새 엑셀 생성`, `{"saved": true, "new": 4, "rows": 4}` — 보이지 않는 경로에 저장 "성공".
- **P6 isLogin 정규식(2회 연속 [추론] → [실측])** — 수집·실험이 끝난 뒤 사용자가 로그아웃. 매장 URL navigate → `https://store.coupangeats.com/merchant/login?redirectUrl=/merchant/management/reviews/780573`(host `store.coupangeats.com`, path `/merchant/login`, 쿼리 키 `[redirectUrl]` 1개). Step 1 원문 반환: `{"st":"STATUS:401","url":"…/merchant/login?redirectUrl=/…","isLogin":true,"hasPw":true,"preview":"로그인\n아이디\n비밀번호\n아이디 저장\n로그인\n아이디/비밀번호 찾기\n|\n회원가입"}` → **중단 조건 셋(`isLogin`/`hasPw`/`STATUS:401`) 모두 성립, 결과 차단 없음.** fetch 는 리다이렉트 없이 401(`redirected=false, type=basic`, content-type 없음) → Step 2 의 401 경로(126행)도 성립. 부수 발견 → 결함 2(파라미터 2개 이상이면 차단).
- **P7 양방향 대조표**

| 방향 | 항목(출처) | 상대 스킬 해당 여부 | 근거 |
|---|---|---|---|
| 배민→쿠팡 | 결함 3(9/9) Step 0 세 줄 분리 | **해당 — 결함 1** | 39행 한 줄 그대로, 재현됨 |
| 배민→쿠팡 | 결함 7(9/20)·정정 잘림 표기 `[TRUNCATED]` 통일 | 해당 없음(완료) | 쿠팡은 9/9 결함 2·정정 2 로 통일, 오늘 5곳 확인 |
| 배민→쿠팡 | 결함 2(9/20) 반환값의 `location.href`(쿼리) → `[BLOCKED]` | **해당 — 결함 2(조건부)** | 73행 `url: location.href`. 차단 규칙 정밀화: 파라미터 2개 이상(`&`)일 때만. 오늘 쿠팡 리다이렉트는 1개라 통과 |
| 배민→쿠팡 | 설치본 frontmatter `name` 따옴표로 md5 상이(9/23) | 해당 없음(현재) | 쿠팡 설치본 2행 `name: coupang-review` 따옴표 없음, md5 저장소와 동일. 재업로드 뒤 재확인 항목으로만(개정안 8) |
| 배민→쿠팡 | hidden 게이트·`throttled`·스크린샷 깨우기 | 해당 없음[실측] | 쿠팡은 `fetch` 폴링이라 렌더링 정지 무관. 오늘 `hidden:false`. 영향은 매장 간 `setTimeout(500)` 과 S2 폴 간격의 1초 클램프 정도 |
| 배민→쿠팡 | 개선안 ①(9/20) `countMatch` → `ok` 편입(수집<전체 ok:false, 초과 경고) | **해당 — 개선안 ①** | 쿠팡은 98% 규칙(227행). 페이지 밀림 실측이 근거 |
| 배민→쿠팡 | 개선안 ② 자동 백업 / ③ 재열기 / ④ parseFail 10% | ② 완료(실사용) / ③ 개선안 ② / ④ 개선안 ① 일부 | — |
| 배민→쿠팡 | 개정안 1 속도 기준선·벽시계 분해 상시화 / 2 localStorage 집합 보관 / 3 audit-only 계측 / 4 사본 dry-run / 7 C 항목 BLOCKED·TRUNCATED | 1·2·7 → 쿠팡 개정안 1·2·3 / 3·4 는 쿠팡 v2 에 이미 있음 | 이번 회차가 1·2·7 을 실제로 썼다 |
| 배민→쿠팡 | 개정안 5 바이트 수 금지 / 6 문구 전체 검색 | 해당 없음(이미 있음) | 쿠팡 정정 1 · v2.1 |
| 배민→쿠팡 | S1·S2·S5(스크롤)·S3(적용 대기)·S6(i)(블록 병합) | 해당 없음 | DOM 스크롤·다이얼로그가 없음. S6(ii) 코드 재주입만 쿠팡 S5(ii) 와 같은 성격(둘 다 후보) |
| 쿠팡→배민 | 결함 1 Step 0 | 해당 없음 | 배민은 9/9 에 수정 |
| 쿠팡→배민 | 결함 2 의 차단 규칙 정밀화(파라미터 2개 이상) | **해당 — 배민 점검표 C 항목·SKILL.md 문구 갱신 후보** | 배민 checklist C "쿼리스트링이 든 URL" → "파라미터 2개 이상인 URL". 배민 `?returnUrl=…&__ts=` 는 2개라 판정 불변 |
| 쿠팡→배민 | 개선안 ① 페이지 밀림·orderReviewId 중복 | 해당 없음 | 배민은 `window._all[no]` 딕셔너리라 중복이 자연 제거되고 `expectedTotal` 정확 일치를 이미 채택 |
| 쿠팡→배민 | 개선안 ⑤ kept 행 값 갱신(수정된 리뷰) | **해당 검토[추론]** | 배민 5-2 도 리뷰번호만 대조해 기존 행을 그대로 둔다(같은 구조). 배민 회차에서 판정 |
| 쿠팡→배민 | S2 폴링 호출 안 대기 | 해당 없음 | 배민 `_scroll` 은 호출이 곧 대기(25초 배치) |
| 쿠팡→배민 | S4 동시 호출 / S3 statusType 3값 | 해당 없음 | API 미사용 |
| 쿠팡→배민 | P3 날짜 열 | 해당 없음 | 배민은 리뷰 작성일 사용 — 쿠팡이 배민에 맞출지의 문제 |

## 실행 실측 기록

- 실행 시각(UTC): navigate 06:04:08 → Step 1 `STATUS:200` → Step 2 06:05:58.72~06:06:38.97 → 결과 읽기 끝 06:06:55.79. 이후 스키마·10001·페이지 밀림 계측 ~06:12, S3 UI 관찰 06:12~06:20, S4 06:14, `[BLOCKED]`·잘림 프로브 06:16~06:18, P6 로그아웃 실측 06:21, 탭 닫음 06:22. 범위 `2026-08-23 ~ 2026-09-24`.
- 실행 스크립트: Step 2 원문(93~242행)에 **audit-only 1줄**을 191행(`}` 페이지 루프 종료) 뒤·192행(`LOG(\`[${store.name}] 수집 …\`)`) 앞에 삽입: `window._all = Object.assign(window._all || {}, { [store.name]: { all, tEnd: performance.now() } });   // audit-only 계측 1줄 (판정 로직 무관)`. `diff` 로 이 1줄 외 차이 없음 확인. 폴링 표현식 끝에 시각 표기 `+ ' @' + new Date().toISOString().substring(11, 23)` 을 붙였다(판정 문자열 앞부분은 원문 그대로). Step 2 실행 전 별도 호출로 `performance.setResourceTimingBufferSize(3000); performance.clearResourceTimings();`.
- 매장별 (apiTotal / collected / ratingFail / 페이지 / 소요 / 저점수 / 별점분포 1~5 / orderReviewId 유일 / abbrOrderId 유일 / statusType / orderType):
  - 김치찜의 정석 780573: 166 / 166 / 0 / 34p / 13.5s / 2 / [1,0,1,3,161] / 166 / 166 / EXPOSE 166 / REGULAR 165·PICKUP 1
  - 참 제육 782948: 211 / 211 / 0 / 43p / 17.4s / 2 / [1,1,0,0,209] / 211 / 211 / EXPOSE 211 / REGULAR 210·PICKUP 1
  - 퍽퍽살이 싫어 내가 만든 곱도리 987605: 92 / 92 / 0 / 19p / 7.8s / 0 / [0,0,0,3,89] / 92 / 92 / EXPOSE 92 / REGULAR 92
  - 3매장 `ok:true`, `failedPages:[]`, `authExpired:false`. 판정 요약 원문: `[["김치찜의 정석",true,"",166,166,0,2],["참 제육",true,"",211,211,0,2],["퍽퍽살이 싫어 내가 만든 곱도리",true,"",92,92,0,0]]`
- 저점수 4건: 김치찜 **1VNPTE(3점, 주문 09-21, 신규)** · 02LD1V(1점, 09-14) / 참 제육 0FJ8NT(2점, 09-11) · 2VXGS1(1점, 08-27). **Step 3 미실행이라 엑셀에는 반영되지 않았다.** 실제 실행 시 예상: 신규 1(1VNPTE), 삭제 3(114SR5·14D7ZC 는 리뷰 작성일 범위 밖, **0E0R5H 는 게시중단**), 총 4행.
- 0E0R5H(김치찜 3점, 09-20 실행에 저장): `statusType=EXPOSE` 결과에 없음 → UI "게시 중단 리뷰" 조회(`statusType=SUSPEND`)에 **동일 주문번호 0E0R5H, 3점, 2026-09-09, "※ 정책조치에 따라 게시가 중단된 리뷰입니다."** 로 표시됨. 스냅샷 동기화가 이 행을 지우는 것은 의도된 동작(수집 대상 = EXPOSE 만). 이런 삭제는 최종 보고에 "삭제 N건"으로만 나온다.
- 수집 중 신규 리뷰: 김치찜 total 166(06:05:59) → 167(06:08, `createdAt 2026-09-23T15:06` KST) — 수집 종료(06:06:12 UTC = 15:06:12 KST) 직후 유입. 페이지 밀림 실측: p1 idx `[-1,0,1,2,3]`, p33 `[159..163]`(수집 때 160..164), p34 `[164,165]`(수집 때 165).
- `orderedAt < startDate`: 9 / 23 / 11(합 43, 저점수 0). `createdAt` 최소 08-23 × 3, `orderedAt` 최소 08-06 / 07-30 / 08-02.
- 응답 스키마: P4 절. 없는 storeId → `10001`. `exclusiveEndDateTime`: 스킬은 내일(09-24), UI 는 오늘(09-23)을 보내는데 **total 167 / 첫 5건 동일**(오늘 15:06 작성분 포함) — 차이 없음, 결함 아님.
- UI 관찰(S3): 필터 기간 프리셋 6종(1개월 = 오늘−1개월 = 08-23, 스킬의 `monthsBack` 과 동일) + 날짜 직접 선택, 상태 3종 = `statusType` **EXPOSE / BLIND / SUSPEND**(UI 요청으로 확인), 탭 전체/답변/미답변, **별점 필터·정렬 없음**. UI 도 `size=5`.
- `javascript_tool` 반환 한도: **정확히 1,000자**에서 `[TRUNCATED]`(`'A'×1000+'|END'`, `'가'×1000+'|END'` 둘 다 1,000자 뒤 표식). 전체 `_res` 1,216자(저점수 4건), 매장별 585 / 409 / 218자, 저점수 1건 239 / 134 / 103 / 97자, 요약 102자, `_log` 815자.
- `[BLOCKED: Cookie/query string data]` 재현: 파라미터 2개 이상 URL 문자열을 담은 반환값 3/3 차단(`?a=1&b=2`, `?redirectUrl=/…&z=1`, `?returnUrl=…&__ts=123`), 1개 URL 4/4 통과(`?a=1`, `?page=1`, `?storeId=780573`, `?redirectUrl=/…`), host+path 만 통과.
- S4: 위 속도 개선안. S2 가짜 플래그 실측: 12,257ms 대기 → 감지 지연 247ms.
- P6: 로그아웃 후 매장 URL → `/merchant/login?redirectUrl=…`, `isLogin true / hasPw true / STATUS:401`. 본문 첫 줄 `로그인 아이디 비밀번호 아이디 저장 로그인 아이디/비밀번호 찾기 | 회원가입`. 사용자가 이후 직접 재로그인.
- 저장 스크립트 dry-run: P5 절(T2~T6). 실제 파일 md5 `5508d87b1ad9e6f66c22a34f24a2971f`, mtime `2026-09-20 01:33:49.216` UTC 불변.
- localStorage `_audit_A_*` 3건 점검 종료 시 삭제(`remaining: 0`). 탭 닫음(Step 4).

## 미확정으로 남긴 것

- Step 2 실행 도중 세션 만료(SPA 상태에서) 시 fetch 가 401 을 주는지 — P6 는 로그아웃 뒤 새 navigate 에서의 401 만 실증(126행 경로 자체는 성립).
- S4 를 다른 매장·다른 날에도 돌렸을 때 total 일관성이 유지되는지 — 1매장 1회 실측뿐. 동시 3 이상은 미실측.
- S2 후보를 실제 수집과 함께 돌렸을 때(폴링 중 페이지 CPU 부하) 부작용이 없는지 — 가짜 플래그 실측뿐.
- S5(ii) 스크립트 재주입의 절감치·stale 위험 — 미실측.
- 개선안 ⑤ 근거인 "수정된 리뷰" 실제 빈도(`modifiedAt ≠ createdAt` 건수) — 이번에 집계하지 않음.
- `statusType` 틀린 값(예: `EXPOSED`)이 10007 인지 — WAF 규칙상 미실측(490행 "추정, 미실측" 유지).
- 쿠팡 로그인 리다이렉트에 두 번째 쿼리 파라미터가 붙는 조건 — 만들 수 없음(결함 2 의 조건부 부분).

## 점검표 개정안

1. **"속도 기준선"·"속도 개선안" 절 상시화 여부.** 권고(배민 2회차 개정안 1 과 동일 결론): 기준선 표(매장별 apiTotal·collected·ratingFail·저점수·페이지 수·페이지당 ms·TTFB·매장 소요) + 전체 항목(수집 시작→완료, 폴링 횟수·시각, 감지 지연, 결과 읽기 횟수, 벽시계, 도구 호출 수)은 **상시**(계측은 Resource Timing 읽기와 폴링 시각 표기뿐이라 판정 로직 무변경), A/B 실험 절(S1~S5 형식)은 **사용자가 속도를 목표로 지시한 회차에만**.
2. **집합 보관 방법 고정:** 결과 읽기 직후 같은 오리진 `localStorage` `_audit_A_<매장>` 에 orderReviewId 배열 저장 → A/B 대조가 페이지 안에서 끝난다(이번 실측: 로그아웃 뒤에도 남아 삭제 가능). 점검 종료 시 삭제.
3. **C 항목에 "도구가 결과를 차단·절단하는 경로" 추가**(배민 개정안 7 이관, 규칙 정밀화): 반환값에 **쿼리 파라미터 2개 이상(`&`)인 URL** 이 들어가면 `[BLOCKED: Cookie/query string data]`, **정확히 1,000자**를 넘으면 끝에 `[TRUNCATED]`. 파라미터 1개는 통과하지만 규칙에 기대지 말 것.
4. **A 항목 실측 수치 갱신:** 전체 `_res` 1,216자 / 저점수 4건(2026-09-23), 매장별 585·409·218자, 저점수 1건당 97~239자, 요약 102자. "1,243자/5건, 97~162자" 는 낡음.
5. **B 항목에 `statusType` 유효값 3개 기록:** `EXPOSE`(노출) / `BLIND`(차단) / `SUSPEND`(게시 중단) — UI 요청으로 실측. "틀린 값 → 10007" 은 계속 미실측(WAF).
6. **[의도된 동작]에 추가:** "게시중단(SUSPEND)·차단(BLIND)으로 바뀐 리뷰는 수집 대상이 아니며 그 저점수 행은 다음 실행에서 삭제된다(2026-09-23 0E0R5H)". 다음 회차가 결함으로 올리지 않도록.
7. **[의도된 동작]에 추가:** "`exclusiveEndDateTime` 은 내일 날짜(111행). UI 는 오늘을 보내지만 결과가 같다(실측)". 결함 아님.
8. **[시작 전 확인 ②]에 추가**(배민 검증 회차 2 이관): 설치본 md5 가 다르면 먼저 frontmatter `name` 따옴표 차이인지 3행 이후 본문 md5 로 대조. 쿠팡은 오늘 해당 없음(따옴표 없음).
9. **P1 재현 절차를 점검표에:** Step 0 는 "없는 경로로 한 번 돌려 `NO_FOLDER` 가 찍히는지"를 매 회차 확인(세 줄 분리 후 검증용).
10. **[의도된 동작] "매장·페이지 모두 순차 호출" 항목:** S4 채택 시 "page 1 단독 → 2페이지 이후 동시 2개(2026-09-23 실측)" 로 갱신하고 v3 사고 조건(전면 병렬·total 을 병렬 응답에서 읽음)을 병기. 미채택이면 그대로 두되 근거를 그 사고 조건으로 좁혀 적을 것.
11. **[시작 전 확인 ③]에 P6 절차화:** 로그아웃 실측은 수집·실험이 끝난 뒤 사용자 동의 하에 1회, 기록 항목은 host+path·쿼리 키 목록·`isLogin`·`hasPw`·fetch 상태. 이번에 [추론] 항목이 해소됐으므로 다음 회차부터는 "변경 의심 시에만".
12. **결과 읽기 형식:** 점검표 A 항목에 "읽기 4회를 `browser_batch` 1왕복으로 실행해도 실행 단위 절단(1,000자)은 그대로 적용된다(실측)" 명시 — "한 번에 읽기로 되돌리기"와 혼동 방지.
13. **머리말 버전 줄:** v2.1 → v3 로 갱신하며 이번 회차 채택분을 적을 것(2차 커밋).
14. **(수정 회차에서 사용자 지시로 신설 — 진단 회차 목록에는 없던 번호. 번호는 2026-09-23 기록 정정 회차에 부여)** 개선안 ④(날짜 열 `createdAt`) 채택에 따라 점검표 A 항목·[의도된 동작]·"되돌리면 안 되는 것" 표의 날짜 열 서술을 "둘 다 `createdAt`"으로 갱신.

## 수정 기록 (2026-09-23 수정 회차 — 사용자가 고른 항목만)

수정 대상: 저장소 `SKILL.md` 495→563행(`wc -l`; 실제 줄 수 564), md5 `71068968f4b3b99a792cb625a99a658c`(본문 3행 이후 `1629ef1b…`) · `audit/checklist.md` v2.1→v3(381→441행) · 이 파일. `README.md` 무변경. 설치본은 손대지 않았다. **패키징·재업로드는 하지 않았다** — 검증 회차(다른 세션)를 거친 뒤 사용자가 한다. 수정 세션: Claude Fable 5.1, Cowork 클라우드(진단과 같은 세션 — 사용자 지시). 고른 항목: 결함 1·2·3 / 개선안 ①·②·④(+날짜 열 `createdAt`) / 속도 S2·S5(i) / 개정안 1~14 (14 = 개선안 ④(날짜 열 `createdAt`) 채택에 따라 점검표 A 항목·[의도된 동작]·"되돌리면 안 되는 것" 표의 날짜 열 서술을 "둘 다 `createdAt`"으로 갱신 — 수정 회차에서 사용자 지시로 신설, 번호는 2026-09-23 기록 정정 회차에 부여) / frontmatter `name` 따옴표. 이월: 개선안 ③·⑤, S4(미채택 — 순차 유지), S5(ii)(미채택).

### 항목별 (절 이름·함수명 기준)

| 항목 | 위치 | 바꾼 것 | 검증 실측 |
|---|---|---|---|
| frontmatter | 2행 | `name: coupang-review` → `name: "coupang-review"` (배민 재업로드 뒤 설치본이 따옴표 형태가 되어 md5 가 달라진 사례에 맞춤) | `head -2` 확인. 재업로드 뒤 설치본 md5 = 저장소 md5 인지는 검증 회차 이후 항목 |
| 결함 1 | Step 0 (절 제목 "환경 확인 + 실행 전 백업") | 한 줄 판정 → 세 줄 분리 `[ -d … ] && echo FOLDER_OK \|\| echo NO_FOLDER` / `python3 -c "import openpyxl" … OPENPYXL_OK \|\| NO_OPENPYXL` / `[ -e … ] && echo LOCKED \|\| echo UNLOCKED` (배민 Step 0 형식). 분기 4개(정상·`NO_FOLDER`→백업·Step 3 미실행+채팅 표·`NO_OPENPYXL`→설치 시도·`LOCKED`). 백업 블록에 **코드 수준 폴더 가드** `if [ ! -d "$HOME/mnt/claude" ]; then echo "NO_FOLDER — 백업 건너뜀 …"; else mkdir -p … fi` — `mkdir -p` 는 폴더가 있을 때만 | [실측 PC] 실제 환경 `FOLDER_OK / OPENPYXL_OK / UNLOCKED` + `백업 완료: 쿠팡_저점수리뷰_20260923_065347.xlsx`. 빈 HOME: `NO_FOLDER / OPENPYXL_OK / UNLOCKED` → 백업 블록 `NO_FOLDER — 백업 건너뜀`, `find $HOME/mnt` 결과 없음(폴더 생성 0). 잠금파일 생성 → `LOCKED` |
| 결함 2 | Step 1 로그인 확인 / 설계 근거 / 트러블슈팅 | 반환 `url: location.href` → `path: location.host + location.pathname`, `isLogin` 은 `location.pathname` 기준. 중단 조건에 "결과가 `[BLOCKED:`로 시작" 추가, "무시하고 진행" → "로그인 필요로 간주하고 위 문구로 요청". 주석·설계 근거 잘림 항목에 "파라미터 2개 이상(`&`)인 URL → `[BLOCKED]`, 1개는 통과" 규칙. 로그아웃 실측(P6) 한 줄 병기. 트러블슈팅 `[BLOCKED]` 행 신설 | [실측] 로그인 상태 신 코드: `{"st":"STATUS:200","path":"store.coupangeats.com/merchant/management/reviews/780573","isLogin":false,"hasPw":false}`. 로그아웃 상태는 진단 회차 실측(원문 코드, `isLogin true`)이고 신 코드는 같은 정규식을 `pathname`(`/merchant/login`)에 적용하므로 결과 동일[추론 — 이번엔 로그아웃 안 함] |
| 결함 3 | 결과 읽기 인용 블록 / 설계 근거 / 트러블슈팅 첫 행 | "약 1,000자" → "정확히 1,000자(2026-09-23)", "1,243자/5건" 앞에 "1,216자/4건(2026-09-23)", "1건당 100~160자, 5건 안팎" → "100~240자(실측 97~239자), 3~5건이면 1,000자 근처". 오타 "나눴" 2곳 → "나눠" | 문서 문구. `grep 100~160\|1,243자였다\|나눴` 0건 |
| 개선안 ① | Step 2 `one()` (페이지 루프 직후·판정 블록·반환) / `fail()` / 원칙 3 / 결과 읽기 요약 줄·판정 / 최종 보고 형식 / 트러블슈팅 | (a) 중복 제거: `pick(r, 'orderReviewId', 'reviewId', 'id') ?? pick(r, 'abbrOrderId', 'orderId', 'shortOrderId', 'orderNo')` 키로 `uniq` 를 만들고 `collected = uniq.length`, 이후 루프·판정은 `uniq` 기준. 키가 없으면 제거 안 함. (b) 판정: `collected < apiTotal` → `ok:false`, `누락 의심 — 수집 N < 전체 M`(98% 규칙 삭제); 전건 실패 문구 유지; `ratingFail > collected * 0.1` → `ok:false`, `별점 파싱 실패 N/M — 10% 초과`; `ok && collected > apiTotal` → `warn = '수집 N > 전체 M — 수집 중 신규 등록 추정'`; `dup` 이면 `warn += '중복 제거 N건'`. (c) 반환에 `warn`, `fail()` 기본값 `warn: ''`, LOG 에 `⚠ warn`. (d) 요약 읽기 줄에 `s.warn` 추가, 판정 bullets 2개 갱신, 최종 보고 상태 열 `정상 — <warn>` 예시·규칙, 트러블슈팅 `수집률 낮음` 행 → `누락 의심` 행 + `warn` 행 + `10% 초과` 행 | [실측] 3매장 B 실행 `ok:true`·`warn:""`·중복 0(167/211/92). 판정 블록 복제에 값만 바꿔 넣은 재현: `apiTotal 168` → `[false,"누락 의심 — 수집 167 < 전체 168",""]` · `166` → `[true,"","수집 167 > 전체 166 — 수집 중 신규 등록 추정"]` · `166+dup1` → warn 에 `; 중복 제거 1건` · `ratingFail 16` → ok · `17` → `[false,"별점 파싱 실패 17/167 — 10% 초과"]` · 전건 → `전건 파싱 실패` · `apiTotal 0/collected 0` → ok · `null` → `총건수 확인 필요` · `failedPages [7]` → `페이지 실패 p7`. 중복 제거 시뮬레이션(곱도리 92건에 5번째 원소 재삽입): `{n:93, uniq:92, dup:1}`, orderReviewId 제거 시 `abbrOrderId` 폴백 동일, 키 전부 제거 시 `{uniq:93, dup:0}`(제거 안 함) |
| 개선안 ② | Step 3-2 저장 스크립트 말미 / 결과 bullets / 트러블슈팅 | `wb.save` 뒤 파일을 다시 열어 `len(rows2) == len(data) and got == expected`((매장명,주문번호) 집합) → `verified`, 불일치면 `verify_msg`(행수·집합 차이 건수, 또는 재열기 예외). 저장 취소 없음. 출력에 `verified`·`verify_msg`. bullets: `verified: false` 안내, 저장 성공 문구에 "검증 통과" | [실측 PC, 사본] T2·T3·T4·TD 4회 모두 `verified: true`, `verify_msg: ""`. `false` 경로는 조건을 못 만들어 미실측 |
| 개선안 ④ + 날짜 열 | Step 2 `one()` 날짜 `pick` / `low.push` 키 / 3-1 문구 / 3-2 `current`·행 루프·`new` 행 / 3-2 문서 3문단 / 설계 근거 / 트러블슈팅 2행 | `pick(r, 'orderedAt', 'orderDate', 'createdAt', 'reviewedAt')` → `pick(r, 'createdAt', 'reviewedAt', 'orderedAt', 'orderDate')`(리뷰 작성일 우선, 주문일 폴백). JS 키 `orderDate` → **`reviewDate`** 로 개명(3-1 설명·3-2 `x.get('reviewDate','')` 두 곳 함께). 3-2: `current` 를 주문번호→객체 dict 로 바꾸고, kept 행 중 `name in current` 인 행은 `reviewDate` 가 `YYYY-MM-DD` 로 파싱될 때만 `r[1]` 을 덮어쓴다(바뀐 건수 `date_updated`, 못 읽으면 옛 값 유지 + `date_unparsed`). 헤더 `날짜` 유지. 문서: "날짜는 리뷰 작성일(2026-09-23 변경)", "날짜 열로 삭제 판정 안 함 — 주문번호 대조만" 문단을 새 기준으로 다시 씀, 설계 근거에 항목 추가, 트러블슈팅 `날짜없음` 행에 탐색 순서·`date_updated` 첫 실행 행 추가 | [실측] B 실행 `lowScore.reviewDate`: 1VNPTE 09-21 · 02LD1V 09-14 · 0FJ8NT 09-11 · 2VXGS1 08-27 — 진단 회차 `orderDate`(주문일)와 **모두 같은 날**(리뷰가 주문 당일 작성됨). `createdAt` 최소 08-23 = startDate 유지. dry-run T2: `date_updated 0, date_unparsed 0`; TD(사본에서 02LD1V 날짜를 09-01 로 바꾸고 JSON 의 0FJ8NT `reviewDate` 를 `날짜없음` 으로) → `date_updated 1`(09-14 로 복원), `date_unparsed 1`(0FJ8NT 옛 값 09-11 유지), `verified: true` |
| S2 | 완료 폴링 절 | 폴링 코드를 진단 회차 실험 원문으로 교체 — `const t0 = Date.now(); while (!window._res && !window._err && Date.now() - t0 < 30000) await new Promise(r => setTimeout(r, 250));` + 종전 반환 문자열 그대로. "첫 5초 후, 10초 간격"·`wait` 액션 제거. 상한 40회 → **14회**(30초 × 14 ≈ 7분, 종전 40 × 10초 ≈ 6.7분 수준). 숨김 탭 클램프 주석 | [실측] B 실행: 폴링 ① 06:58:10.70 호출 → 30,318ms 대기 후 `LOG:`(참 제육 40/43) ② 06:58:52.09 호출 → 0ms 에 `DONE`. `전체 완료` 06:58:51(`_log`, 초 단위) → 감지 지연 ≤1.4초. 탭이 `hidden:true` 였는데도 정상(대기가 1초 클램프). 같은 세션 A(옛 코드·옛 폴링): 4회(5.0·23.4·39.5·55.8초), 감지 지연 15.5초 |
| S5(i) | 결과 읽기 절 | "JS 4개를 `browser_batch` 1회로 묶어 실행" 문단 + 예시 블록. 실행 단위마다 1,000자 절단 적용(실측 수치), "한 번에 전체 읽기로 되돌리는 것이 아님" 명시, Step 2·폴링은 묶지 않음 | [실측] B 읽기 배치 4개 각 111·597·421·228자(전체 1,250자) 온전 반환, `DONE` 감지 06:58:52.09 → `READ_END` 06:59:04.19(12.1초, 배치 생성 포함) |
| 개정안 10 | 설계 근거 "순차 호출" 항목 | 근거를 v3 사고 조건(매장×페이지 전면 `Promise.all` + `total` 을 병렬 응답에서 읽음, 곱도리 45/261)으로 좁히고 2026-09-23 S4 실측(동시 2, 43/43 일치)은 기록으로만, "순차 유지(사용자 결정)" | 문서 |
| 개정안 6 반영 | 3-2 동기화 정책 문장 | 삭제 사유 열거에 "게시중단(SUSPEND)·차단(BLIND)으로 바뀐 리뷰(수집 대상은 `statusType=EXPOSE` 뿐)" 추가 | 문서 |

### 파일 전체 검색 (점검표 v2.1 규칙)

- `98%`·`수집률`: 수정 전 3곳(원칙 3 · `one()` 판정 · 트러블슈팅) → 수정 후 `수집률` 0건, `98%` 는 "삭제했다/되돌리지 말 것" 서술 3곳(원칙 3 · 판정 주석 · 트러블슈팅 `누락 의심` 행)뿐. `checklist.md` 의 `98%` 1건(D 항목)은 "정확 일치가 들어갔다"로 갱신, C 항목에 "98% 규칙이 되살아났으면 결함".
- `orderDate`: 남은 것은 API 필드 후보(`pick` 목록 · 트러블슈팅 탐색 순서)뿐. `orderedAt`: 폴백 후보·이력 서술(설계 근거 · 3-2 문단 · 트러블슈팅)뿐. `주문일`: 이력 서술뿐. `checklist.md` 의 `orderedAt`(A·B 항목 2곳)은 새 순서·"둘 다 `createdAt`" 으로 갱신.
- `location.href`·`url:`: 코드에서 0건(설계 근거·트러블슈팅의 "넣지 말 것" 서술만). `무시하고 진행`: "하지 않는다" 서술 1곳. `5초 후`·`10초 간격`·`40회`: 종전 방식 설명 1~2곳(폴링 절·상한 문장)뿐. `echo LOCKED || echo UNLOCKED`: 세 줄의 3행 + "예전의 한 줄" 서술.
- `나눴` 0건. `100~160`·`1,243자였다` 0건.
- 코드펜스 28개(짝수), javascript 6블록 `node --check`(async 래핑) 통과, bash 4블록 `bash -n` 통과, 3-2 python heredoc `ast.parse` 통과(5,468자; PC 에서 heredoc 으로 옮긴 사본 md5 `42b74905…` 동일), UTF-8 정상, `name: "coupang-review"`.

### 원래 제안에서 바꾼 것 (이유)

- JS 키 `orderDate` → `reviewDate` 로 **개명**했다(사용자 지시 "바꾸면 3-1·3-2·최종 보고까지 전부 grep" 허용). 값이 리뷰 작성일인데 이름이 주문일이면 다음 사람이 또 읽는다. 3-1 문구·3-2 두 곳 함께 고쳤고 최종 보고 형식은 키를 직접 쓰지 않는다.
- 백업 블록의 "`mkdir -p` 는 FOLDER_OK 뒤에만"을 절차 문구로만 두지 않고 **블록 안에 `if [ ! -d … ]` 가드**로 넣었다 — 에이전트가 문구를 건너뛰어도 코드가 막는다(실측: 빈 HOME 에서 폴더 생성 0).
- 폴링 상한은 14회(7.0분)로 잡았다 — 13회(6.5분)와 14회 중 종전 6.7분 이상이 되는 쪽.
- 결함 3 문구의 "저점수 5건 안팎이면 1,000자 근처"는 "3~5건"으로 — 장문 리뷰(239자) 3건이면 이미 917자.
- 개선안 ① 의 전건 실패 문구(`별점 필드 확인 필요 — 전건 파싱 실패`)는 트러블슈팅 표가 그대로 참조하므로 10% 조건보다 앞에 두어 유지했다.

### 속도 기준선 — 전(진단 회차 06:05) / A(수정 회차 옛 코드 06:55) / 후(수정 회차 신 코드 06:58)

| 회차 | 매장 | apiTotal | collected | ratingFail | 저점수 | 페이지 수 | 페이지당 평균 ms(최소/최대) | TTFB 평균 | 매장 소요(초) |
|---|---|---|---|---|---|---|---|---|---|
| 전 | 김치찜의 정석 | 166 | 166 | 0 | 2 | 34 | 396.1 (222.8/660.8) | 393.9 | 13.5 |
| 전 | 참 제육 | 211 | 211 | 0 | 2 | 43 | 403.0 (215.9/692.8) | 400.0 | 17.4 |
| 전 | 곱도리 | 92 | 92 | 0 | 0 | 19 | 410.9 (261.5/566.1) | 408.8 | 7.8 |
| A | 김치찜의 정석 | 167 | 167 | 0 | 2 | 34 | 408.4 (240.4/698.6) | 399.5 | 13.9 |
| A | 참 제육 | 211 | 211 | 0 | 2 | 43 | 409.4 (190.9/939.0) | 394.3 | 17.7 |
| A | 곱도리 | 92 | 92 | 0 | 0 | 19 | 373.3 (247.1/483.0) | 369.1 | 7.1 |
| **후** | 김치찜의 정석 | 167 | 167 | 0 | 2 | 34 | 387.8 (227.3/658.0) | 382.0 | 13.3 |
| **후** | 참 제육 | 211 | 211 | 0 | 2 | 43 | 383.5 (233.3/908.2) | 376.6 | 16.6 |
| **후** | 곱도리 | 92 | 92 | 0 | 0 | 19 | 342.2 (299.8/389.6) | 338.3 | 6.5 |

전체 항목(전 / A / 후):
- 수집 시작→완료: 40.3초 / 40.3초(06:55:20.9→06:56:01.2) / ≈40.3초(06:58:10.7→06:58:50.5~51; 페이지 합 38.9 + 매장 간 대기 1.05·1.40초 — 탭 숨김 클램프)
- 폴링 횟수·시각: 3회(5.0·20.6·44.9) / 4회(5.0·23.4·39.5·55.8) / **2회**(0→30.3초 `LOG`, 41.4초 즉시 `DONE`)
- 완료→감지 지연: 4.7초 / 15.5초 / **≤1.4초**
- 결과 읽기: 4회·1왕복 / (생략) / 4회·1왕복(12.1초)
- 도구 호출 수(스킬 규정분): 7 / 7 / **5**(`tabs_context` · navigate+Step 1 배치 · Step 2 배치(계측+스크립트+폴링①) · 폴링② · 읽기 배치)
  - **정정(2026-09-23 기록 정정 회차):** 후의 5회는 폴링①을 Step 2 배치에 묶은 실행이라, SKILL.md 결과 읽기 절의 "Step 2 실행과 폴링은 배치로 묶지 않는다"와 **다른 방식**이었다. 문서대로 실행하면 **6회**(`tabs_context` · navigate+Step 1 배치 · Step 2 · 폴링① · 폴링② · 읽기 배치 — 검증 회차 실측)이고, 폴링①이 30초 상한 안에서 `DONE` 을 잡으면 5회다. 코드·문서는 그대로 둔다.
- 배치 발행→스크립트 실행 시작(코드 블록 생성·전송): 42.0초(8.1KB) / 47.8초(9.2KB) / 101.8초(10.7KB — 주석 포함 신 스크립트; 생성 속도 편차 포함) — S5(ii) 미채택이라 그대로 남는 비용
- `document.hidden`: false / false / **true**(사용자가 다른 창을 보던 중) — fetch 수집 속도 영향 없음, 대기 클램프만

### A/B 집합 대조 (같은 세션, A 06:55 → B 06:58)

| 매장 | A 원본 | A 유일 | B(uniq) | onlyA | onlyB | 저점수 필드 차이 | B `createdAt` 최소 |
|---|---|---|---|---|---|---|---|
| 김치찜의 정석 | 167 | 167 | 167 | [] | [] | 0 | 2026-08-23 |
| 참 제육 | 211 | 211 | 211 | [] | [] | 0 | 2026-08-23 |
| 퍽퍽살이 싫어 내가 만든 곱도리 | 92 | 92 | 92 | [] | [] | 0 | 2026-08-23 |

진단 회차(06:05, 166/211/92) 대비 김치찜 +1 은 06:06 에 달린 5점 리뷰(진단 기준선 기록) — 신규 유입 차집합은 이번 A/B 사이에는 0.

### 저장 스크립트 사본 dry-run (PC `$HOME/skillwork`, 신 스크립트 md5 `42b74905…`; 실제 파일 md5 `5508d87b…` mtime `2026-09-20 01:33:49` 불변)

- T2 원본 사본 → `{"new":1,"deleted":3,"rows":4,"date_updated":0,"date_unparsed":0,"verified":true}` (삭제 114SR5·0E0R5H·14D7ZC, 신규 1VNPTE; 재열기 4행)
- T3 가짜 행 2(FAKE01 범위 안·FAKE02 범위 밖) → `deleted 5, rows 4, verified true`
- T4 가짜 행 2 + 참 제육 `ok:false` → `deleted 3, rows 6, untouched_rows 4, verified true, skipped [참 제육]`
- TD 날짜 갱신 → `date_updated 1, date_unparsed 1, verified true`(위 개선안 ④ 행)
- T5 전부 `ok:false` → `saved:false`, 사본 md5 불변

### 하지 않은 것

- S4(동시 호출)·S5(ii)(스크립트 재주입)·개선안 ③(null 경로 reason)·⑤(kept 행 값 갱신) — 사용자 이월.
- `verified: false` 경로 실측, 로그아웃 상태에서 신 Step 1 재실측(진단 회차 실측으로 갈음), 다른 날 재실측.
- `.skill` 재패키징 · 재업로드 · `README.md` 수정.

### 검증 회차에서 볼 것

- 위 항목별 "바꾼 것"이 저장소 `SKILL.md` 에 실재하는지(절 이름·함수명으로), `grep` 잔존 0 목록이 그대로인지, 코드 블록 검사(코드펜스 28 · js 6 `node --check` · bash 4 `bash -n` · python `ast.parse`).
- 실측 재현: Step 0 세 줄(실제·빈 HOME·잠금파일), 3매장 `ok:true`·`warn:""`, 판정 재현 10케이스, dedup 시뮬레이션, 폴링 2회·감지 지연, 읽기 배치 4개 길이, dry-run T2~TD(`verified`·`date_updated`·`date_unparsed`), 실제 파일 md5 불변.
- 설치본 md5 는 재업로드 전이라 저장소와 다른 것이 정상(`abeb17eb…` vs `71068968…`).

## 검증 회차 결과 기록 (2026-09-23)

근거: 사용자 폴더 `coupang-review_검증_2026-09-23.md`(검증 세션 — 수정 회차 커밋 `61eeb09` 대상, 저장소·SKILL.md 무변경, push 없음). 시각은 UTC. 아래는 요약이고 숫자는 원문 그대로 옮겼다.

- **재현 실패 0건.** 실측 1~9 전부 수정 기록의 값·방향과 일치(9 로그아웃 실측 포함). 문서·코드 대조 11행 전부 일치, 파일 전체 grep 잔존 목록 동일, 코드펜스 28 · javascript 6블록 `node --check` · bash 4블록 `bash -n` · 3-2 python `ast.parse`(5,468자, md5 `42b74905334389739b9951ec98057020`) 통과, UTF-8 정상.
- 기록 문구 불일치 1건(재현 실패로 분류 안 함): "개정안 1~14" vs "## 점검표 개정안" 목록 1~13 → 아래 "기록 정정" 1번에서 처리. 참고 1건: SKILL.md 300행 "102·585·409·218자"는 진단 회차 값 → "다음 점검에서 대조할 것"으로.
- Step 0(PC, 저장소 블록 그대로): 실제 HOME `FOLDER_OK / OPENPYXL_OK / UNLOCKED` + `백업 완료: 쿠팡_저점수리뷰_20260923_071805.xlsx`(md5 = 원본). 빈 HOME `NO_FOLDER` → `NO_FOLDER — 백업 건너뜀 (Step 3도 실행하지 않는다)`, 생성 0. 잠금파일(가짜 HOME) → `LOCKED`.
- Step 1(로그인, 가시 탭): `{"st":"STATUS:200","path":"store.coupangeats.com/merchant/management/reviews/780573","isLogin":false,"hasPw":false,"preview":""}` — `[BLOCKED` 없음.
- Step 2(B 1차 07:24): 3매장 `ok:true` · `warn:""` · apiTotal=collected 167/211/92 · 중복 0 · ratingFail 0 · 저점수 2/2/0. `createdAt` 최소 2026-08-23 = startDate. B 2차(07:26)도 동일. 없는 storeId → `API 오류 10001: 상점 정보를 찾을 수 없습니다.` 판정 재현 12케이스·중복 제거 시뮬레이션 4케이스 모두 기록과 일치.
- **A/B 집합 동일:** orderReviewId 167/211/92, onlyA·onlyB 0, 저점수 필드(stars·orderNo·menu·reviewText) 차이 0. 날짜 값도 A `orderDate`와 B `reviewDate`가 4건 모두 같은 날.
- **수집 시간:** B 1차 31.6초(07:24:44.70 → 07:25:16.27) vs A 37.8초(07:22:29.57 → 07:23:07.38). B 2차 31.2초. 페이지당 평균 ms B 312.7~324.3 / A 372.9~390.3 — 요청 경로가 같아 서버 응답 편차로 판단(검증 회차).
- **폴링(문서대로 단독 호출, 가시 탭):** B 1차 2회(폴링① 30초 상한 `LOG` → 폴링② 즉시 `DONE`). B 2차 정밀 계측: 실행 시작 07:26:57.031, 폴링① `t0` 07:26:58.633, `_res` 설정 07:27:28.188 → 폴링①이 30초 상한(07:27:28.633) 전에 `DONE` — **감지 지연 ≤0.25초**. 같은 페이지에서 `const t0` 재선언 호출도 오류 없음. A(옛 폴링) 3회, 감지 지연 ≈1.4초.
- **도구 호출 수(문서대로): 6회** — `tabs_context` 1 · navigate+Step 1 배치 1 · Step 2 1 · 폴링① 1 · 폴링② 1 · 읽기 배치 1(B 1차). 폴링①이 상한 안에서 `DONE` 을 잡으면 5회(B 2차). A 7회.
- 읽기 배치(S5(i)): 111·597·421·228자(`_res` 전체 1,250자), 4개 모두 `[TRUNCATED]` 없음. 저점수 1건 240·135·104·98자 — 1VNPTE 240자는 문서 "97~239자"와 측정 단위 차이로 봄.
- **코드 블록 발행→페이지 실행 시작: 27~36초** — A 27.1초(7,964자/9,030B) · B 1차 33.6초 · B 2차 35.7초(9,080자/10,582B). 수정 회차(42~101.8초)보다 짧지만 여전히 코드 크기에 비례.
- **벽시계 navigate→읽기 끝: A 87.0초 → B 107.6초.** 원인: 발행 시간 +6.5초, navigate→Step 2 발행 전 구간(B 는 Step 1 뒤 계측 설치·확인 `date` 가 끼어 약 19초, A 약 14초). 수집 자체는 B 가 6초 빨랐다.
- **로그아웃 실측으로 결함 2 의 [추론] 해소:** 매장 URL → `store.coupangeats.com/merchant/login?redirectUrl=…`(쿼리 키 `redirectUrl` 1개). 신 Step 1 `{"st":"STATUS:401","path":"store.coupangeats.com/merchant/login","isLogin":true,"hasPw":true,…}` — 차단 없이 네 값 모두 나옴. 수정 기록 "결함 2" 행의 "[추론 — 이번엔 로그아웃 안 함]"이 실측으로 확인됐다.
- **dry-run(PC 사본, 3-2 블록 md5 `42b74905…`, JSON 은 B 1차):** T2 `new 1, deleted 3, rows 4, untouched 0, date_updated 0, date_unparsed 0, verified true`(삭제 114SR5·14D7ZC·0E0R5H, 신규 1VNPTE) · T3 `deleted 5, rows 4, verified true` · T4 `deleted 3, rows 6, untouched_rows 4, verified true, skipped [참 제육]` · TD `date_updated 1, date_unparsed 1, verified true`(02LD1V 09-14 복원, 0FJ8NT 옛 값 09-11 유지) · T5 `saved:false`, 사본 md5 불변 — 수정 기록과 같다.
- **실제 파일 불변:** md5 `5508d87b1ad9e6f66c22a34f24a2971f`, mtime `2026-09-20 01:33:49.2 +0000`.
- **패키징:** zip 안 `coupang-review/SKILL.md` 하나, md5 패키징 전·후 `71068968f4b3b99a792cb625a99a658c` 동일, 563행 `name: "coupang-review"`. 이전 `.skill`(09-09)은 `coupang-review-skill_검증_20260923/coupang-review_20260909.skill` 로 보관. **사용자 재업로드 완료** — 기록 정정 회차 시작 시 설치본 md5 = 저장소 실측(아래).
- 검증 회차가 하지 않은 것: `verified: false` 경로(조건 미생성 — 수정 회차에 이어 두 회차 연속 미실측), 실제 엑셀 Step 3, `size` 변경, push.

## 기록 정정 (2026-09-23 기록 정정 회차 — 검증 회차 지적 처리, 3차 커밋)

세션: Cowork 클라우드(모델 설정값 `claude-opus-5-5`). `SKILL.md`·`README.md` 무변경, 재패키징·재업로드 없음(검증 세션이 패키징, 사용자가 재업로드 완료).

- **시작 전 확인(실측):** 스킬 호출 헤더 Base directory(`/root/.claude/skills/synced/<id>/coupang-review/SKILL.md`)의 설치본 563행(`wc -l`), md5 `71068968f4b3b99a792cb625a99a658c`, 2행 `name: "coupang-review"` — 저장소 `61eeb09` 와 동일. **저장소에 따옴표 형태를 둔 뒤 재업로드하면 설치본 md5 가 저장소와 같다(2026-09-23 실측).** `checklist.md` [시작 전 확인 ②] 에도 같은 문장을 넣었다.
- **정정 1 — 개정안 14 번호 대응:** "## 점검표 개정안" 목록 끝에 `14.` 추가("수정 회차에서 사용자 지시로 신설" 표기) — 개선안 ④(날짜 열 `createdAt`) 채택에 따라 점검표 A 항목·[의도된 동작]·"되돌리면 안 되는 것" 표의 날짜 열 서술을 "둘 다 `createdAt`"으로 갱신. 파일 전체 grep 으로 "개정안 1~14" 2곳(머리말 2차 커밋 줄, 수정 기록 도입부)에 14 의 정의를 병기. `checklist.md` 머리말은 이미 1~14 라 그대로.
- **정정 2 — 도구 호출 수 7 / 7 / 5:** 수정 기록 "속도 기준선 전/A/후" 전체 항목의 해당 줄 아래에 병기 — 후의 5회는 폴링①을 Step 2 배치에 묶은 실행이라 SKILL.md("Step 2 실행과 폴링은 배치로 묶지 않는다")와 다른 방식이었고, 문서대로면 6회(검증 회차 실측; 폴링①이 상한 안에서 `DONE` 을 잡으면 5회). 원래 줄은 보존, 코드·문서는 그대로.
- **기록만 — SKILL.md 300행 수치:** "4개 실행이 각각 102·585·409·218자"는 진단 회차(수정 전 코드, `warn` 필드 없음) 값이고 수정 후 값은 111·597·421·228자. 저점수 1건 최대 길이도 문서 239자 vs 검증 240자(측정 단위 차이). 틀린 값이 아니라 SKILL.md 는 고치지 않고 "다음 점검에서 대조할 것"에 남겼다.
- 추가한 절: 이 파일 머리말의 검증·3차 커밋 줄, "검증 회차 결과 기록 (2026-09-23)", 이 절, "다음 점검에서 대조할 것" 추가 항목.
- 파일 전체 grep(정정 후): `개정안 1~14` 3곳(머리말 2차 커밋 줄·수정 기록 도입부 — 둘 다 14 정의 병기, 검증 결과 절의 지적 인용 1곳), 목록 `14.` 1곳. `7 / 7 / **5**` 원래 줄 1곳 + 바로 아래 정정 병기. `checklist.md` 의 `1~14` 는 머리말 1곳(무변경), 따옴표 형태 재업로드 문장은 [시작 전 확인 ②] 1곳. SKILL.md md5 `71068968…` 무변경(정정 전후 재확인).

## 기간 변경 회차 (2026-09-23 — 사용자 요청: 조회 기간 1개월 → 3개월, 속도 S4(동시 2) 채택)

정기점검이 아니라 사용자가 직접 요청한 변경이다. 배민 스킬과 같은 세션에서 함께 진행했고, 순서는 사용자가 고른 대로 "실측 → 수정 → 같은 세션 실제 실행 검증 → 패키징"이다. 엑셀 저장(Step 3)은 하지 않았다.

### 사전 실측 (수정 전, page=1 만 호출해 `total` 읽기)

| 매장 | 1개월(8/23~) | 3개월(6/23~) |
|---|---|---|
| 김치찜의 정석 | 168 | 509 |
| 참 제육 | 211 | 844 |
| 곱도리 | 92 | 414 |
| 합계(페이지) | 471 (95p) | **1,767 (354p)** |

### 항목별 변경 (SKILL.md, 커밋 대상)

| 항목 | 위치 | 변경 |
|---|---|---|
| 기간 | Step 2 `monthsBack(today, 1)` → `3`, description·98행 설명·`apiTotal===0` 안내·엑셀 현황 문구·최종 보고·트러블슈팅 | 1개월 → 3개월. 엑셀 현황 문구에 "첫 실행에서 31~90일 전 저점수가 한꺼번에 신규로 들어온다" 명시 |
| S4 | 설계 근거 3번째 불릿, Step 2 `const CONC = 2`, 페이지 루프(`apiTotal !== null` 분기) | 순차 루프를 워커 2개(`next` 공유 카운터)로 교체. `total` 은 page 1 단독 응답에서만 읽는다(불변). 401(fatal) 이면 워커가 멈추고 못 받은 페이지는 `failedPages` 에 넣어 `ok=false`. 결과는 `results[p]` 로 모아 페이지 순서대로 이어 붙임. 진행 로그는 받은 페이지 수(`got/pages`) |
| 긴 결과 읽기 | 결과 읽기 절 | 3건씩 쪼개 읽기를 `slice(0,3)` 한 줄 예시에서 `ceil(length/3)` 개 실행을 `browser_batch` 1회로 묶는 절차로 확장 |
| 폴링 소요 기준 | 완료 폴링 불릿 | 3개월·동시 2 실측(80초, 폴링 3회 안팎) 추가 |
| 점검표 | [의도된 동작] 순차 호출 항목·조회 기간 항목 | S4 채택(사용자 승인)·3개월로 갱신. "동시 3 이상 금지" 유지 |

### A/B (같은 세션 09:03~09:09 UTC, 3개월, A = `CONC=1` 순차 / B = `CONC=2`; 감사용 사본은 `ids`·`ms`·`totals` 필드만 덧붙임)

| 매장 | apiTotal A/B | collected A/B | 저점수 A/B | orderReviewId onlyA/onlyB | 모든 페이지 `total` 일치(B) | 매장 소요 A → B |
|---|---|---|---|---|---|---|
| 김치찜의 정석 | 509/509 | 509/509 | 5/5 | 0/0 | 101/101 | 47.9s → 23.5s |
| 참 제육 | 844/844 | 844/844 | 5/5 | 0/0 | 168/168 | 78.9s → 38.0s |
| 곱도리 | 414/414 | 414/414 | 3/3 | 0/0 | 82/82 | 36.3s → 17.3s |
| 합계 | | | 13 | | | **164.7s → 80.4s (−51%)** |

3매장 `ok:true`·`warn:""`·`ratingFail 0`·403/오류 0·중복 0. 저점수 orderNo 집합도 A=B. 합격 기준(집합 동일 + apiTotal 동일 + 오류 0) 통과. **"다른 날 1회"는 미실시** — 다음 실제 실행이 그 역할.

- 결과 읽기: 매장 JSON 길이 977·741·570자(저점수 5·5·3건). 김치찜은 1,000자에 근접 — 3개월에서는 매장 단위 읽기가 잘리는 일이 흔해질 것이라 3건씩 쪼개 읽기 절차를 배치형으로 확장했다.
- 페이지당 소요(순차): 약 0.47초(165초/354p). 동시 2에서도 서버 응답 저하 없음.
- 폴링을 `browser_batch` 로 6개 묶어 보내니 배치 자체가 도구 타임아웃으로 끊겼다(페이지 수집은 계속됨) — SKILL.md 의 "폴링은 배치로 묶지 않는다" 규칙이 맞다.

### 수정 회차 검사

코드펜스 28(짝수), UTF-8 정상, `name: "coupang-review"` 유지, javascript 블록 6개 `node --check` 통과, 잔존 "1개월" 2건은 모두 변경 이력 설명. python 문자열 치환 12건 각 1회 매칭 확인 후 적용.

### 하지 않은 것

- Step 3(엑셀 저장) 미실행 — 첫 3개월 실행에서 신규 다건이 들어가는 것은 사용자가 알고 있다.
- S4 "다른 날 1회" 검증.
- 설치본 재업로드(사용자 몫 — 패키징까지만).

## 기간 변경 회차 2 (2026-10-17 — 사용자 요청: 조회 기간 3개월 → 6개월)

정기점검이 아니라 사용자가 PC(데스크톱 Code 탭, `/coupang-review` 인자)로 직접 요청한 변경이다. 순서는 1회차와 같다: 사전 실측 → 수정 → 같은 세션 실제 실행 검증(Step 3 없음) → 패키징. 작업 모델 Claude Opus 5.5, 브라우저 Claude in Chrome(사용자 크롬, 로그인 상태).

### 시작 전 확인

- 저장소 HEAD `1657aa4`(= origin/main)와 설치본이 달랐다. 설치본(577행, LF, md5 `b449429ae4eb388fff1525dec6cbfa76`)은 사용자 폴더 경로가 `$HOME/mnt/review`, 저장소는 `$HOME/mnt/claude`(5행 차이, 그 밖엔 같음). 2026-10-10 재업로드분이 저장소에 없던 것이다 → 설치본으로 저장소를 맞춰 따로 커밋(`4f043ec`)한 뒤 수정했다. 그대로 저장소본을 재패키징했으면 폴더 경로가 되돌아갔다.

### 사전 실측 (page=1 로 `total` 읽기, 2026-10-17 02:00 KST 무렵)

| 매장 | 3개월(7/17~) | 6개월(4/17~) | 6개월 마지막 페이지 `createdAt` |
|---|---|---|---|
| 김치찜의 정석 | 487 | 1,092 | (본 수집에서 `ok`·정확 일치로 확인) |
| 참 제육 | 810 | 1,729 | 2026-04-17 ×4 |
| 곱도리 | 362 | 758 | 2026-04-18 · 04-17 · 04-17 |
| 합계(페이지) | 1,659 (333p) | **3,579 (717p)** | |

- API 는 6개월 범위를 그대로 받는다 — 마지막 페이지 `createdAt` 이 startDate 와 같고, 6개월 `total` 이 3개월의 약 2.1배.
- 김치찜 6개월 첫 요청(페이지 로드 직후)이 HTTP 200 + `code:"50001"`(`외부 API 호출을 실패하였습니다.`)로 1회 실패. 1.5초 간격 같은 요청 4회(그중 5/17 시작 1회)는 전부 정상(286~1,143ms) → 일시 오류로 판단. 이 코드는 이전 기록에 없다.

### 항목별 변경 (SKILL.md, 커밋 대상)

| 항목 | 위치 | 변경 |
|---|---|---|
| 기간 | Step 2 `monthsBack(today, 3)` → `6`, description·98행 설명(클램핑 예시 8/31 − 6개월 = 2/28)·`apiTotal===0` 안내·엑셀 현황 문구·최종 보고 | 3개월 → 6개월. 엑셀 현황 문구에 "첫 실행에서 약 91~180일 전 저점수가 한꺼번에 신규로 들어온다" |
| 폴링 소요 기준 | 완료 폴링 불릿 | 6개월·동시 2 실측(166초, 폴링 5회째 `DONE`) |
| 긴 결과 읽기 | 결과 읽기 절 3건씩 쪼개기 괄호 | 매장당 저점수 6~7건, 매장 JSON 904·960·1,053자 |
| 트러블슈팅 | "오래 걸림" 행 수치, `API 오류 50001` 행 신설 | 50001 은 기록만 — API 오류 봉투 재시도 정책은 바꾸지 않았다 |
| 점검표 | [의도된 동작] 조회 기간 항목 | 6개월로 갱신 |

### 같은 세션 실제 실행 (Step 2, 6개월, 02:00:30~02:03:16 KST)

수정한 Step 2 블록을 주석만 빼고 그대로, 계측 2줄(`window._t0`·`window._t1`)을 덧붙여 실행. 판정 로직은 건드리지 않았다.

| 매장 | apiTotal | collected | 저점수 | 별점분포(1~5) | ok | 매장 JSON 길이 |
|---|---|---|---|---|---|---|
| 김치찜의 정석 | 1,092 | 1,092 | 6 | 1/0/5/17/1069 | true | 1,053 |
| 참 제육 | 1,729 | 1,729 | 7 | 3/1/3/29/1693 | true | 960 |
| 곱도리 | 758 | 758 | 6 | 1/1/4/17/735 | true | 904 |

- 3매장 `warn` 빈 문자열·`ratingFail 0`·실패 페이지 0·중복 0·403/50001 0. 소요 166.2초(717페이지, 페이지당 약 0.23초 — 1회차 3개월 80.4초/354p 와 같은 속도). 폴링 5회째 `DONE`(14회 상한 안).
- 엑셀(2026-10-15 10:02 저장, 15행)과 대조(읽기만): 첫 6개월 실행의 예상 신규 6건 — 김치찜 1SD0GR(07-12)·0MVFLZ(05-16)·0M1XVN(04-18), 곱도리 29PASB(05-28)·08MT9W(05-13)·166KT4(04-18). 전부 7/17 이전(3개월 밖)이라 기간 확장으로 들어오는 것이다. 참 제육 045WWT(07-15)는 이미 엑셀에 있어 유지된다(3개월이었으면 오늘 지워질 행).
- 같은 대조에서 엑셀에 있는데 이번 EXPOSE 수집에 없는 행 2건: 김치찜 0DVRWY(08-06)·곱도리 29TDWG(10-05). 둘 다 기간 안이라 6개월 변경과 무관(상태 변경·삭제 추정) — 다음 실행에서 삭제로 나온다.

### 수정 회차 검사

코드펜스 28(짝수), frontmatter `name: "coupang-review"` 유지, javascript 블록 6개 `node --check` 통과, 남은 "3개월" 3곳(98·296·373행)은 모두 변경 이력. python 문자열 치환 10건 + 행 삽입 1건, 각 1회 매칭 확인 후 적용.

### 하지 않은 것

- Step 3(엑셀 저장) 미실행 — 첫 6개월 실행에서 신규 6건·삭제 2건이 나올 것을 사용자에게 알렸다.
- 50001 재시도 추가(행동 변경이라 사용자 결정 몫 — 기록만). → 같은 날 "재시도 회차"에서 사용자 요청으로 넣음(아래).
- 다른 모델 검증 세션, 설치본 재업로드(사용자 몫 — 패키징까지만).

## 재시도 회차 (2026-10-17 — 사용자 요청: `API 오류 50001` 로 매장이 확인필요가 되지 않게)

정기점검이 아니라 사용자가 PC(데스크톱 Code 탭)에서 `/q-review-all` 실행 뒤 "김치찜만 다시 수집하고 해당 문제 발생 안 되게끔 스킬 수정해줘"로 직접 요청한 변경이다. 작업 알고리즘의 **작은 작업**(외부 쓰기 없음): 이 세션에서 설계·구현·같은 세션 실제 실행, 검증은 다른 세션·다른 모델 몫. 작업 모델 Claude Opus 5.5, 브라우저 Claude in Chrome(사용자 크롬, 로그인 상태).

### 시작 전 확인

- 저장소 HEAD `ace135d`(= origin/main), 설치본 md5 = 저장소 `SKILL.md` md5 `070130d5f3b0db1126d22897a357ff87`(578행, LF) — 같음.

### 원인 실측 (2026-10-17, KST)

| 시각 | 회차 | 매장·페이지 | 결과 |
|---|---|---|---|
| 02:00 무렵 | 기간 변경 리허설 | 김치찜 p1 | 50001. 곧바로 같은 요청 4회는 정상 |
| 09:38 | `/q-review-all` | 김치찜 p1 | 50001 → 김치찜 `ok:false`(엑셀 행 6개 보존). 참 제육·곱도리는 정상 |
| 09:53 | 김치찜만 재수집(옛 코드) | 김치찜 p3 | Resource Timing: HTTP 200·418바이트·시도 1번 → API 오류 봉투로 추정(코드는 못 봄). 응답 1,156ms 는 그 회차 정상 응답 146건(중앙값 466 · p99 766 · 최대 1,029ms — 최대는 p1)보다 느림 → `페이지 실패 p3`(1,086/1,091) |
| 09:56 | 같은 탭에서 한 번 더(옛 코드) | — | 1,091/1,091 `ok`. 저장: 신규 0 · 삭제 1(1VNPTE — 게시중단 접수분, EXPOSE 에서 빠짐) · 18행 · 검증 통과 |
| 10:04 | 재시도 리허설(새 코드) | 곱도리 p6·p7 | **실제 50001** → 1초 뒤 다시 불러 둘 다 정상 |

- 포털 화면 자신의 리뷰 요청(페이지 로드 1.3초, `startDateTime`=`exclusiveEndDateTime`=오늘인 빈 범위 399바이트)은 우리 첫 요청(45초)과 겹치지 않았다 → "화면 요청과 겹침" 가설은 이번엔 아니다.
- 해석[추론]: 매장의 6개월 조회 첫 요청들이 느리고(서버 쪽이 덜 데워진 듯) 그중 가장 느린 것이 서버 안쪽 호출 실패로 50001 이 된다. 다시 부르면 정상이다. 김치찜만의 일이 아니다(곱도리 p6·p7).

### 완료 기준 · 막음 기준

막음 기준(작업 알고리즘 5절 읽기 전용 수집): **리뷰 누락·중복, 점수 판정 오류, 기존 엑셀 덮어쓰기.**

| 무엇이 | 왜 | 지키는 곳 |
|---|---|---|
| `code` 5xxxx 봉투는 같은 요청을 1초·3초 뒤 최대 2번 더 부르고, 받으면 `ok` 그대로 + `warn` `서버 일시 오류 재시도 N회` | 첫 요청 일시 오류 한 번으로 매장 전체가 확인필요가 되지 않게 | `page()` · `one()` · 시험 S2·S3·S9·S11 · 리허설 |
| `1xxxx` 는 재시도 없이 즉시 실패 | 다시 불러도 같은 답 | `page()` · S6 |
| 401 은 즉시 치명(재시도 없음), 네트워크·HTTP 오류는 종전대로 2번 시도 | 동작 불변 | `page()` · S7·S8 |
| 매장당 재시도 총 6번(`API_RETRY_BUDGET`), 매장마다 새로 | 서버 장애 때 지연을 묶음 | `one()` · S5 |
| 재시도 뒤에도 실패하면 `ok:false`, 사유에 오류 문구(`페이지 실패 pN — <오류>` · `(재시도 N회 뒤)`) | 엑셀 행 보존 + 원인 보임 | `one()` · S4·S5 |
| `total` 은 page 1 단독 응답, 2페이지부터 동시 ≤ 2 | 2026-06-22 잘못된 total | `one()` 워커 · S10 |
| 오류가 없으면 결과·호출 수가 옛 코드와 같음 | 동작 불변 | S1 |
| 실제 환경(로그인 크롬, 3매장 6개월) 쓰기 0 실행에서 3매장 `ok`, 오늘 수집과 같은 결과 | 실제 환경 리허설 | 같은 세션 실제 실행(아래) |

### 항목별 변경 (SKILL.md · checklist.md, 커밋 대상)

| 항목 | 위치 | 변경 |
|---|---|---|
| 재시도 | Step 2 상수(`API_RETRY` `/^5\d{4}$/` · `API_RETRY_WAIT [1000, 3000]` · `API_RETRY_BUDGET 6` · `apiRetryLeft`), `page()` | `for (;;)` 루프로 바꿔 5xxxx 봉투면 대기 뒤 `continue`, 아니면 종전대로 반환. 네트워크·HTTP 오류는 `net` 카운터로 종전과 같은 2번 |
| 총량·경고 | `one()` | 시작에서 `apiRetryLeft[store.id] = 6`, 끝에서 쓴 수를 `warn` 에 |
| 실패 사유 | `one()` `failErr` | 처음 실패한 페이지의 오류 문구를 `페이지 실패 pN` 뒤에 붙임(09:53 의 p3 은 원인을 알 수 없었다) |
| 문서 | 설계 근거 bullet 신설, 판정 절 `warn` 종류, 최종 보고 예시, 트러블슈팅 `API 오류 <code>`·`50001` 2행 | 새 동작과 실측 |
| 점검표 | "되돌리면 안 되는 것" 표 1행, [의도된 동작] 1항, 버전 v3.1 | 같음 |

### 시험 (node, 세션 scratchpad `retry_test.js`)

Step 2 블록을 `SKILL.md` 에서 그대로 꺼내 가짜 API(`vm` 컨텍스트, 대기 1/50 축소)로 돌림. **28/28 PASS** — S1 정상(새/옛 결과·호출 수 동일) · S2 p1 50001 1회(새 ok·옛 `ok:false` 재현) · S3 p2 50001 2회(옛 `페이지 실패` 재현) · S4 p1 지속 50001(3번 부르고 `(재시도 2회 뒤)`) · S5 장애(총량 6 에서 멈춤, 호출 13, 다음 매장 총량 새로) · S6 10001 재시도 없음 · S7 401 · S8 HTTP 500 2번(옛 코드와 같음) · S9 숫자 code · S10 동시 ≤ 2·p1 단독 · S11 50001→네트워크 오류→정상 · S12 대기 적용 · S13 로그 줄.

### 자체 검토 (워크플로 에이전트 3개)

코드 정확성(Opus 5.5) · 문서 일관성(Sonnet) · 적대적 시험(Sonnet, 36경우 — code 변형 12종·total 없음·재시도 중 401·총량 소진·느린 50001·밀림+재시도). **세 렌즈 모두 "다음 단계로 가도 된다", 막음 0.** 이번에 새로 쓴 문구 2건은 바로 고침: 사유 꼬리 `(재시도 N회 뒤)` 의 N 은 그 요청 기준이라 총량을 먼저 다 쓰면 안 붙거나 작게 나온다는 설명, 점검표 행의 발생 횟수(두 번 → 세 번). 나머지는 이월.

### 같은 세션 실제 실행 (재시도 리허설 — Step 2 새 블록 그대로, 엑셀 쓰기 0, 10:04:21~10:06:56 KST)

새로 navigate 한 탭에서 로그인 확인 뒤, 시험용 `window.fetch` 감싸기로 김치찜 p1·참 제육 p3 첫 호출에만 50001 봉투를 한 번씩 돌려주게 하고(블록은 고치지 않음), 끝난 뒤 원래 `fetch` 로 되돌림.

| 매장 | apiTotal | collected | 저점수 | 별점분포(1~5) | ok | warn |
|---|---|---|---|---|---|---|
| 김치찜의 정석 | 1,091 | 1,091 | 5 | 1/0/4/17/1069 | true | 서버 일시 오류 재시도 1회(주입 p1) |
| 참 제육 | 1,730 | 1,730 | 7 | 3/1/3/29/1694 | true | 서버 일시 오류 재시도 1회(주입 p3) |
| 곱도리 | 758 | 758 | 6 | 1/1/4/17/735 | true | 서버 일시 오류 재시도 2회(**실제** p6·p7) |

- 3매장 apiTotal·별점분포·저점수 주문번호 집합이 같은 날 09:38(참 제육·곱도리)·09:56(김치찜) 수집과 같다. 실패 페이지 0·중복 0·`ratingFail` 0. 소요 155초(재시도 대기 포함), 폴링 5회째 `DONE`.
- 옛 코드였으면 곱도리가 `페이지 실패 p6,p7` 로 확인필요가 됐을 실행이다.

### 수정 회차 검사

코드펜스 28(짝수), frontmatter `name: "coupang-review"` 유지, javascript 블록 6개 `node --check` 통과, 옛 문구("API 오류 봉투를 재시도하지 않는다" 등) 전체 검색 0 — 남은 "재시도해도 같은 답"은 1xxxx·401 에만 걸림.

### 이월

1. 재시도 대기(1~4초, 매장당 최대 약 12초) 동안 리뷰 추가·삭제가 겹치면 페이지 밀림 구간이 그만큼 늘어난다 — 옛 코드의 동시 2 순서 뒤섞임과 같은 모양의 위험(여러 우연이 겹칠 때).
2. 이론상 최악(5xxxx 봉투가 매번 15초 가까이 걸리고 3매장 모두 총량을 다 씀)이면 폴링 상한 약 7분을 넘길 수 있다 — 데이터는 안 망가지고 결과를 늦게 읽을 뿐(여러 우연이 겹칠 때). 실측 50001 은 1초 남짓.
3. `ok:false` 매장에도 `warn` 에 재시도 수가 남고, p1 이 재시도 뒤 `응답 구조 불명` 으로 `fail()` 되면 `warn` 이 비어 있다 — 보고는 `ok:false` 면 사유만 쓰므로 출력 영향 없음(가끔).
4. `code` 가 `'SUCCESS '`(공백)면 성공도 오류로 처리, 재시도 판정만 trim — 이번 변경 전부터, 안전하게 실패(여러 우연이 겹칠 때).
5. Resource Timing 버퍼(기본 250개)라 긴 수집 뒤쪽 페이지는 기록이 안 남는다 — 이번에 곱도리 p6·p7 의 응답 시간은 못 봤다. 원인 조사 때 한계.

### 하지 않은 것

- 리허설의 Step 3(엑셀 저장) — 쓰기 0. 김치찜 재수집 저장은 옛 코드로 따로 했다(위 09:56).
- 다른 모델 검증 세션, push, 설치본 교체·재업로드(사용자 몫 — 커밋·패키징까지).

### 검증·병합 (2026-10-17)

- 검증 회차(`D:\review-verify` 새 세션, Sonnet 5.5 — 구현과 다른 모델): **막음 0 → 다음 단계로 가도 된다.** 완료 기준 1~7 참, 8(실제 환경 리허설)은 원자료가 기록에 없어 "기록 수준에서 참". 새 이월 6~15. 전문 `D:\review-verify\쿠팡재시도_검증_2026-10-17.md`(사용자 폴더).
- 설치본 교체(사용자 결정 — 검증 뒤): 패키지와 같은 `SKILL.md` 로 PC 설치본을 직접 덮어씀, md5 `b394e41ca07c6b30754603154f0359e9`(601행). 옛 설치본 사본 `D:\review\backup\coupang-review_SKILL_PC사본_6개월_재시도전_20261017.md`(md5 `070130d5…`). 다음 실제 수집이 첫 실사용.
- push: 사용자 요청으로 이 기록과 함께 `origin/main` 에 올림.

## 50001 워밍업 회차 (2026-10-20 — 설계안 (a-0) 김치찜만: Step 1 로그인 확인 요청을 워밍업 겸용으로)

작업 알고리즘 **작은 작업**의 ③ 구현(Opus 5.5 · xhigh · ultracode 끔, 부모 운영 세션의 하위 세션). 기준: `D:\review-verify\쿠팡50001_탐색설계_2026-10-20.md`("4. 완료 기준" 표 · "5. 막음 기준" · "② 고르기" — 사용자 "추천대로": (a-0) 김치찜만 · 지금 작은 작업 · 같은 문단 정정 같이 · 효과 판정 실사용 3회 · 첫 실사용은 평소 `/q-review-all` · ③·④·병합은 묻지 말고 이어서). 막음 기준: **리뷰 누락·중복, 점수 판정 오류, 기존 엑셀 덮어쓰기.** 브랜치 `impl-50001-warmup` 에만 커밋 — main·push·패키징·설치본·claude.ai·운영 메모리는 손대지 않았다(병합과 완료 기준 10 은 부모가 ④ 검증 뒤에).

### 시작 전 확인

- 저장소 main = origin/main = `f9e76df`, 작업 트리 깨끗, `SKILL.md` 601행 md5 `b394e41ca07c6b30754603154f0359e9`(= 설치본, 설계 문서 기록).

### 완료 기준 (설계 문서 4절 표 — 이번 회차 판정)

| # | 무엇이 | 이번 회차 |
|---|---|---|
| 1 | Step 1 URL = Step 2 김치찜 p1 URL(문자열) | 시험 B 48/48(KST 16시각 + UTC·LA 각 16) · 리허설 Resource Timing 두 항목 name 비교 true |
| 2 | `st` 는 HTTP 상태만으로, 중단 조건·403 진행 그대로 | 시험 A — 가짜 응답 17종 × 화면 2종에서 `st`·판정·나머지 필드가 옛 코드와 같음 |
| 3 | 본문은 200 일 때만 try, `code` 는 `warm` 으로만(못 읽으면 `NOJSON`), 반환에 URL 없음·1,000자 이하 | 시험 A(warm 값·`[?&]` 없음) · 길이 최대 316자(시나리오)/445자(미리보기 전부 이스케이프) · 리허설 반환 314자 |
| 4 | 15초 `AbortController` → 넘으면 `FETCH_ERROR` | 시험 A 무응답 → `FETCH_ERROR:TIMEOUT(15000ms)`·GO, 타이머 15000ms 하나·정리됨(옛 코드는 무응답이면 끝나지 않음) |
| 5 | Step 1 설명 "`warm` 은 기록용 — 중단·재실행·사용자 경고에 쓰지 않는다" | SKILL Step 1 문단 · 리허설에서 `warm: "50001"` → 멈추지 않고 Step 2 |
| 6 | Step 2 실행 코드 diff 0, 상호 참조는 점검표 | 시험 C — Step 2 블록 바이트 동일(md5 `c7c9aedf11405b98f9d36edc7c584dbf`, 11,379자) · Step 1 밖 코드 블록 13개 동일 · 점검표 v3.2 행 |
| 7 | (세 매장 설정 때만) | 해당 없음 — 김치찜만 |
| 8 | 콜드 상태 실제 환경 리허설, 쓰기 0 | 아래 "같은 세션 실제 실행" — 3매장 `ok`·수집=전체·`warm` 50001 |
| 9·10 | 효과 판정(실사용 3회) · 운영 메모리 `warm` 기록 규칙 | 병합 뒤 부모·운영 세션 몫 |

### 항목별 변경 (SKILL.md 601→627행 · checklist.md, 절 이름 기준)

| 위치 | 변경 |
|---|---|
| Step 1 코드 블록 | 확인 요청 URL 을 `${window.__API__}?storeId=780573&page=1&statusType=EXPOSE&startDateTime=${startDate}&exclusiveEndDateTime=${endDate}&size=5` 로(Step 2 `page()` 의 URL 틀과 같음). 날짜 식(`pad`·`fmt`·`today`·`monthsBack`·`startDate`·`endDate`)은 Step 2 의 같은 이름 줄을 그대로 옮김. 15초 `AbortController` + `finally` 에서 `clearTimeout`. `st` 는 `'STATUS:' + r.status`(본문과 무관) / `'FETCH_ERROR:' + …`. 200 일 때만 본문을 try 로 읽어 `code` 가 `/^\w{1,20}$/` 이면 `warm` 에, 아니면 `NOJSON`. 반환 JSON 에 `warm` 필드 추가(그 밖은 그대로). Step 1 블록 31행 md5 `2ecc9c20c9e74c180fab05fd65e736a7` |
| Step 1 설명 | "`warm` 은 기록용이다 — 중단·재실행·사용자 경고에 쓰지 않는다" 문단(완료 기준 5) + "Step 1 을 마치면 따로 기다리지 않고 곧바로 Step 2 — Step 2 코드를 쓰는 약 30초가 워밍업 간격" |
| Step 2 머리 문장(코드 밖) | "날짜 식은 Step 1 확인 요청과 같다 — 기간·식을 바꾸면 Step 1도 함께" 한 문장. **Step 2 코드 블록은 바이트 동일** |
| 설계 근거 | 5xxxx 문단 정정(아래 "같은 문단 정정") + 새 bullet "Step 1 확인 요청은 Step 2 첫 요청(김치찜 p1)과 같은 URL이다(2026-10-20 — 서버 워밍업 겸용)" — 근거(콜드 시작 0~4초 · 김치찜 7/8 · 곱도리 2/7 · 참 제육 0/8 · 30초~8분 뒤 0번), 요청 +0, 판정 규칙, 날짜 식 같이 고치기, 재시도는 그대로 |
| 트러블슈팅 | 새 행 "Step 1 결과의 `warm` 이 `50001` 등 `SUCCESS` 가 아님" → 정상, 그대로 Step 2. `API 오류 50001` 행은 같은 낡은 서술만 정정(아래) |
| 점검표 | "되돌리면 안 되는 것" 표에 Step 1 ↔ Step 2 날짜 식 · `st`/`warm` · 15초 행, 버전 v3.2 |

### 같은 문단 정정 (고를 항목 3 "같이" — 설계 문서 이월 10 · 2026-10-17 검증 이월 10·11)

| 옛 서술 | 고친 서술 | 근거 |
|---|---|---|
| "2026-10-17 하루에 다섯 번, 모두 매장의 6개월 조회를 시작한 직후의 첫 요청들에서" | "도입 무렵(2026-10-17 02:00~10:06) 다섯 번, 모두 … 시작한 뒤 몇 초 안의 앞쪽 페이지(p1~p7)에서 — 매장의 첫 요청만은 아니다" | 10/17 은 10:55 2번까지 7번. 김치찜 p3·곱도리 p6·p7 은 첫 요청 아님(10/17 검증 이월 11) |
| "김치찜: 기간 변경 리허설 p1" | "기간 변경 사전 실측 p1" | 원로그로는 사전 실측(설계 문서 이월 10) |
| "곧바로 다시 부르면 매번 정상이었다" | "다시 부른 요청은 정상이었다(사전 실측 p1 은 1.5초 간격으로 같은 요청 4번, 곱도리 p6·p7 은 1초 뒤 — 김치찜 실행 p1·재수집 p3 은 옛 코드라 다시 부르지 않았다)" + 메커니즘 뒤에 "도입 뒤 9번 모두 회복, 한 번(10-17 10:55 김치찜 p1)은 3초 뒤 두 번째에 — 요청당 한도를 다 씀" | 즉시 재호출은 5건 중 3건(10/17 검증 이월 11) · 설계 문서 2-1 #1·#7 |
| "1초·3초 뒤 최대 2번 더" · "매장당 지연이 수 초로 묶인다" | "1초 뒤, 다시 3초 뒤(처음 실패로부터 4초)" · "매장당 재시도 대기가 합쳐 최대 약 12초 — 요청 3개 × 4초 — 로 묶인다. 응답 시간은 따로" | 10/17 검증 이월 10 |

- 파일 전체 검색(점검표 "문구 교체는 파일 전체 검색으로"): 트러블슈팅 `API 오류 50001` 행에 같은 서술("첫 요청들", "리허설 p1", "하루 다섯 번", "곧바로 다시 부른 요청은 전부 정상")이 있어 같은 뜻으로만 고쳤다. 고친 뒤 `SKILL.md`·`checklist.md`·`README.md` 에서 `리허설 p1`·`매번 정상`·`하루 다섯 번`·`곧바로 다시 부른 요청은 전부`·`첫 요청들` 0건. `수 초` 는 Step 2 코드 안 주석(627행 판 154행) 한 곳만 남음 — Step 2 diff 0 이라 둠(이월 1).

### 임의 결정

1. `warm` 은 늘 문자열 — 응답 `code` 또는 고정 토큰 `NOJSON`(200 아님 · JSON 아님 · `code` 없음/`null` · 영숫자 1~20자가 아닌 값 모두). "200 일 때만 읽는다" 를 지키려고 200 이 아니면 본문을 읽지 않는다.
2. `code` 는 `/^\w{1,20}$/` 일 때만 담는다 — 서버가 무엇을 주든 반환에 URL·문구가 들어갈 길을 코드로 막음(완료 기준 3, `[BLOCKED]`·길이).
3. 시간 초과 문구는 `FETCH_ERROR:TIMEOUT(15000ms)`(Step 2 의 `TIMEOUT(15000ms)` 와 같은 꼴). 그 밖의 오류는 옛 코드와 같은 `'FETCH_ERROR:' + e.message` — 완료 기준 2(`st` 같음).
4. 15초 타이머는 본문 읽기까지 덮는다 — 머리를 받은 뒤 본문이 멈추면 15초에 `STATUS:200` · `NOJSON` 으로 끝난다(시험 "200 본문 멈춤"). 로그인 판정·진행은 같다.
5. 날짜 식은 Step 2 의 줄을 이름까지 그대로 옮겼다(대조·상호 참조를 쉽게). Step 2 머리 문장(코드 밖)에 상호 참조 한 문장 — 실행 코드 diff 0 은 그대로.
6. 트러블슈팅 `warm` 행을 새로 넣었다(설계 문서 (a-0) 비용의 "트러블슈팅").
7. 점검표 [의도된 동작] 에 `warm` 항목은 넣지 않았다(지시 범위는 "되돌리면 안 되는 것" 행) → 이월 2.

### 시험 (node v24, 저장소 밖 `D:\review-verify\coupang-50001-impl-20261020\`)

- 실행: `node step1_test.js [새 SKILL.md] [옛 SKILL.md]` — 기본값은 이 저장소 작업 트리와 같은 폴더의 `SKILL_main_f9e76df.md`(`git show main:SKILL.md`, md5 `b394e41c…`). 결과 `step1_test_result.txt`. SKILL.md 에서 코드 블록을 글자 그대로 꺼내 `vm` 에서 가짜 `fetch`(Node `Response`)·가짜 페이지(로그인 화면 / 로그인 리다이렉트 화면)·가상 시계(15초 타이머는 시험이 직접 발화)·고정 시각 `Date` 로 돌린다.
- **PASS 277 / FAIL 0.** A 246(가짜 응답 17종 — 401·403 HTML/빈 본문 · 500 HTML · 200+SUCCESS · 200+50001 · 200+10007 · 200 숫자 code · 200 비JSON/빈 본문/`null`/code 없음/code `null`/code 에 URL/code 50자 · 네트워크 오류 — × 화면 2종 × 7검사 + 401 로그인 화면 중단 · 50001 진행 · 무응답 4 · 본문 멈춤 1 · 길이 1) · B 18(KST 00:30·08:30·23:59 × 10/20·8/31·3/31·2028-02-29 + 2024-08-31·12/31·2027-02-28·1/1 의 기대 범위 대조 16 + UTC·LA 각 16시각 일치) · C 3(Step 2 바이트 동일 · 다른 블록 13개 동일 · 블록 수) · D 7(변이 M1 `st` 에 `r.json()` 엮기 · M2 UTC 날짜(KST 세 시각 모두 어긋남) · M3 `warm` 검사 없앰 · M4 `signal` 빼기 · M5 Step 1 만 3개월 · M6 200 아닐 때도 본문 읽기 · M7 `clearTimeout` 빼기 — 모두 잡음) · E 3(javascript 블록 6개 컴파일 · 펜스 28 짝수 · frontmatter `name: "coupang-review"`).

### 같은 세션 실제 실행 (리허설 — 브랜치 Step 1·Step 2·폴링 블록 그대로, 쓰기 0, 10:17:34~10:21:41 KST)

Claude in Chrome(사용자 크롬, 로그인 상태) 새 탭 1개(끝나고 닫음). 직전 쿠팡 조회는 ① 세션 E2(09:40~09:4x) → 약 33분 쉼(콜드). Step 0 백업·Step 3 저장 건너뜀. 측정만 추가: navigate 직후 `performance.setResourceTimingBufferSize(3000)` 한 번(요청 없음). 원자료 `D:\review-verify\coupang-50001-impl-20261020\rehearsal_20261020.txt`.

| 시각(KST) | 무엇 | 결과 |
|---|---|---|
| 10:17:34.7 | navigate — 포털 자신의 요청(김치찜 p1, 오늘~오늘 빈 범위) | 325ms · 709B |
| 10:17:48.1 | **Step 1**(새 URL) | 1,200ms · **418B** → `{"st":"STATUS:200","warm":"50001",…,"isLogin":false,"hasPw":false}` → 중단 조건 아님, `warm` 은 기록만 하고 그대로 Step 2(완료 기준 5) |
| 10:18:35.9 | **Step 2** 첫 요청(김치찜 p1) — Step 1 응답 끝에서 **46.6초** | 450ms · 1,390B 성공. Resource Timing 두 항목 URL 문자열 같음 |
| 10:21:41 | `전체 완료 (ok 3/3)` — 폴링 6회째 `DONE` | 아래 |

| 매장 | apiTotal | collected | 저점수 | 별점분포(1~5) | ok | warn |
|---|---|---|---|---|---|---|
| 김치찜의 정석 | 1,084 | 1,084 | 5 | 1/0/4/19/1060 | true | (없음) |
| 참 제육 | 1,748 | 1,748 | 7 | 3/1/3/29/1712 | true | (없음) |
| 곱도리 | 764 | 764 | 5 | 1/0/4/17/742 | true | (없음) |

- `_log` 의 `다시 부름` 줄 **0**, 실패 페이지 0 · 중복 0 · `ratingFail` 0 · 401 없음. 6개월 요청 721 = Step 1 1 + Step 2 720(217+350+153 페이지 — 재시도 0). Step 2 소요 186초.
- 쓰기 0 확인: `D:\review\쿠팡_저점수리뷰.xlsx` mtime 2026-10-20 08:22:43(아침 `/q-review-all`) 그대로 · `backup\` 최신 08:22:54 · `D:\review` 아래(깊이 2) 10:17 이후 바뀐 파일 0.
- 읽는 법: 김치찜 콜드 첫 6개월 요청의 50001 을 Step 1 이 받았고(418B — 10/17 09:53 "418바이트 봉투로 추정" 과 같은 크기), 46.6초 뒤 Step 2 는 재시도 0 — 설계 때 0 이던 (a-0) 꼴 직접 사례의 첫 1번. 효과 판정(완료 기준 9)은 병합 뒤 실사용 3회 그대로 — 리허설은 세지 않는다. 간격 46.6초는 설계의 30초보다 길다(이 세션이 Step 2 블록을 옮겨 쓴 시간).
- 같은 탭에서 폴링 블록(`const t0`)이 6번 돌았다 — Step 1 의 최상위 `const` 도 같은 REPL 조건이라 같은 탭에서 Step 1 을 다시 돌려도 재선언 오류는 없다고 본다(Step 1 재실행 자체는 요청을 또 보내므로 하지 않음).

### 자체 검토 (에이전트 1개 — 읽기 전용, 하위 토큰 약 18만)

[검토 깊이 규칙]으로 diff·시험·설계 문서 대조. **막음 0, 완료 기준 1~5 참.** 6 의 뒷부분(점검표 행)은 검토 시점에 아직 안 넣어 "거짓" 으로 나왔고 바로 넣었다. 지적된 문서 사실 오류 4건은 이번에 쓴 문장이라 같이 고침: 트러블슈팅 50001 행 "하루 다섯 번"(10/17 은 7번) → "02:00~10:06 다섯 번" · 같은 행 "곧바로 다시 부른 요청은 전부 정상" → 10:55 사례 덧붙임 · "곧바로 같은 요청 4번" → "1.5초 간격으로" · 10:55 사례(도입 뒤)가 "그래서" 앞에 와 인과가 뒤집혀 읽힘 → 메커니즘 뒤로 옮김. 모두 문서 줄 — Step 1 코드 블록은 리허설에서 돌린 그대로(고친 뒤 시험 다시 277/277). 나머지는 이월.

### 이월 (첫 실사용 뒤 한 번에 — 언제 · 조용/요란)

1. Step 2 코드 안 주석(627행 판 154행) "매장당 지연이 수 초로 묶이고" 와 트러블슈팅 50001 행 대응 열 "1초·3초 뒤" 가 설계 근거(최대 약 12초 · 처음 실패로부터 4초)와 표현이 다르다 — Step 2 diff 0 제약으로 둠. Step 2 를 고치는 다음 회차에(조용 · 무해).
2. 점검표 [의도된 동작] 에 "Step 1 `warm` 이 50001 이어도 결함 아님" 한 줄 — 다음 점검표 개정 때(진단 회차가 결함으로 올리지 않게).
3. Step 1 주석 "15초 넘으면 FETCH_ERROR" 는 무응답만 정확 — 머리를 받은 뒤 본문이 멈추면 `STATUS:200`·`NOJSON`(진행 규칙은 같음, 문구만). 리허설한 블록을 그대로 두려고 이번엔 안 고침.
4. 로그아웃 상태에서 새 URL(6개월 조건)이 401 인지는 실측 안 함(로그아웃은 사용자 동의 몫 — P6). 근거[추론]: 옛 URL(로그인 상태에서 10007)도 로그아웃이면 401 — 인증이 파라미터 검사보다 먼저이고, Step 2 는 이미 같은 꼴의 URL 로 세션 만료 401 을 잡는다. 틀려도 요란(Step 2 가 401 로 `ok:false`, 엑셀 보존).
5. Step 1 과 Step 2 사이 간격이 자정을 넘으면 두 URL 이 하루 달라 워밍업 효과만 0(가끔 · 조용 · 무해 — 설계 문서 이월 12 와 같은 계열). 시험은 같은 순간으로 돌린다.
6. 미리보기 150자가 제어문자뿐이면 `\u00XX`(6자) 이스케이프로 반환이 1,000자를 넘을 수 있다 — 옛 코드부터 같고 실제 화면 문구로는 비현실적, `warm` 이 더하는 것은 17자.
7. `warm` 이 `10007` 이면 날짜·`statusType` 이 깨졌다는 신호인데 경고하지 않는다 — Step 2 에서 세 매장이 `API 오류 10007` 로 `ok:false` 가 되어 요란하게 드러나고 엑셀은 보존(기록만).
8. 가짜 환경 시험은 실제 `javascript_tool`(REPL 감싸기 · AbortError 이름 · `[BLOCKED]` · 1,000자 절단)을 흉내만 낸다 — 리허설에서 정상 경로(200+50001)만 실제로 지났다. 401·무응답 경로는 실제 브라우저에서 안 돌림.

### 하지 않은 것

- main 변경 · push · `.skill` 패키징 · 설치본 교체 · claude.ai 재업로드 · 운영 메모리(완료 기준 10) — 부모가 ④ 검증(Fable 5.1, `D:\review-verify`) 뒤에.
- 리허설의 Step 0 백업 · Step 3 저장 — 쓰기 0.

### 검증·병합 (2026-10-20)

- ④ 검증(`D:\review-verify` 새 세션, **Fable 5.1** — 구현 Opus 5.5 와 다른 모델, 에이전트 2개 Sonnet · 약 30만 토큰): **막음 0 → 다음 단계로 가도 된다.** 완료 기준 1~6 참, 7 해당 없음(김치찜만), 8 참(기록·원자료 수준), 9 기록에 있음, 10 부모 몫. 구현 시험 재실행 277/277 · 실제 런타임 시험(실제 `fetch`·타이머·로컬 HTTP 서버) 1,744/1,744 · 문서 사실 대조 44건 불일치 0 · Step 2 블록 md5 `c7c9aedf…` 새·옛 같음. 전문 `D:\review-verify\쿠팡50001_검증_2026-10-20.md`.
- 검증 새 이월(막음 아님 — 전문 "이월" 1~5): ① `~/.claude/commands/q-coupang-takedown.md:30` 이 "쿠팡 스킬 Step 1 과 같다" 며 옛 URL 을 씀(동작 그대로, 문구만 낡음) ② 621행 "그 밖의 페이지에서는 0회" 는 10-17 구간에 묶어 읽어야 맞음 ③ `warm` 은 content-type 을 안 봄(기록용, 영향 없음) ④ 200 본문이 늦으면 Step 1 이 그만큼(최대 15초) 느림 ⑤ 같은 탭 Step 1 재시작 때 최상위 `const` 재선언은 Node 로 재현 못 함(리허설 근거뿐).
- ⑥ 병합(부모 운영 세션, 사용자 "③·④·병합은 묻지 말고 이어서" — 설계 문서 "② 고르기"): `impl-50001-warmup` → main fast-forward(`71fb240`) · 병합 뒤 전체 시험 1회(`git show main:SKILL.md` 로 꺼낸 판) 277/277 · `.skill` 재패키징(`D:\review-verify\coupang-review.skill`, 안의 SKILL.md md5 `218e2e29…`) · PC 설치본 교체 md5 `218e2e29c54dc844f68b4f913810ded4`(627행, 실제 파일은 `…\AppData\Local\Claude-Data\…\skills\coupang-review\SKILL.md` 하나 — `Packages\…\LocalCache\Roaming` 경로는 앱 가상 경로라 같은 파일) · 옛 설치본 사본 `D:\review\backup\coupang-review_SKILL_PC사본_재시도_워밍업전_20261020.md`(md5 `b394e41c…`) · 운영 메모리 `coupang-retry-50001` 에 `warm` 기록 규칙(완료 기준 10) · push.
- 함정: 이 저장소는 `core.autocrlf=true` 라 체크아웃한 작업 트리 SKILL.md 가 CRLF(md5 `6b796b7a…`)다 — 설치본·패키지·시험은 `git show main:SKILL.md`(LF, `218e2e29…`)로 만든다. 작업 트리 파일을 그대로 복사하면 md5 가 어긋나고 시험 파서도 실패한다(2026-10-20 실측).
- 남은 것: claude.ai 재업로드(사용자 손) · 실사용 3회 효과 판정(완료 기준 9 — 아래 대조 줄).

## 리뷰 수집 개선 회차 (2026-12-11 — 안 1: 공통 C0~C3 + `CONC` 2 → 4)

작업 알고리즘의 ③ 구현이다(Opus 5.5 · ultracode, 부모 세션 `리뷰 수집 스킬 개선 회차`의 하위 세션). 기준은 `D:\review\리뷰수집_개선기록.md`의 "탐색 기준선" 절이다(완료 기준 표 1~15 · 막음 기준 · "② 고르기" — 사용자 "추천대로 ③ 시작"). 전문은 `D:\review\리뷰수집개선_탐색_20261211.md`, 지시문은 `D:\review\지시문_리뷰수집개선_③_20261211.md`. 브랜치 `impl-reviewupg-20261211`(main 03b6656 에서)에만 커밋했다. 병합 · 설치본 · push · claude.ai 재업로드는 ⑥ 부모 몫이다.

### 탐색 기준선 (요약)
- 원인 C0: 관찰 장치가 없다 · C1: 기존 행은 날짜만 덮는다(73쓰기 · 38키 중 본문 바뀐 키 1 = 1VM52L) · C2: 11/23 뒤 6/6회 `Unknown skill: anthropic-skills:coupang-review` · C3: warm 50001 21/26, 워밍업 효과 없음(10/22 판정 2:1).
- 속도 S1: API 가 별점 조건을 받지 않는다. 남는 길은 동시 수다. 12/11 실측: 동시 2 콜드 173.5초 ↔ 동시 4 따뜻 75.8초 · 집합 953/1,676/734 같음 · 저점수 6/8/6 같음 · 403 0 · 같은 조건 쌍(곱도리) 28.6 → 15.7초.
- 막음 기준: **리뷰 누락 · 중복, 점수 판정 오류, 기존 엑셀 덮어쓰기.**

### 무엇을 바꿨나 (SKILL.md 627 → 687행 · checklist v3.3 · README · tests/)
| 곳 | 바뀐 것 |
|---|---|
| 설계 근거 | `CONC` 4 bullet(12/11 실측 · 콜드 동시 4 미실측 · **되돌릴 문턱 굵게** · 4×2=8>6 이면 `ok:false` 가능(요란) · 5 이상 실측 없음) · 재시도 문단 `CONC = 2` → `CONC` · 워밍업 bullet → "Step 1 은 로그인 확인만(워밍업 걷어냄)" |
| Step 0 | 넷째 줄 `mkdir -p "$HOME/skillwork" && date +%s > "$HOME/skillwork/coupang.t0"` + 설명 bullet |
| Step 1 | 확인 요청을 `?storeId=780573&page=1&size=5`로, `st` 는 HTTP 상태만, 15초 `AbortController` 유지, 날짜 식 · `warm` 삭제. warm 문단 · 트러블슈팅 warm 행 · Step 2 머리 마지막 문장 삭제 |
| Step 2 | `const CONC = 4;` 한 줄만(주석 포함). 다른 줄은 그대로 — diff 1줄, K2 가 확인 |
| 폴링 소요 기준 | 동시 4 실측 75.8초 · 콜드 약 95초[추론] |
| 결과 읽기 | 배치 5번째 실행 = 재시도 줄 JS(`[storeId] p<n>` 만) · "도구 왕복 5회 → 1회" |
| Step 3-2 | C1 규칙 5줄 + 관찰 한 줄 문단 · 셋째 인자 extra(꼴 예시 — 이번 값으로 바꿀 것) · 저장 스크립트에 `norm_text` · `observe()`(출력 뒤 · 정상 매장 0 갈래 포함 · try/except · stderr WARN) · 기존 행 `r[2]` 별점 · `r[5]` 본문 갱신 · `updated_rows` · `deleted_rows` · 검증에 갱신 칸 대조 · 출력에 `star_updated` · `text_updated` · `updated_rows` · `deleted_rows` · `default=str` |
| 최종 보고 · 트러블슈팅 | `별점 갱신 N건 · 본문 갱신 N건` · `갱신 —` · `삭제 —` 줄 · 행 추가(동시 4 되돌리기 — K2 기대값도 같이 · `sec_total: null` · 관찰 실패 · `text_updated` 반복) |

### 임의 결정 (지시문 · 설계에 없던 것)
1. extra 는 저장 스크립트의 **셋째 인자**(짧은 JSON · 작은따옴표)로 받는다. 첫째 · 둘째 인자(DATA · XLSX)와 섞이지 않아 깨져도 저장에 영향이 없다.
2. 관찰 경로는 엑셀 인자의 폴더, `.t0` 는 DATA(JSON) 폴더에서 찾는다. 3시간 넘으면 `sec_total: null` 이고, 읽은 뒤 지운다.
3. 기존 행에 쓰는 본문도 `norm_text`(None→'' · `\r\n`/`\r`→`\n` · 32,767자)로 정규화한다. 비교만 정규화하면 openpyxl 왕복으로 다음 회차에 헛 갱신이 생긴다.
4. 결과 출력에 `default=str` 을 넣었다(셀 값 datetime 대비).
5. 재시도 줄 JS 는 `_log` 에서 `다시 부름` 줄의 `[storeId] p<n>` 만 뽑는다. 문구 · URL 을 싣지 않아 1,000자 · BLOCKED 위험이 없다.
6. 묶음 저장소 `test_chain.py` 가 새 설치 경로(`rpm/*/*/plugin_*/skills/<이름>/SKILL.md`)를 못 찾아 건너뛰고 있었다. 그래서 `SKILL_GLOBS`(새 경로 + 옛 경로)와 `skill_hits()` 를 넣었다.
7. `protected_md5.json` 의 q-coupang-takedown 핀은 이 회차 전부터 틀려 있었다(a5b1983d · 11/09 속도 회차 설치 값 917d9463 과 다름). 917d9463 으로 고쳤다.
8. 완료 기준 13 은 ⑥ 설치 뒤 상태를 흉내 낸 임시 USERPROFILE 에서 `chain_staged.py run` 으로 판정했다. 실제 홈에서는 ⑥ 설치 전까지 3건 실패가 정상이다.

### 시험 (저장소 `tests/` · 바뀐 줄에 닿는 것 → 문서 정정 뒤 전체 한 번 더)
- K1 저장(`python -X utf8 -m unittest tests.test_save_k1`) **19/19** — 옛 스크립트(`fixtures/save_main_03b6656.py`, main 의 ENDPY 칸과 글자 같음)와 칸 단위 대조 · 변이(검증 칸 검사) 포함.
- Q1 명령(`Q1_COMMANDS_DIR=<reports>\commands … tests.test_commands_q1`) **8/8**(옛 설치 명령에서는 4+4 실패 — 의도대로).
- K3 Step 1(`node tests/test_step1_k3.js`) **157/0**(옛 main 에서는 실패 — 의도대로) · 변이 M1~M3 잡음.
- K2 Step 2(`node tests/test_step2_k2.js`) **48/0** — 시나리오 ①~⑥ × `CONC` 2 · 4, Step 2 블록 diff = CONC 한 줄. 변이(`collected < apiTotal - 1` · `API_RETRY_BUDGET = 8`) 둘 다 잡음. ⑥(재시도 몰림)에서 ok 68~70 · ok:false 20~22 · 위반 0.
- 묶음 `chain_staged.py run` **20/20**(건너뜀 0).

### 실제 환경 리허설 R (14:39~14:46 KST · 따뜻 · 쓰기 0)
- 전문 `D:\review-verify\review-upgrade-impl-20261211-reports\rehearsal_R_20261211.md`.
- 쿠팡: 3/3 ok · 88초(김치찜 26 · 참 제육 40 · 곱도리 19) · 수집 == 전체(954 · 1,676 · 735) · 중복 0 · 403 0 · 재시도 줄 2(`[780573] p1` · `p3`, 50001 → 회복) → 되돌릴 문턱에 걸리지 않음, `CONC` 4 유지.
- 두 엑셀 md5 앞뒤 같음(e1987698… · 471faaee…) · backup 80 → 80 · 관찰 줄 `rehearsal:true` 2줄. 신규 대조: 쿠팡 신규 1(곱도리 1JBS9J ★3 12/09).
- **콜드 동시 4 첫 실측은 병합 뒤 첫 실사용이다.** 되돌릴 문턱: 50001 로 인한 `ok:false` 또는 403 한 번 → `CONC` 2(K2 기대값도 같이).

### 자체 검토 (워크플로 에이전트 3개 — 쿠팡 저장 · 배민 저장+명령 · 쿠팡 Step 1/2+묶음, 하위 토큰 약 47만)
- **막음 0.** 완료 기준 1~13 참(14 · 15 는 ⑥ · R 몫). 실데이터 사본으로 돌린 결과 text_updated 1(1VM52L) · 다시 돌리면 0(헛 갱신 없음).
- 문서 지적 8건은 모두 고쳤다: extra 꼴 예시 문구 · 왕복 5회 · 1VM52L "노출 중이면" · `sec_total: null` 의 '리허설' · K2 기대값 · README `tests/` 행 · 배민 사본 점검 `.t0` · 묶음 `skillwork *.json`.

### 이월 (막음 아님 — 언제 · 되돌릴 수 있나 · 조용/요란)
1. 저장 스크립트가 `observe()` 전에 죽으면(엑셀 읽기 예외 · 쓰기 예외) 관찰 줄이 없다 — 가끔 · 되돌릴 수 있음 · 요란(트레이스백). try/finally 는 다음 회차.
2. extra 꼴 예시를 모델이 그대로 옮기면 관찰 값만 틀린다 — 문구로 막음 · 조용. 관찰 파일을 처음 읽는 회차에 전사록과 한 번 대조.
3. K1 검증 변이 시험이 별점 칸만 바꾼다(본문 칸 변이 없음) — 시험 보강.
4. `updated_rows` 가 본문 전문을 출력해 cp949 출력 오류 노출이 조금 늘었다(같은 부류 · `PYTHONIOENCODING=utf-8` 가 막음 · 요란).
5. 재시도 줄 JS 를 실제 LOG 꼴로 확인하는 시험이 없다(손 확인 · 12/11 리허설 실물 2줄 맞음).
6. SKILL.md 가 ④ · 정정에서 한 글자라도 바뀌면 묶음 `protected_md5.json` 을 다시 핀(`chain_staged.py pin` → `run`)해야 한다.
7. 탐색 이월 1~18 은 그대로(`D:\review\리뷰수집_개선기록.md`).

### ④ 검증 (2026-12-11 · Sonnet 5.5 · 에이전트 5/5 · 하위 토큰 약 69만 / 150만)
- **판정: 다음 단계로 가면 안 된다 — 막음 1건.** 완료 기준 참 12 · 거짓 1(2번) · 병합 뒤 2(14 · 15 일부).
- 대상 HEAD: 쿠팡 `5268a8d` · 배민 `34aea07` · 묶음 `a06ba86`.
- 막음 1(기존 엑셀 덮어쓰기 · 두 저장 스크립트 같은 원인): 갱신 보호가 `nt != ''` 뿐인데 Step 2 는 본문이 없으면 `''` 가 아니라 `(텍스트 없음)`을 낸다(277-278행 ↔ 528행) → 손님이 글을 지우거나 본문 필드 이름이 바뀌면 기존 본문을 덮는다. main 은 유지. K1 은 `''` 만 시험. 가끔 · 되돌릴 수 있음(백업 · `updated_rows`) · 요란.
- 시험(사본): K1 19/19 · Q1 8/8 · K3 157/0 · K2 LF 48/0(CRLF 체크아웃 47/1) · 묶음 설치 흉내 홈 20/20.
- 이월(이 저장소 몫): ① K2 fixture 를 LF 로 안 바꿔 읽어 CRLF 에서 실패 ② 회복된 403 은 안 남아 되돌릴 문턱 '403 한 번'을 못 봄 ③ 갱신 본문의 금지 제어문자 → 저장 실패 · `=` 시작 → 수식 칸 ④ `\r\n` 신규 본문 → 다음 회차 헛 갱신 1번 ⑤ 같은 매장 주문번호 중복 시 다른 리뷰 값 ⑥ 아래 "다음 점검" 절의 `warm` 대조 줄이 남음 ⑦ ⑥ 설치 뒤 Q1 을 `~/.claude/commands` 로 한 번.
- 전문: `D:\review-verify\리뷰수집개선_검증_2026-12-11.md`

#### ⑤ 수정 1 (2026-12-11 · Opus 5.5 · 에이전트 0 — 막음 1만)
- **바꾼 줄**: Step 3-2 `t_chg` 한 줄(528행) — `nt != ''` → `nt.strip() not in ('', '(텍스트 없음)')`. Step 2 수집 JS(277-278행)가 빈 본문에 넣는 자리표시면 본문 칸 그대로, 별점 갱신은 그대로 한다. 그 밖 줄 변경 0(SKILL.md diff 1줄).
- **시험**: K1 22/22 — 새 `K1Placeholder` 3줄(test_20 수집 JS 의 자리표시 글자가 SKILL.md 에 있음 · test_21 자리표시 → 옛 본문 유지 · 별점만 갱신 · 옛 칸이 자리표시면 이번 글로 갱신 · `text_updated` 1(그 한 행) · verified · test_22 자리표시만 → `text_updated 0` · 본문 칸 = 옛 스크립트(main 03b6656) · 다른 칸은 별점 하나). 고치기 전 SKILL.md(HEAD e6b4e23) 사본에서는 test_21 · 22 실패 → 고친 뒤 통과. 완료 기준 4 나란히(test_12 · 13) 그대로 통과. 묶음 test_chain 20/20(⑥ 뒤 꼴 임시 홈 · `chain_staged.py run` · 건너뜀 0).
- **새 SKILL md5**(LF · `git show HEAD:SKILL.md`): `76f2e33ae1d4430e0da787904fa2adbe`(옛 5a8c5561) — 묶음 `protected_md5.json` 핀 같이 고침.
- **자체 검토**: (1) 막음이 닫혔나 — 예. 검증 재현 꼴 `(텍스트 없음)` 이 옛 본문을 안 덮는다(test_21 · 22). (2) 바꾼 줄이 퇴행을 만들었나 — 아니오. 새 조건은 옛 조건이 참인 경우의 부분집합이라 갱신이 줄기만 한다(덮어쓰기 쪽 퇴행 불가). 별점 · 신규 · 삭제 · verified 줄 그대로, 기존 19줄 통과. 남는 것: 손님 글이 정말 `(텍스트 없음)` 그 글자면 갱신 안 됨(덮어쓰기 아님 · 막음 기준 밖).

#### 재검증 (2026-12-11 · Sonnet 5.5 · 에이전트 0 — 바뀐 것만)
- **판정: 다음 단계로 가도 된다** · 대상 HEAD `cda373b`(`e6b4e23..cda373b`) · **막음 0**. ④ 의 막음 1 닫힘 — `(텍스트 없음)` 이 옛 본문을 안 덮고(수정 전 판은 덮음), 정상 글 갱신은 그대로. 완료 기준 1 · 2 · 3 · 4 · 5 · 13 참.
- **시험**(사본): K1 22/22(LF · CRLF) · 묶음 test_chain 20/20(설치 흉내 홈) · 수집 코드가 실제로 낸 글 → 저장 스크립트 · 조합 1,200행 기대값 어긋남 0.
- **이월**(이번에 새로): ① 옛 칸 `?점` 행이 이번에 별점은 읽히고 본문이 없으면 별점만 바뀌고 `[별점확인필요]` 머리가 남음 → 게시중단 후보에서 계속 빠짐 · 갱신 규칙 2(414행)와 어긋남(여러 우연 · 되돌림 가능 · 조용) ② 갱신 규칙 3(415행)에 자리표시 말이 없음(점검표에는 있음).
- 전문: `D:\review-verify\리뷰수집개선_재검증_2026-12-11.md`

## 다음 점검에서 대조할 것

- (리뷰 수집 개선 회차 추가 · 2026-12-11) 병합 뒤 첫 실사용: 콜드 동시 4 초(약 95초 추론 · 리허설 따뜻 88초) · `_log` 재시도 줄 · 50001 `ok:false` · 403 → 하나라도 나면 `CONC` 2(K2 기대값도). 저장 결과에 김치찜 1VM52L 본문 갱신 1건(그때도 노출 중이면) · 다음 회차엔 text_updated 0. 관찰 줄 `extra` 를 전사록과 한 번 대조.
- (50001 워밍업 회차 추가) 병합 뒤 실사용 3회: Step 1 `warm` 값과 `_log` 의 `다시 부름` 줄(김치찜은 매장 시작 0~4초 · p1~p7 것만 센다)로 완료 기준 9 판정 — 3회 중 2회 이상 김치찜 재시도면 효과 없음(먼저 본다) / `warm` 50001 인 날이 있고 그날 김치찜 재시도 0 이면 효과 있음 / 3회 모두 `warm` SUCCESS 면 보류. 효과 없음이어도 해가 없으면 다음 배포 회차에 걷어낸다.

- (재시도 회차 추가) 실제 실행에서 상태 열 `서버 일시 오류 재시도 N회` 가 얼마나 나오는지(날짜·매장·페이지). 매장당 6번을 다 쓰거나 재시도 뒤 `ok:false` 가 나오면 총량·대기 값을 다시 본다.

- (기간 변경 회차 2 추가) 6개월 첫 실제 실행: 신규 6건(위 목록)·삭제 2건(0DVRWY·29TDWG)·총 19행, 김치찜 매장 JSON 잘림 → 3건씩 배치 읽기 동작, 폴링 5회 안팎.
- (기간 변경 회차 2 추가) `API 오류 50001` 빈도 — 실제 실행에서 나오면 날짜·매장·페이지를 기록. 잦으면 50001 만 재시도 대상에 넣을지 정한다.
- (기간 변경 회차 추가) 3개월 첫 실제 실행: 저점수 신규 건수(오늘 A/B 기준 5·5·3 = 13건 중 기존 엑셀에 없는 것이 신규로 들어가야 함), 매장 JSON 잘림 시 3건씩 배치 읽기 동작, 폴링 횟수(오늘 동시 2 기준 80초 → 3회 안팎).
- (기간 변경 회차 추가) S4 "다른 날 1회": 다음 실제 실행에서 `collected === apiTotal`·중복 0·403 0 이면 통과로 기록.

- 사용자가 고른 결함·개선안·속도 항목의 수정 반영 여부. 특히 결함 1 세 줄 분리 후 없는 경로에서 `NO_FOLDER`, 개선안 ① 채택 시 3매장 정상 경로가 `ok:true` 를 유지하는지(정확 일치 조건이 오늘 3/3 성립하는지 재확인).
  → (수정 회차) 전부 반영·실측함 — 위 "수정 기록". 검증 회차가 다시 볼 것: 없는 경로 `NO_FOLDER` + 백업 블록 건너뜀, 3매장 `ok:true`·`warn` 빈 문자열, 판정 재현 10케이스, dry-run T2~TD 의 `verified: true`·`date_updated`·`date_unparsed`.
- S4 채택 시 3매장 A/B + 다른 날 1회, 모든 페이지 `total` 일치 여부. S2 채택 시 실제 수집과 함께 폴링 2회로 끝나는지, 감지 지연.
  → (수정 회차) S4 미채택(순차 유지). S2 채택 — 실측: 폴링 2회(30.3초 `LOG` → 즉시 `DONE`), 감지 지연 ≤1.4초, 탭 숨김 상태에서도 정상. 검증 회차는 가시 상태에서 1회 더.
- (수정 회차 추가) `verified: false` 경로는 조건을 만들지 못해 미실측. `date_unparsed` 는 사본에서 재현(1건).
- (수정 회차 추가) 첫 실제 실행에서 `date_updated` 가 몇 건 나오는지 — 오늘 저점수 4건은 리뷰 작성일 = 주문일이라 사본 dry-run 에서 0건이었다(다른 날짜의 행이 생기면 그때 갱신됨).
- (수정 회차 추가) 설치본 md5 가 저장소 `SKILL.md`(수정 회차 커밋, 563행 `71068968…`)와 같은지 — 다르면 먼저 frontmatter `name` 따옴표부터. 저장소는 이제 `name: "coupang-review"` 라 재업로드 뒤 설치본과 같아야 한다(배민 사례). 본문 md5(`tail -n +3 SKILL.md | md5sum` = `1629ef1b…`)도 병기.
- (수정 회차 추가) Step 2 코드 블록 생성 시간이 42초(진단) → 47.8초(A, 9.2KB) → 101.8초(B, 10.7KB)로 흔들린다 — S5(ii) 판단 근거로 다음 회차도 기록.
- 0E0R5H(게시중단) 가 실제 실행에서 엑셀에서 삭제되는지, 1VNPTE 가 신규로 들어가는지.
- 김치찜 `orderType PICKUP` 등 신규 값이 늘어나는지(현재 스킬 동작 무관).
- 설치본 md5 가 저장소 `SKILL.md`(수정 회차 버전)와 같은지 — 다르면 frontmatter `name` 따옴표부터(개정안 8).
- 쿠팡 로그인 리다이렉트 URL 의 쿼리 파라미터 수(오늘 1개 `redirectUrl`).
- Resource Timing 기준 페이지당 ms(오늘 396~411, TTFB 394~409)와 총 페이지 수(96).
- (기록 정정 회차 추가) **다음 수정 회차에 SKILL.md 300행 수치(`102·585·409·218자`, 진단 회차·수정 전 코드 값)를 수정 후 값(`111·597·421·228자`)으로 갱신하고 어느 회차 값인지 병기할 것.** 저점수 1건 최대 길이(문서 239자 vs 검증 240자)는 측정 단위를 정해 같이 맞출 것.
- (기록 정정 회차 추가) `verified: false` 경로 — 수정 회차·검증 회차 **두 회차 연속 미실측**. 조건(저장 후 재열기 불일치)을 만들 방법부터 정할 것.
- (기록 정정 회차 추가) 첫 실제 실행의 `date_updated` 건수(사본 dry-run 에서는 0건).
- (기록 정정 회차 추가) 첫 실제 실행에서 0E0R5H(게시중단) 삭제·1VNPTE 신규 반영 여부(사본 dry-run T2 에서는 둘 다 반영).
- (기록 정정 회차 추가) Step 2 코드 블록 발행→페이지 실행 시간 — 진단 42.0초, 수정 회차 47.8·101.8초, 검증 회차 27.1·33.6·35.7초. S5(ii) 판단 근거로 계속 기록.
- (기록 정정 회차 추가) 설치본 md5 = 저장소 md5(따옴표 형태 `name: "coupang-review"`, 현재 `71068968f4b3b99a792cb625a99a658c`) — 2026-09-23 재업로드 후 실측으로 같았다. 다르면 먼저 따옴표부터(개정안 8).

# 수정 회차에 적용할 것 (점검표에서 옮김 — 다음 단계용)

- **수정은 저장소 `SKILL.md` 에서 한다.** 설치본을 직접 고치면 세션이 끝나며 사라진다. 저장소에 push 한 뒤 그것으로 패키징해라.
- **한 번의 수정 → 한 번의 패키징 → 한 번의 재설치.** 중간에 다른 세션을 열면 그 세션은 옛 캐시를 읽고 그 위에 수정한다. 먼저 한 수정이 조용히 사라진다.
- **수정 후 반드시 파일을 다시 열어 눈으로 확인하고 나서 "완료"라고 말해라.** 사용자가 정한 상시 방침이다.
- **고친 뒤 실제 사이트에서 1회 실행해라.** 사용자가 정한 방침이다. 속도 항목은 이번 기준선의 합격 기준(orderReviewId 집합 동일 + apiTotal 동일 + 403·오류 0)으로 3매장 재확인.
- **같은 개념을 두 곳에서 고칠 때는 기준을 대조해라.** 순차 호출(21·88행), 잘림·차단(23·68~69·82·274·481행), `ok` 판정(32·222~228행·트러블슈팅)은 같은 규칙이 여러 곳에 있다.
- **문구 교체는 지목된 곳이 아니라 파일 전체 검색으로 처리해라.** 고치기 전에 옛 문구의 핵심 어절로 `grep` 해 `SKILL.md` · `checklist.md` · `README.md` 에서 동일 취지 문장을 전부 찾아 함께 고치고, 고친 뒤 같은 검색을 다시 돌려라.
- **판정 조건을 완화하는 수정을 했으면 원래 잡히던 실패가 여전히 잡히는지 다시 확인해라.** 개선안 ① 은 강화지만 정상 경로 3매장이 통과하는지 반드시 확인.
- **"되돌리면 안 되는 것" 표에 있는 것을 건드렸으면 그 표도 같이 갱신해라.** S4 는 "순차 호출" 항목, 결함 2 는 "결과에 URL 을 담지 않음" 항목과 접한다.
- **수정 기록은 행 번호 대신 절 이름·함수명으로 적어라.**
- **수정과 검증은 다른 세션에서 한다.**
- 작업 경로 세 단계: 저장소 `SKILL.md` 수정 → push / `.skill` 재패키징 / **사용자가 Claude 설정에서 재업로드**. 재업로드 전에는 실행에 반영되지 않는다.

---

# 이전 기록 (2026-09-09 회차 + 수정·기록정정·정정 회차 — 원문 보존)

# 정정 회차 (2026-09-09 — 검증 회차가 올린 3건 처리: 2건 수정 · 1건 기록만)

1차 정기점검의 **검증 회차**(다른 세션)가 새로 발견한 3건을 사용자가 판정해,
문서 불일치 2건은 `SKILL.md` 에서 고치고 동작 부수효과 1건은 **고치지 않고 기록만** 남겼다.
검증 회차에서 재현 실패는 0건이었으므로 그 외에는 아무것도 손대지 않았다.

- 수정 대상: 저장소 `SKILL.md` (495행, `wc -l` 기준 — 수정 전후 행수 동일. 두 건 다 줄 안 치환)
- 손대지 않은 것: `audit/checklist.md`(이번 회차 개정안 없음) · `README.md` · 코드 블록 전부
- 근거 문서: `coupang-review_1차점검_검증보고.md` (검증 회차 전문, 사용자 폴더)

## 정정 1 — Step 3-2 말미의 수동 백업 안내 제거 (검증 회차 N-1)

- 위치: **Step 3-2 "동기화 정책" 절 말미** (저장 스크립트 코드펜스 바로 앞 문단)
- 전: `엑셀은 "최근 1개월 현황"이며, 과거 리뷰가 지워지는 것은 의도된 동작이다. 보존이 필요하면 실행 전에 백업해 둘 것.`
- 후: `엑셀은 "최근 1개월 현황"이며, 과거 리뷰가 지워지는 것은 의도된 동작이다.`
- 사유: 개선안 2가 **Step 0 에 자동 백업 블록**을 넣은 뒤로 이 문장은 낡았다.
  한 파일이 백업에 대해 "자동으로 뜬다"와 "네가 직접 해 둬라" 두 말을 하고 있었다.
  뒷문장만 지우고 앞의 "의도된 동작" 서술은 그대로 뒀다 — 그건 [의도된 동작] 목록과 같은 말이다.
- **파일 전체 검색으로 처리했다**(점검표 v2.1 규칙). 수정 전
  `grep -rn "보존이 필요\|백업해 둘\|백업해 두\|미리 백업" --include=*.md` → 저장소 전체에서
  **1건**, 즉 이 문장뿐이었다. 수정 후 같은 검색 **0건**.
- 정정 후 `grep "백업" SKILL.md` → 4건, 전부 자동 백업 체계와 일관:
  Step 0 안내 문단 · Step 0 백업 셸 블록 · `backup/` 누적 안내 · 3-1 의
  "`$HOME/skillwork` 에는 백업을 두지 않는다".
- `audit/checklist.md` 의 백업 언급 4곳은 **점검하는 쪽(점검 세션)이 실행 전에 직접
  백업하라는 절차**라 주제가 다르다. 스킬 본문의 자동 백업과 충돌하지 않으므로 두었다.

## 정정 2 — 결과 읽기 절의 잘림 표기를 `[TRUNCATED]` 로 통일 (검증 회차 N-2)

- 위치: **결과 읽기** 절, "왜 나눠 읽는가" 인용 블록 바로 다음 문장
- 전: `매장 하나의 저점수가 유난히 많아 그 매장마저 잘리면(끝이 끊긴 JSON), 그때만 배열을 더 쪼개 읽는다:`
- 후: `매장 하나의 저점수가 유난히 많아 그 매장마저 잘리면(끝에 [TRUNCATED] 표식), 그때만 배열을 더 쪼개 읽는다:`
- 사유: 결함 2가 잘림 서술을 `[TRUNCATED]` 표식 기준으로 통일했는데 이 괄호 하나가 빠졌다.
  바로 위 문장이 "표식이 보이면 그 결과는 버리고 더 잘게 읽는다"로 표식을 판정 기준으로
  삼는데, 다음 줄이 다른 기준(끝이 끊겼는지 눈으로 보기)을 말하고 있었다.
- 수정 후 `grep -rn "끝이 끊긴\|끊긴 JSON" --include=*.md` → `SKILL.md`·`checklist.md`·`README.md` **0건**.
  잔존은 이 정정 기록 안에서 옛 문구를 인용한 서술 3곳뿐이다.
- 정정 후 `grep "잘리면\|잘린\|TRUNCATED" SKILL.md` → **5건**. 표식을 판정 기준으로 쓰는
  문장은 그중 **4곳**(설계 근거 · 결과 읽기 인용 블록 · 이번에 고친 문장 · 트러블슈팅 표)이고,
  나머지 1곳은 3-1 의 JSON 파싱 검증 문장이라 표식과 무관하다(잘린 조각을 붙였는지 파싱으로 잡는 얘기).

## 고치지 않은 것 — `too_old` 제거의 부수효과 (검증 회차 N-3, 기록만)

사용자 판정: **개악이 아니므로 그대로 둔다.** 이번 수집이 전혀 모르는 매장의 행을
날짜만 보고 지우는 것은 `ok_stores` 필터의 원칙("모르는 매장 행은 건드리지 않는다")과
오히려 상충한다. 현재 실제 영향도 0건이다. **의도된 동작으로 유지한다.**

다만 수정 회차 기록에 빠져 있던 단서를 여기 남긴다.

- 수정 회차 기록은 `if (too_old and missing) or missing` 이 `if missing` 과 논리적으로
  같다고 적었다. 이것은 **`name in current` 인 매장(= 이번 회차에 `ok` 로 수집된 매장)의
  행에 한해서만 참이다.**
- 매장 목록에서 빠졌거나 매장명이 바뀌어 `current` 에도 `skip_names` 에도 없는 과거 행은,
  `missing = name in current and no not in current[name]` 에서 `name in current` 가
  `False` 라 `missing` 이 항상 `False` 가 된다. 즉 **이제 어떤 조건으로도 삭제되지 않는다.**
  수정 전에는 날짜 규칙(`too_old`)이 결국 그 행을 지웠다.
- 현재 엑셀 5행의 매장명 분포는 `김치찜의 정석 1 / 참 제육 1 / 퍽퍽살이… 3` 으로 수집 3매장과
  정확히 일치해 **해당 조건에 걸리는 행 0건**, 실제 영향 없음(검증 회차 실측).
- 다음 회차가 볼 것: 매장을 폐업·추가하거나 매장명을 바꾸면 옛 이름의 행이 엑셀에 영구히
  남는다. 그때는 결함이 아니라 **사용자가 손으로 지우는 것이 정상 절차**다.

## 이번 회차에 하지 않은 것

- `.skill` 재패키징 · Claude 설정 재업로드 — **사용자가 직접 한다.**
  저장소는 기록 보관소라 push 만으로는 실행에 반영되지 않는다.
- 실행 테스트 — 이번 수정은 문서 문구 2곳뿐이고 코드 블록은 한 글자도 바뀌지 않았다
  (`git diff` 2 hunk, 둘 다 산문 줄). 검증 회차가 같은 날 3매장 실행을 마쳤다.
- `audit/checklist.md` 수정 — 이번 회차에서 나온 점검표 개정안이 없다.

## 다음 회차에서 대조할 것

- `SKILL.md` 495행 유지. 백업 관련 문장 4곳이 전부 자동 백업(Step 0) 체계와 일관한지.
- 잘림 서술 5곳 중 표식을 판정 기준으로 쓰는 4곳이 그대로인지. `끝이 끊긴` 류 표현이 되살아났는지.
- 매장 구성이 바뀌었으면 엑셀에 옛 매장명 행이 남아 있는지(위 N-3 기록 참조).

---

# 기록 정정 회차 (2026-09-09 — 검증 회차가 올린 기록 문구 2건)

검증 회차(다른 세션, Claude Opus 5)가 수정 회차 항목을 전부 재현 확인한 뒤
**기록 쪽 불일치 2건**만 올렸고, 사용자가 둘 다 고치기로 정해 이 회차에서 처리했다.
**`SKILL.md` 는 손대지 않았다**(검증에서 재현 실패 0건). `audit/` 두 파일만 고쳤다.
패키징·재업로드도 하지 않았다.

## 검증 회차 결과 (요약 — 근거는 검증 회차 전문에)

- 결함 1·2·3 + 개선안 1·2 전부 실물 반영 확인. `too_old`·`cutoff`·`months_back`·
  `calendar` 잔존 0건. 설치본↔저장소 `diff -u` 14 hunk가 전부 이 항목들에 대응,
  예상 밖 변경 0건.
- 실측 재현 6/6: T1 `new:1 deleted:1`(오보고 행이 `김치찜의 정석/114SR5` 인 것까지 일치) ·
  T2 `0/0` · T3 `deleted:2`(범위 안 FAKE01·범위 **밖** FAKE02 둘 다 삭제 — 삭제 기능 생존) ·
  T4 `deleted:0 untouched:3` · 없는 storeId → `API 오류 10001: 상점 정보를 찾을 수 없습니다.` ·
  Step 0 백업 블록 실동작. 전체 `_res` 1,243자 / 매장별 325·305·609자 / 요약 104자 그대로,
  `[TRUNCATED]` 표식 재현. 응답 최상위 3키·`data` 4키·리뷰 18키 순서까지 기준선과 동일.
- 실제 3매장 실행 172 / 274 / **135**. 곱도리만 134→135인데 5점이 1건 늘어난 자연 증분이고
  저점수는 3건 그대로다 — 기록 오류가 아니다.
- 원본 엑셀 md5 `a1b9827c…` mtime 03:15:44 검증 전후 불변.

## 정정 1 — `SKILL.md` 바이트 수 표기를 **제거**했다 (고치지 않고 뺐다)

- 위치: 이 파일 머리 "수정 대상" 문단
- 전: `저장소 SKILL.md (485행 → 495행, 31,812바이트)` — 실제는 31,987바이트(175 차이)
- 후: `저장소 SKILL.md (485행 → 495행)` + 바로 아래 인용 블록으로 뺀 이유 한 줄
- 숫자를 31,987로 **고치지 않은** 이유(사용자 판단): 파일이 조금만 바뀌어도 어긋나는데
  틀려도 조용해서 아무도 잡지 못하고, 다음 회차가 이 숫자로 대조하면 근거 없이
  "달라졌다"가 나온다. 행수로 충분하다.
- 같은 절·같은 파일에 다른 바이트 수 표기가 더 있는지 저장소 전체(`SKILL.md` ·
  `README.md` · `audit/`)를 `grep "바이트"` 로 검색했다 — **이 1건이 전부였다.**
  정정 후 잔존은 이 정정 기록 안의 서술뿐이다.
- **앞으로 회차 기록에 바이트 수를 적지 않는다.** 무결성은 행수와 md5 로 본다.
  행수는 **`wc -l` 기준**으로 적는다 — `SKILL.md` 는 마지막 줄에 개행이 없어
  `wc -l` 은 495, 파이썬 `splitlines()` 는 496 을 준다. 세는 법을 안 적으면
  바이트 수와 똑같은 함정이 된다.

## 정정 2 — `checklist.md` [의도된 동작] 목록의 잘림 서술 (개정안 4 누락분)

- 위치: `audit/checklist.md` [의도된 동작 — 결함으로 올리지 마라] 목록,
  "결과를 매장 단위로 나눠 읽는다" 항목
- 전: `반환값이 약 1,000자에서 조용히 잘린다.`
- 후: `반환값이 약 1,000자에서 끝에 [TRUNCATED] 표식과 함께 잘린다.`
- **누락으로 판정.** 1회차 개정안 4의 취지는 "잘림은 조용하지 않다"를 바로잡는 것이었고
  이 문장이 정확히 그 문장인데, 개정안 문언이 [되돌리면 안 되는 것] **표의 잘림 행만**
  지목한 탓에 같은 파일의 이 줄이 남아 한 파일이 두 말을 하고 있었다.
- 정정 후 `grep "조용히\|오류 없이" audit/checklist.md` → 3건, 전부 잘림과 무관:
  181행 `"조용히 0건"` 원칙 · 220행 밀린 행 번호 · 271행 다른 세션 캐시.
  `grep "잘린\|잘려\|잘림\|TRUNCATED"` → 3건, 123·139행은 정정된 문구, 188행은
  "잘림을 눈치채지 못하는 경로" 점검 항목이라 무관.
- `SKILL.md` 쪽 재확인: `grep "조용히\|오류 없이" SKILL.md` → 28·31행 2건뿐이고
  둘 다 `"조용히 0건"` 원칙 문장이다. 검증 회차 판정이 맞으므로 **손대지 않았다.**
  잘림 서술 3곳(설계 근거 23행 · 결과 읽기 274행 · 트러블슈팅 481행)은 수정 회차에서
  이미 `[TRUNCATED]` 로 갱신돼 있다.

## 이 유형에 대한 규칙 — 점검표에 넣었다

정정 2는 "**개정안이 같은 문구의 한 곳만 지목해 나머지가 남은**" 유형이다. 결함 자체가
틀린 게 아니라 **개정안의 사정거리가 짧았던** 경우라, 개정안을 그대로 이행해도 재발한다.

그래서 `checklist.md` [수정 회차에 적용할 것] 에 다음 1건을 추가했다(v2 → **v2.1**):

> **문구 교체는 지목된 곳이 아니라 파일 전체 검색으로 처리해라.** 개정안·결함이
> "A 절의 이 문장을 고쳐라" 라고 짚어도, 그건 **발견된 곳**이지 **전부**가 아니다.
> 고치기 전에 옛 문구의 핵심 어절로 `grep` 해 같은 파일·자매 파일(SKILL.md ·
> checklist.md · README.md)에서 동일 취지의 문장을 **전부** 찾아 함께 고치고,
> 고친 뒤 같은 검색을 다시 돌려 남은 것이 무관한 문장인지 확인해라. (…)

**넣기로 판단한 이유:** 그 절에는 이미 "같은 개념을 두 곳에서 고칠 때는 기준을 대조해라"가
있는데, 이번 사고가 바로 그 규칙이 있는데도 났다 — "대조해라"는 **고칠 곳을 이미 알고 있다**고
전제하지만, 이번엔 고칠 곳 자체를 못 찾은 것이다. 검색으로 **전부 찾아라**까지 못을 박아야
같은 실패가 막힌다. 위치는 그 규칙 바로 뒤로 두어 둘이 이어 읽히게 했다. 새 판단 항목이
아니라 기존 규칙의 사정거리를 넓힌 것이라 개정안 신설 없이 여기서 처리했다
(점검표 머리말의 "채택 여부를 묻기 전에 고치지 마라" 는 사용자가 이번 지시에서
"넣을지는 네가 판단하고 이유를 남겨라"로 명시 위임했으므로 충족).

## 커밋

`checklist.md` + `last-audit.md` 정정분을 **한 커밋**으로 올린다. 점검표 [마무리] 의
"커밋은 두 번이다 — 진단 회차에 `last-audit.md` 를 먼저 올리고, 사용자가 개정안을
채택한 뒤 `checklist.md` + `last-audit.md` 정정분을 2차로 올린다" 중 **2차에 해당**한다
(1차는 수정 회차 커밋 `5012c0c`, 채택은 사용자가 이번 지시로 이미 마쳤다).

---

# 수정 회차 (2026-09-09, 진단 회차와 같은 날 — 사용자가 고른 항목만)

수정 대상: 저장소 `SKILL.md` (485행 → 495행) · `audit/checklist.md` v1→v2 ·
`README.md` 경로 1곳. 설치본은 손대지 않았다. **패키징·재업로드는 하지 않았다** —
검증 회차가 끝난 뒤 사용자가 재업로드한다. 재업로드 전에는 실행에 반영되지 않는다.
수정 세션: Claude Fable 5.1, Cowork 클라우드(진단과 같은 세션 — 사용자 지시).
검증은 다른 세션에서 받는다.

> 원래 여기 적혀 있던 바이트 수(`31,812바이트`)는 **2026-09-09 검증 회차에서 제거했다** —
> 실제 값은 31,987바이트로 틀렸는데, 파일이 조금만 바뀌어도 어긋나면서 틀려도 조용해
> 아무도 잡지 못하고, 다음 회차가 이 숫자로 대조하면 근거 없이 "달라졌다"가 나온다.
> 행수로 충분하므로 고치지 않고 뺐다. **앞으로도 바이트 수는 적지 않는다.**

## 결함 1 — 수정함 (동기화 규칙 1 `too_old` 제거)

**경위(다음 회차가 다시 판정하지 않도록 남김):** API `startDateTime` 은 **리뷰 작성일
(`createdAt`)** 로 거르고, 엑셀 `날짜` 열은 **주문일(`orderedAt`)** 이다. 두 필드가 서로
다르다는 것을 1회차 실측으로 확인했다(`createdAt` 최소값 = startDate, `orderedAt` 최소값은
07-15~07-21, 580건 중 58건이 주문일만 범위 밖). 저장 스크립트의 규칙 1 은 `날짜` 열로
"범위 밖"을 판정했기 때문에 그런 리뷰가 매 회차 삭제→재추가됐다.

**선택:** `too_old` 를 **제거**했다(`too_old and missing` 으로 좁히는 안 대신). 이유:
`if (too_old and missing) or missing` 은 `if missing` 과 논리적으로 같다 — `missing` 이
범위 밖·삭제·4~5점 수정을 전부 잡으므로 날짜 규칙은 어느 형태로든 아무 행도 추가로
지우지 못하고 오보고만 만든다. 남겨 두면 다음 사람이 "무슨 역할이지" 하고 또 읽는다.
`cutoff`·`months_back()`·`calendar` import 도 쓸 곳이 없어져 같이 뺐다. `parse()` 는
정렬에 계속 쓴다.

- 위치: Step 3 "동기화 정책" 문단 / 3-2 저장 스크립트 행 분류 루프 (`missing` 만 남음)
- 문서: "1. 날짜가 오늘 기준 1개월보다 이전 (수집 범위 밖) / 2. …" 두 항목을 "이번 수집
  결과에 주문번호가 없는 행을 삭제" 한 항목으로 바꾸고, 날짜 열로 판정하지 않는 이유
  (필터 기준 ≠ 날짜 열)를 문단으로 적었다.
- **하지 않은 것:** `날짜` 열을 `orderedAt` → `createdAt` 으로 바꾸는 것. 사용자 결정
  사항이고 기존 엑셀 전체에 영향이 간다. **선택지로 남긴다** — 바꾸면 열 이름이 "리뷰
  작성일"이 되고 엑셀의 날짜와 API 범위가 일치하게 된다. 바꾸지 않으면 주문일이 범위
  밖인 행이 엑셀에 계속 보이는데, 그건 리뷰가 범위 안이므로 정상이다.
- 실측(엑셀 **사본**, 실제 파일 md5 `a1b9827c…` mtime 03:15 그대로):
  - T1 수정 전 스크립트 / 원본 사본 → `{"new":1,"deleted":1,"rows":5}` (결함 재현)
  - T2 수정 후 스크립트 / 원본 사본 → `{"new":0,"deleted":0,"rows":5}`
  - T3 수정 후 / 가짜 행 2개(참 제육 `FAKE01` 2026-08-20 범위 안, `FAKE02` 2026-07-01
    범위 밖 — 둘 다 이번 수집에 없음) → `{"new":0,"deleted":2,"rows":5}`, 남은
    주문번호 5개는 실제 저점수와 일치. **삭제 기능은 살아 있다.**
  - T4 수정 후 / 가짜 행 2개 + 참 제육 `ok:false` → `{"deleted":0,"untouched_rows":3}`,
    가짜 행 2개 보존. **`ok_stores` 필터도 그대로 동작한다.**

## 결함 2 — 수정함 (잘림 서술 3곳 + 실측 수치)

- 설계 근거: "오류 없이 조용히 끊기므로" → "예외는 없고 끝에 `[TRUNCATED]` 표식과 함께
  끊기므로", 실측 일자 "2026-09-05 실측, 2026-09-09 재확인"
- 결과 읽기 인용 블록: "1,214자 / 7건" → "1,243자 / 5건 (2026-09-09; 2026-09-05 에는
  7건에 1,214자)". "잘림은 오류 없이 조용히" → "예외 없이 끝에 `[TRUNCATED]` 표식과
  함께". "매장 하나씩은 저점수가 몇 건이든 1,000자 안에 들어온다" → "메타데이터 약
  200자 + 저점수 1건당 약 100~160자라, 저점수 5건 안팎이면 1,000자 근처이고 그
  이상이면 3건씩". 다음 문단("그 매장마저 잘리면 3건씩")과 이제 맞는다.
- 트러블슈팅 표 잘림 행: 증상 "결과 JSON이 끝에서 끊김 (오류 없이)" → "끝에서
  `[TRUNCATED]` 표식과 함께 끊김"
- 확인: `grep -n "조용히\|오류 없이" SKILL.md` → 남은 2건은 "조용히 0건" 원칙 문장
  (설계 근거 28·31행 상당)으로 잘림과 무관. 잘림 관련 잔존 0건.

## 결함 3 + 개선안 1 — 수정함 (API 오류 봉투 처리)

- Step 2 `page()`: `r.json()` 직후 `'code' in j && j.code !== 'SUCCESS'` 면
  `{ ok:false, apiError:true, error:'API 오류 <code>: <error.message>' }` 를 즉시 반환
  (재시도 없음). `code` 필드가 없는 응답은 종전대로 `data ?? result ?? j` 로 다룬다.
- Step 2 `one()`: p1 실패 사유에 `first.apiError ? first.error : 'p1 실패 ' + first.error`
  — API 오류는 서버 메시지를 그대로 `reason` 으로 쓴다. 2페이지 이후의 API 오류는
  종전대로 `failedPages` 에 들어가 `페이지 실패 pN` 으로 `ok=false` 가 된다(변경 없음).
- 트러블슈팅 표: `API 오류 <code>: <message>` 행 신설(10001·10007 실측 메시지 포함),
  `응답 구조 불명` 행의 원인·대응을 "code 없는 스키마 변경 / 봉투 키가 보이면 위 행"
  으로, `apiTotal=0인데 화면엔 리뷰가 보임` 행을 "statusType 오류는 0 이 아니라
  `API 오류 10007` 로 나타난다" 로 고쳤다.
- 실측: 존재하지 않는 storeId(1)로 수정된 `page()`/`one()` 을 돌려
  `reason = "API 오류 10001: 상점 정보를 찾을 수 없습니다."` 확인(로그에도 같은 문장).
  WAF(size 변경) 실험은 하지 않았다.
- `ok` 판정 조건은 완화하지 않았다 — 실패 경로가 하나 더 생겼을 뿐이다.

## 개선안 2 — 수정함 (백업 위치)

- Step 0: `UNLOCKED` 뒤에 실행 전 백업 블록 추가 —
  `mkdir -p $HOME/mnt/claude/backup && cp … backup/쿠팡_저점수리뷰_<YYYYMMDD_HHMMSS>.xlsx`.
  파일이 없으면(첫 실행) "백업 대상 없음" 출력. 세션별 홈에 두지 말라는 이유를 적었다.
- 3-2 저장 실패 대체 경로: `~/skillwork/…backup.xlsx` → `<엑셀 폴더>/backup/
  쿠팡_저점수리뷰_저장실패_<YYYYMMDD>.xlsx` (`os.makedirs`). 후속 안내 문구도 갱신.
- 3-1 의 `$HOME/skillwork` 설명에 "세션이 끝나면 사라진다" 를 덧붙였다(용도는 그대로).

## 개선안 3·4·5 — 이월 (순위 갱신)

| # | 내용 | 우선순위 |
|---|---|---|
| 1 | `apiTotal === null` 경로에서 `MAX_PAGES` 도달·페이지 실패를 `reason` 에 구분 표기 | 1 (구 3) |
| 2 | 저장 후 엑셀을 다시 열어 행수·주문번호 집합이 `kept+new` 와 같은지 확인 | 2 (구 4) |
| 3 | `ratingFail` 비율 임계(예: 10%↑) → `ok=false`, `collected !== apiTotal` 이면 보고에 경고 | 3 (구 5) |

## 수정 후 실제 실행 (사용자 방침)

수정된 Step 2 스크립트(저장소 SKILL.md 에서 그대로 추출, 계측 없음)를 실제 사이트에서
1회 실행: 06:39:46 ~ 06:40:34 UTC(48초), 3매장 `ok:true`, apiTotal/collected
172/172 · 274/274 · 134/134, ratingFail 0, 저점수 1·1·3건 — 주문번호가 진단 회차와
완전히 같다(114SR5 / 2VXGS1 / 1FL4MU·14D7ZC·1R7HFZ). Step 3 는 실제 파일에 돌리지 않았다.

## 점검표 v2 반영 (개정안 10건 전부 채택)

1 설치본 경로 → "Base directory 아래 SKILL.md" (README 도) · 2 백업 위치 → 사용자 폴더
`backup/` · 3 size≠5 실측 → "변경 의심 시에만" · 4 "되돌리면 안 되는 것" 잘림 행 +
A 항목 실측 수치(1,243자/5건) · 5 A 항목 `window.__API__` 인계 제거 · 6 E 항목 `blocked`
집계 → `collected === apiTotal` 정확 일치 + A 항목에 "API 필터 기준 vs 날짜 열" 대조
추가 · 7 B 항목에 응답 키 기준선 대조 + API 오류 봉투 확인 추가 · 8 audit-only 계측
1줄 허용(판정 로직 불가침) · 9 "Step 3 은 실제 파일 대상으로는 실행하지 마라, 사본
dry-run 은 한다" · 10 채팅 보고 끝에 토큰 폐기 안내.

## 검증 회차에서 볼 것

- 위 "실측" 항목이 재현되는지: T1~T4 dry-run(사본), 없는 storeId → `API 오류 10001`,
  실제 3매장 실행 결과.
- `grep` 잔존 확인: `too_old`·`cutoff`·`months_back`·`calendar` 0건, "조용히/오류 없이"
  는 "조용히 0건" 문장 2건만.
- 설치본과 저장소 md5 가 다르면 재업로드 전이라 정상이다(결함 아님).
- 코드펜스 26개(짝수), javascript 6블록 `node --check`, python 1블록 `ast.parse` 통과.

---

# 점검 기준선

점검일: 2026-09-09 (1회차 — 첫 기준선 개설, 진단만)
결함 3건 / 개선안 5건 / 인용불가로 제외 2건
직전 기준선 대비: 기준선 파일 없음 (해결 0 / 미해결 0 / 근거없음 0 / 신규 3)
점검 대상: SKILL.md 485행 (저장소 커밋 2437bbf) / 설치본·저장소 md5 동일
          (c2de499b2d2d0db647f552690b56ba79) / 실제 실행: 3매장 전부, Step 0~2 +
          결과 읽기까지 (Step 3 저장 미실행. 단 저장 스크립트는 엑셀 **사본**에
          dry-run) / 엑셀 백업: `$HOME/skillwork/쿠팡_저점수리뷰_backup_20260909_060811.xlsx`
          (세션 종료 시 소멸 — 개정안 참조) / 브라우저: Claude in Chrome, 시작 시
          로그인 상태(STATUS:200), 수집 중 401 없음
점검 모델·환경: Claude Fable 5.1, Cowork 클라우드 세션. 설치본 경로는
          `/root/.claude/skills/synced/<id>/coupang-review/SKILL.md`
          (점검표가 적은 `/mnt/skills/plugins/...` 는 이 환경에 없음)

행 번호는 모두 **485행짜리 저장소 SKILL.md(커밋 2437bbf) 기준**.

## 직전 기준선 판정

기준선 파일 없음. 이번 회차가 첫 기준선이다.

설치본·저장소 대조: md5 동일 → 재업로드 누락도 push 누락도 없음.

## 결함

| # | 심각도 | 위치(절·함수) | 행 | 문제 원문(그대로) | 실측/추론 | 왜 틀렸는지 | 수정 방향 |
|---|---|---|---|---|---|---|---|
| 1 | 중 | Step 3 동기화 정책 · 3-2 `too_old` | 303, 374 | `1. 날짜가 오늘 기준 1개월보다 이전 (수집 범위 밖)` / `too_old = d is not None and d < cutoff` | [실측] | API 의 `startDateTime` 은 **리뷰 작성일(`createdAt`)** 기준으로 거르는데, 엑셀 `날짜` 열은 **주문일(`orderedAt`)** 이다(Step 2 200행 `pick(r, 'orderedAt', ...)`). 오늘 수집분 580건 중 58건(10%)이 `orderedAt < startDate` 였다. 주문일이 컷오프보다 오래됐지만 리뷰는 범위 안인 저점수 리뷰는 매 회차 `too_old` 로 삭제된 뒤 `new` 로 다시 추가된다 → 변화가 없어도 `신규 1건, 삭제 1건` 으로 보고되고 최종 보고에 "신규 저점수 리뷰"로 매번 나열된다. 엑셀 사본 dry-run 으로 재현: 실제 변화 0건인데 `{"new": 1, "deleted": 1}` (김치찜의 정석 114SR5, 주문일 08-06 < 컷오프 08-09, 리뷰는 범위 안). 데이터 유실은 없다 — 오보고 문제 | 규칙 2(`missing`)만으로 범위 밖 행은 이미 지워지므로 규칙 1(`too_old`)은 `name in current` 인 매장에선 불필요하다. `too_old` 를 빼거나 `too_old and missing` 으로 좁힌다. 문서 303행 "(수집 범위 밖)" 도 같이 고친다. 열을 리뷰작성일로 바꾸는 건 사용자 결정 사항 |
| 2 | 하 | 결과 읽기 (인용 블록) | 261 | `매장 하나씩은 저점수가 몇 건이든 1,000자 안에 들어온다.` | [실측] | 오늘 매장별 JSON 길이 325 / 305 / 609자, 저점수 1건당 97~162자, 매장 메타데이터 약 200자. 저점수 6~7건이면 1,000자를 넘는다. 바로 다음 문단(300행)이 "그 매장마저 잘리면 … 3건씩" 이라고 반대 전제를 두고 있어 같은 절 안에서 서로 어긋난다. 또 같은 행의 `잘림은 오류 없이 조용히 일어나므로` 와 23행 `오류 없이 조용히 끊기므로`: 현재는 약 1,000자에서 끊기며 **끝에 `[TRUNCATED]` 표식이 붙는다** (ASCII·한글 모두 실측). 조용하지 않다 | "몇 건이든" 문장을 삭제하고 "저점수 5건 안팎이면 1,000자 근처, 넘으면 3건씩" 으로 고친다. 23행·261행·472행의 "조용히/오류 없이" 를 "`[TRUNCATED]` 표식으로 끝난다" 로 갱신 |
| 3 | 하 | 트러블슈팅 표 | 481, 482 | `\| \`응답 구조 불명\` \| API 응답 스키마 변경 \| 로그의 응답 키 목록으로 \`pick()\` 후보 추가 \|` / `\| \`apiTotal=0\`인데 화면엔 리뷰가 보임 \| \`statusType=EXPOSE\` 값 변경 가능성 \|` | [실측] | 이 API 는 오류를 **HTTP 200 + `code`≠`SUCCESS` + `error.message`** 로 돌려준다. 실측: 존재하지 않는 storeId → `{data:null, code:"10001", error:{message:"상점 정보를 찾을 수 없습니다."}}`, `statusType` 누락 → `{data:{statusType:...}, code:"10007", error:{message:"입력 된 정보가 유효하지 않습니다."}}`. `page()` 의 `j?.data ?? j?.result ?? j` 가 `data:null` 이면 봉투 전체를 돌려주고, 두 경우 다 148행 `응답 구조 불명: ["data","error","code"]` / `응답 구조 불명: ["statusType"]` 로 끝난다. 즉 (a) 481행의 원인·대응은 파라미터/매장 오류일 때 틀리고 — `pick()` 후보를 늘려도 안 낫는다 — (b) 482행이 말하는 `statusType` 문제는 `apiTotal=0` 이 아니라 `응답 구조 불명` 으로 나타난다 | 표에 "HTTP 200 이지만 `code`≠SUCCESS (`error.message` 확인)" 행을 추가하고 481·482행 문구를 실측대로 고친다. 코드 쪽은 개선안 1 |

## 개선안 (최대 5)

| # | 내용 | 이유 | 우선순위 |
|---|---|---|---|
| 1 | `page()` 에서 `j.code !== 'SUCCESS'` 면 `error.message` 를 담아 실패 처리 (`fail('API 오류 10001: 상점 정보를 찾을 수 없습니다')`) | 결함 3 의 코드 쪽. 지금은 API 가 이유를 말해주는데 버리고 "응답 구조 불명" 으로 보고한다 | 1 |
| 2 | 실행 전 백업을 Step 0 에 넣되 **사용자 폴더 안**(`$HOME/mnt/claude/backup/` 등)에 둔다 | 스냅샷 방식이라 실행이 행을 지우는데 절차에 백업이 없다. `$HOME/skillwork` 는 세션별 홈(`/sessions/rcw-<세션id>/`)이라 세션이 끝나면 못 꺼낸다(실측: 다른 세션의 skillwork 는 보이지 않음). 421행의 저장 실패 대체 경로(`~/skillwork/…backup.xlsx`)도 같은 이유로 세션이 끝나면 유실된다 | 2 |
| 3 | `apiTotal === null` 경로에서 `MAX_PAGES` 도달·페이지 실패를 `reason` 에 구분 표기 | 지금은 셋 다 128행 `총건수 확인 필요` 한 문장으로 합쳐진다(161행 루프가 200 에서 끝나도 표식 없음, 실패 시 `break` 해도 `failedPages` 검사보다 `apiTotal===null` 검사가 먼저라 가려짐). `ok=false` 라 저장은 막히니 결함은 아님 | 3 |
| 4 | 저장 후 엑셀을 다시 열어 행수·주문번호 집합이 `kept+new` 와 같은지 확인하는 한 줄 | 점검표 D. 이번 dry-run 처럼 사본 대상 검증이 쉬워서 비용이 작다 | 4 |
| 5 | `ratingFail` 이 전건이 아니어도 비율(예: 10%↑)이면 `ok=false`, 그리고 `collected !== apiTotal` 이면 ok 는 유지하되 보고에 경고 | 점검표 C·D. 오늘은 둘 다 0 / 정확히 일치라 실효는 없었다 | 5 |

## 실행 실측 기록

- 실행 시각: 2026-09-09 06:10:09 ~ 06:11:04 UTC (15:10 KST). 범위 `2026-08-09 ~ 2026-09-10`
- 실행 스크립트: Step 2 원문에 **audit-only 계측 1줄 추가** (`window._all[store.name] = all` 과 타이밍 기록. 판정 로직 변경 없음). 폴링 3회로 완료(첫 8초, 이후 20·18초)
- 매장별 (apiTotal / collected / ratingFail / 페이지 수 / 누적 소요 / 저점수 / 별점분포 1~5):
  - 김치찜의 정석 780573: 172 / 172 / 0 / 35p / 16s / 1건 / [0,0,1,1,170]
  - 참 제육 782948: 274 / 274 / 0 / 55p / 41s / 1건 / [1,0,0,3,270]
  - 퍽퍽살이 싫어 내가 만든 곱도리 987605: 134 / 134 / 0 / 27p / 54s / 3건 / [1,0,2,3,128]
  - 3매장 모두 `ok:true`, `failedPages:[]`, `authExpired:false`. orderReviewId·abbrOrderId 중복 0
- 저점수 5건 = 기존 엑셀 5행과 주문번호 완전 일치 (114SR5, 2VXGS1, 1FL4MU, 14D7ZC, 1R7HFZ). 신규 없음
- 응답 스키마 (page 1):
  - 최상위: `data`, `error`, `code` (정상: `error:null`, `code:"SUCCESS"`)
  - `data`: `content`, `pageNumber`, `pageSize`, `total`
  - 리뷰 18키: `orderReviewId, storeId, orderId, abbrOrderId, comment, memberId, images, replies, rating, statusType, tags, createdAt, modifiedAt, orderedAt, orderInfo, orderCount, customerName, orderType`
  - `rating` number(1~5) · `createdAt`/`orderedAt` `"2026-09-09T13:10:28.47"` 형식(로컬, TZ 없음) · `orderId` 19자리 숫자 · `abbrOrderId` 6자 · `orderInfo` 배열, 원소 키 `dishId, createdAt, dishName` · `statusType` 전건 `EXPOSE` · `orderType` `REGULAR`
  - `pick()` 후보 중 실제 존재: `total` · `content` · `rating` · `comment` · `orderedAt`(및 `createdAt`) · `abbrOrderId`(및 `orderId`) · `orderInfo`/`dishName`. 나머지 후보는 미존재(예비)
  - 후보에 없는 필드: `images, replies, tags, memberId, customerName, orderCount, orderType, modifiedAt, orderReviewId`
- 날짜 필터 기준 [실측]: `createdAt` 최소값이 3매장 모두 정확히 `2026-08-09`(=startDate), `orderedAt` 최소값은 07-15 ~ 07-21. → API 는 **리뷰 작성일** 로 거른다. `orderedAt < startDate` 건수: 15 / 25 / 18 (합 58)
- 마지막 페이지 다음(p28, p200): HTTP 200, `content:[]`, **`total:0`** — 총건수는 page 1 에서만 믿을 수 있다 (코드는 이미 그렇게 함)
- `size=10` 1회: HTTP 403 (본문 없음). 직후 `size=5` 는 200 정상 → WAF 세션 차단 없음
- 존재하지 않는 storeId(1): HTTP 200, `code:"10001"`. `statusType` 누락: HTTP 200, `code:"10007"`
- `javascript_tool` 반환 한도: ASCII·한글 모두 약 1,000자에서 끊기고 끝에 `[TRUNCATED]` 가 붙는다. 전체 `_res` JSON 1,243자(저점수 5건). 매장별 325 / 305 / 609자. 판정 요약 한 줄 104자
- 저장 스크립트 dry-run(엑셀 사본 `dryrun.xlsx`, 실제 파일 mtime 03:15 그대로): `{"new":1,"deleted":1,"rows":5}` — 결함 1 재현. 결과 5행은 기존과 동일

## 미확정으로 남긴 것

- `[TRUNCATED]` 표식이 2026-09-05 에도 붙었는지(도구 변경인지, 당시 문구가 "예외 없음" 뜻이었는지) 알 수 없음
- Step 1 의 `isLogin` 정규식이 실제 쿠팡이츠 로그인 URL 과 맞는지 — 로그아웃 없이는 확인 불가
- Step 1 주석 "결과에 URL 을 담으면 `[BLOCKED]`" — 재현하지 않음(막힐 위험이 있어 건드리지 않음)
- `statusType` 에 EXPOSE 외 어떤 값이 유효한지(숨김·삭제 리뷰가 어떤 값인지) 미확인

## 점검표 개정안

1. **설치본 경로 오류.** 점검표 39·51행과 README 의 `/mnt/skills/plugins/coupang-review/SKILL.md` 는 이 환경에 없다. 실제는 `/root/.claude/skills/synced/<id>/coupang-review/SKILL.md` (스킬 호출 시 "Base directory" 로 표시됨). md5 명령을 "스킬 호출 시 표시되는 Base directory 아래 SKILL.md" 로 바꿀 것
2. **백업 위치.** `$HOME/skillwork` 는 세션별 홈이라 세션이 끝나면 접근 불가(실측). 점검표 68~70행의 백업 지시를 사용자 폴더 안(`$HOME/mnt/claude/backup/`)으로 바꿀 것. 이번 회차 백업은 세션과 함께 사라진다 — 단 Step 3 을 안 돌려 실제 파일은 변경 없음
3. **상충 지시.** B 항목 "`size=5` 외의 값이 정말 403 인지 한 번만 실측" 과 판정 기준 "실제 엑셀과 WAF 는 건드리지 마라" 가 충돌. 이번엔 1회 실측(403 확인, 직후 정상)으로 처리. 한쪽으로 정리할 것 — 매 회차 403 을 확인할 필요는 없어 보임(기준선에 기록됐으니 "변경 의심 시에만" 으로)
4. **"되돌리면 안 되는 것" 표의 잘림 행** "한 번에 읽으면 약 1,000자에서 조용히 잘려" → "`[TRUNCATED]` 표식과 함께 잘려" 로. 실측 수치 항목(A) 의 "1,214자 / 7건" 도 이번 "1,243자 / 5건" 으로
5. **매 회차 통과만 나는 항목.** A "window.__API__ Step 1→2 인계" — Step 2 에 `|| '/api/v1/…'` 폴백이 있어 끊겨도 동작한다. 제거 후보
6. **배민에서 옮겨온 것 중 해당 없음.** E "배민의 `blocked` 집계처럼 `collected + α === apiTotal`" — 쿠팡 API 엔 blocked 개념이 없고 오늘 `collected === apiTotal` 정확 일치. 대신 "API 필터 기준(`createdAt`) vs 엑셀 날짜열(`orderedAt`) 일치 여부" 를 대조 항목으로 넣을 것
7. **신규 대조 항목.** "API 가 HTTP 200 + `code`≠SUCCESS 로 오류를 돌려주는 경우 스킬이 어떻게 보고하는지" 와 "응답 최상위 키·리뷰 키 목록(이번 기록) 과의 차이"
8. **계측 허용 범위 명시.** 이번에 Step 2 원문에 audit-only 1줄(`window._all`)을 넣어 원본 배열을 분석했다. 허용할지, 허용하면 "판정 로직은 건드리지 않는다" 조건을 점검표에 적을 것
9. **사본 dry-run 허용 명시.** 저장 스크립트를 엑셀 사본에 돌리면 실제 파일을 건드리지 않고 Step 3 을 검증할 수 있다(이번 결함 1 재현에 쓰임). "Step 3 은 실행하지 마라" 를 "실제 파일 대상으로는 실행하지 마라, 사본 dry-run 은 한다" 로
10. **토큰 안내.** 점검표 31행 "토큰은 대화에 남으니 작업이 끝나면 폐기하라고 안내" — 이번 회차 지시문에 토큰이 그대로 들어왔다. 채팅 보고 끝에 폐기 안내를 넣는다(이번 회차 수행)

## 다음 점검에서 대조할 것

- 결함 1~3 의 해결 여부 (수정 회차에서 사용자가 고른 것만)
- 응답 스키마: 위 최상위 3키 / `data` 4키 / 리뷰 18키 목록과 차이
- `createdAt` 최소값 = startDate 인지(필터 기준 유지 여부)
- `size=10` 은 재실측하지 않는다(개정안 3 채택 시). 변경 의심 시에만
- `[TRUNCATED]` 표식이 계속 붙는지
- 폴링 소요: 580건·119페이지에 54초. 리뷰가 두 배로 늘어도 폴링 40회(약 6.7분) 안
- 인용불가로 제외한 2건(isLogin 정규식, `[BLOCKED]` 주석)은 재현 방법이 생기면 확인

---

# 이전 기록

(없음 — 1회차)

## ⑥ 병합 (2026-12-11 · 리뷰 수집 개선 회차 · 부모 세션)

- ④ 검증 막음 1(본문 갱신 자리표시) → ⑤ 수정 1 → 재검증 막음 0. impl-reviewupg-20261211 을 main 으로 ff(c2f12a7), origin push.
- 설치본(플러그인 경로) = `git show main:SKILL.md` md5 76f2e33a… (옛 218e2e29… 사본 D:\review\backup\install-20261211\). claude.ai 재업로드용 .skill 은 D:\review-verify 에 — 올리기는 사용자.
- 설치 경로 `/q-review-all 리허설` 1회(12/11 15:23~15:29): Unknown skill 0 · 엑셀 · backup 쓰기 0 · 관찰 rehearsal 2줄 · 3매장 ok. 콜드 동시 4 첫 실측은 다음 평소 실행(되돌릴 문턱 50001 ok:false 또는 403 한 번 → CONC 2).
- 회차 전체 기록: D:\review\리뷰수집_개선기록.md 2026-12-11 절.
