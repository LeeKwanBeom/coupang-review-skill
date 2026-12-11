import json, sys, re, os
from datetime import date
import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.styles.numbers import FORMAT_TEXT

DATA, XLSX = sys.argv[1], sys.argv[2]
HEADER = ['매장명','날짜','별점','주문번호','주문메뉴','리뷰내용']
WIDTHS = [24,14,10,16,40,60]

def star(n):
    try: n = int(n)
    except: return '?점'
    return '★'*n + '☆'*(5-n) if 1 <= n <= 5 else '?점'

def parse(s):
    m = re.match(r'(\d{4})-(\d{2})-(\d{2})$', str(s or '').strip())
    return date(int(m.group(1)), int(m.group(2)), int(m.group(3))) if m else None

with open(DATA, encoding='utf-8') as f:
    stores = json.load(f)

# ok가 정확히 True인 매장만 동기화 대상이다. 키가 없으면 실패로 본다(기본값 실패).
ok_stores = [s for s in stores if s.get('ok') is True]
skipped   = [s for s in stores if s.get('ok') is not True]
skip_names = {s['storeName'] for s in skipped}

if not ok_stores:
    print(json.dumps({'saved': False, 'reason': '정상 수집된 매장이 없어 저장하지 않음',
                      'skipped': [[s['storeName'], s.get('reason','')] for s in skipped]}, ensure_ascii=False))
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
for r in rows:
    name, no = str(r[0] or '').strip(), str(r[3] or '').strip()
    if name in skip_names:            # 확인 필요 매장 — 손대지 않는다
        kept.append(r); untouched += 1; continue
    # 날짜 열로는 판정하지 않는다 — 삭제는 주문번호 대조만. (날짜 열은 2026-09-23부터 리뷰 작성일)
    # 이번 수집에 없는 주문번호만 지운다. 범위 밖·삭제·게시중단·4~5점 수정이 전부 여기 걸린다.
    missing = name in current and no not in current[name]
    if missing: deleted += 1; continue
    if name in current:
        # 이번 수집에 있는 행 — 날짜(리뷰 작성일)를 이번 값으로 덮어쓴다. YYYY-MM-DD 로 읽힐 때만.
        nd = str(current[name][no].get('reviewDate', '')).strip()
        if parse(nd):
            if str(r[1] or '').strip() != nd: date_updated += 1
            r[1] = nd
        else:
            date_unparsed += 1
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
# 다르면 오류로 보고만 한다(저장 취소는 하지 않는다 — Step 0 백업이 있다).
expected = {(str(r[0]).strip(), str(r[3]).strip()) for r in data}
try:
    ws2 = openpyxl.load_workbook(saved)['전체']
    rows2 = [r for r in ws2.iter_rows(min_row=2, values_only=True) if any(v not in (None,'') for v in r)]
    got = {(str(r[0]).strip(), str(r[3]).strip()) for r in rows2}
    verified = (len(rows2) == len(data) and got == expected)
    verify_msg = '' if verified else f'재열기 행수 {len(rows2)} vs 예상 {len(data)}, 집합 차이 {len(got ^ expected)}건'
except Exception as e:
    verified, verify_msg = False, f'재열기 실패: {e}'

print(json.dumps({'saved': True, 'new': len(new), 'deleted': deleted, 'rows': len(data),
                  'untouched_rows': untouched, 'date_updated': date_updated, 'date_unparsed': date_unparsed,
                  'verified': verified, 'verify_msg': verify_msg,
                  'synced': [s['storeName'] for s in ok_stores],
                  'skipped': [[s['storeName'], s.get('reason','')] for s in skipped],
                  'saved_to': saved, 'new_rows': new}, ensure_ascii=False))
