# -*- coding: utf-8 -*-
"""K1 — 쿠팡 저장 스크립트(SKILL.md Step 3-2) 시험 (2026-12-11 리뷰 수집 개선 회차 · 계산)

실행(저장소 맨 위에서): python -X utf8 -m unittest tests.test_save_k1 -v
SKILL.md 의 Step 3-2 `<< 'ENDPY'` 칸을 글자 그대로 꺼내 임시 폴더의 엑셀에 돌린다(실제 엑셀·backup 쓰기 0).
옛 스크립트는 tests/fixtures/save_main_03b6656.py(main 03b6656 의 같은 칸) — 완료 기준 4 의 나란히 비교용.
완료 기준(D:\\review\\리뷰수집_개선기록.md 탐색 기준선 4절): 1 별점 갱신 · 2 본문 갱신 · 3 ok:false·JSON 밖 매장 불변 ·
4 신규·삭제 판정 = 옛 스크립트 · 5 verified 가 갱신 칸을 봄 · 6 관찰 한 줄 · 7 관찰 실패해도 결과·종료 코드 그대로.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
OLD = (ROOT / 'tests' / 'fixtures' / 'save_main_03b6656.py').read_text(encoding='utf-8')
HEADER = ['매장명', '날짜', '별점', '주문번호', '주문메뉴', '리뷰내용']
A, B, C = '김치찜의 정석', '참 제육', '퍽퍽살이 싫어 내가 만든 곱도리'
OBS = '리뷰수집_관찰.jsonl'


def new_script():
    md = (ROOT / 'SKILL.md').read_text(encoding='utf-8').replace('\r\n', '\n')
    sec = md.split('### 3-2. 저장 스크립트', 1)[1].split('\n## ', 1)[0]
    m = re.findall(r"python3 - [^\n]*<< 'ENDPY'\n(.*?)\nENDPY\n", sec, re.S)
    assert len(m) == 1, f'저장 칸 {len(m)}개'
    return m[0] + '\n'


NEW = new_script()


def star(n):
    return '★' * n + '☆' * (5 - n)


def md5(p):
    return hashlib.md5(Path(p).read_bytes()).hexdigest()


def make_xlsx(path, rows):
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = '전체'
    ws.append(HEADER)
    for r in rows:
        ws.append(r)
    wb.save(path)


def sheet(path):
    ws = openpyxl.load_workbook(path)['전체']
    return [list(r) for r in ws.iter_rows(values_only=True)]


def low(no, stars, text, date='2026-12-01', menu='메뉴'):
    return {'stars': stars, 'reviewDate': date, 'orderNo': no, 'menu': menu, 'reviewText': text}


def store(name, ok, lows, reason=''):
    return {'storeName': name, 'ok': ok, 'reason': reason, 'warn': '', 'apiTotal': 100, 'collected': 100,
            'ratingFail': 0, 'lowScore': lows}


# 기존 엑셀(A 매장 행마다 한 갈래)
BASE_ROWS = [
    [A, '2026-12-01', star(3), 'K1', '메뉴', '맛없음'],                # 같음 — 갱신 0
    [A, '2026-12-01', star(2), 'K2', '메뉴', '짜요'],                  # 별점 2 → 1
    [A, '2026-12-01', star(1), 'K3', '메뉴', '원래 글'],               # 본문 고침
    [A, '2026-12-01', '?점', 'K4', '메뉴', '[별점확인필요] 글'],        # 옛 ?점 → 이번 읽힘: 둘 다
    [A, '2026-12-01', star(3), 'K5', '메뉴', '그대로'],                # 이번 별점 못 읽음: 둘 다 그대로
    [A, '2026-12-01', star(2), 'K6', '메뉴', '삭제될 것'],             # 이번 수집에 없음 → 삭제
    [A, '2026-12-01', star(2), 'K7', '메뉴', '줄\n바꿈'],              # 이번 \r\n — 정규화 뒤 같음
    [A, '2026-12-01', star(2), 'K8', '메뉴', '빈 본문 앞'],            # 이번 본문 빔 — 본문 그대로
    [B, '2026-12-01', star(1), 'K9', '메뉴', 'B 행'],                  # B ok:false — 한 칸도 안 바뀜
    ['다른 매장', '2026-12-01', star(2), 'K10', '메뉴', '밖'],         # JSON 에 없는 매장 — 그대로
]
BASE_JSON = [
    store(A, True, [low('K1', 3, '맛없음'), low('K2', 1, '짜요'), low('K3', 1, '고친 글 — 손님이 덧붙임'),
                    low('K4', 2, '글'), low('K5', None, '[별점확인필요] 그대로2'), low('K7', 2, '줄\r\n바꿈'),
                    low('K8', 2, ''), low('K11', 2, '신규 글')]),
    store(B, False, [low('K9', 3, 'B 바뀐 글')], reason='누락 의심'),
    store(C, True, []),
]


class Run:
    def __init__(self, tc, script, rows, data, extra=None, t0=None, obs_dir_block=False):
        self.d = Path(tempfile.mkdtemp(prefix='k1_'))
        tc.addCleanup(lambda: __import__('shutil').rmtree(self.d, ignore_errors=True))
        self.work = self.d / 'skillwork'
        self.work.mkdir()
        self.xdir = self.d / 'review'
        self.xdir.mkdir()
        self.xlsx = self.xdir / '쿠팡_저점수리뷰.xlsx'
        self.json = self.work / 'coupang.json'
        if rows is not None:
            make_xlsx(self.xlsx, rows)
        self.json.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
        if t0 is not None:
            (self.work / 'coupang.t0').write_text(str(t0), encoding='utf-8')
        if obs_dir_block:
            (self.xdir / OBS).mkdir()   # 관찰 파일 자리에 폴더 — 열기 실패
        args = [sys.executable, '-X', 'utf8', '-', str(self.json), str(self.xlsx)]
        if extra is not None:
            args.append(extra)
        p = subprocess.run(args, input=script.encode('utf-8'), capture_output=True)
        self.rc, self.out, self.err = p.returncode, p.stdout.decode('utf-8'), p.stderr.decode('utf-8')
        lines = [x for x in self.out.splitlines() if x.strip()]
        self.res = json.loads(lines[-1]) if lines else None
        self.stdout_lines = lines

    def obs(self):
        p = self.xdir / OBS
        if not p.is_file():
            return []
        return [json.loads(x) for x in p.read_text(encoding='utf-8').splitlines() if x.strip()]

    def rows(self):
        return {(r[0], r[3]): r for r in sheet(self.xlsx)[1:]}


class K1(unittest.TestCase):
    def setUp(self):
        self.r = Run(self, NEW, BASE_ROWS, BASE_JSON, extra='{"conc":4,"retry":["[780573] p1"],"login":0,"recall":0}')
        self.assertEqual(self.r.rc, 0, self.r.err)
        self.rows = self.r.rows()

    # 완료 기준 1
    def test_01_star_updated_and_format(self):
        self.assertEqual(self.rows[(A, 'K2')][2], star(1))
        self.assertRegex(self.rows[(A, 'K2')][2], r'^[★☆]{5}$')
        self.assertEqual(self.r.res['star_updated'], 2)   # K2 · K4

    # 완료 기준 2
    def test_02_text_updated(self):
        self.assertEqual(self.rows[(A, 'K3')][5], '고친 글 — 손님이 덧붙임')
        self.assertEqual(self.rows[(A, 'K3')][2], star(1))
        self.assertEqual(self.r.res['text_updated'], 2)   # K3 · K4

    def test_03_old_unreadable_star_now_readable_updates_both(self):
        self.assertEqual(self.rows[(A, 'K4')][2], star(2))
        self.assertEqual(self.rows[(A, 'K4')][5], '글')

    def test_04_new_unreadable_star_keeps_both(self):
        self.assertEqual(self.rows[(A, 'K5')][2], star(3))
        self.assertEqual(self.rows[(A, 'K5')][5], '그대로')

    def test_05_crlf_and_empty_text_no_update(self):
        self.assertEqual(self.rows[(A, 'K7')][5], '줄\n바꿈')
        self.assertEqual(self.rows[(A, 'K8')][5], '빈 본문 앞')
        keys = {u['key'] for u in self.r.res['updated_rows']}
        self.assertEqual(keys, {'K2', 'K3', 'K4'})

    def test_06_updated_rows_report_old_full_text(self):
        u = {x['key']: x for x in self.r.res['updated_rows']}
        self.assertEqual(u['K2']['star'], [star(2), star(1)])
        self.assertIsNone(u['K2']['text'])
        self.assertEqual(u['K3']['text'], ['원래 글', '고친 글 — 손님이 덧붙임'])
        self.assertIsNone(u['K3']['star'])
        self.assertEqual(u['K4']['star'], ['?점', star(2)])
        self.assertEqual(u['K4']['text'], ['[별점확인필요] 글', '글'])
        self.assertTrue(all(x['store'] == A for x in u.values()))

    # 완료 기준 3
    def test_07_skipped_and_unknown_store_untouched(self):
        self.assertEqual(self.rows[(B, 'K9')], [B, '2026-12-01', star(1), 'K9', '메뉴', 'B 행'])
        self.assertEqual(self.rows[('다른 매장', 'K10')], ['다른 매장', '2026-12-01', star(2), 'K10', '메뉴', '밖'])
        self.assertEqual(self.r.res['untouched_rows'], 1)

    def test_08_delete_new_and_deleted_rows(self):
        self.assertNotIn((A, 'K6'), self.rows)
        self.assertIn((A, 'K11'), self.rows)
        self.assertEqual(self.r.res['deleted'], 1)
        self.assertEqual(self.r.res['new'], 1)
        self.assertEqual(self.r.res['deleted_rows'], [[A, 'K6', '2026-12-01', star(2)]])
        self.assertEqual(self.r.res['rows'], 10)

    # 완료 기준 5
    def test_09_verified(self):
        self.assertTrue(self.r.res['verified'], self.r.res['verify_msg'])

    # 완료 기준 6
    def test_10_observation_line(self):
        o = self.r.obs()
        self.assertEqual(len(o), 1)
        o = o[0]
        self.assertEqual((o['v'], o['platform'], o['rehearsal']), (1, 'coupang', False))
        self.assertEqual(o['save'], {'saved': True, 'new': 1, 'deleted': 1, 'star_updated': 2, 'text_updated': 2,
                                     'rows': 10, 'verified': True})
        self.assertEqual([s['name'] for s in o['stores']], [A, B, C])
        self.assertEqual(o['stores'][0], {'name': A, 'ok': True, 'reason': '', 'total': 100, 'collected': 100,
                                          'low': 8, 'warn': ''})
        self.assertFalse(o['stores'][1]['ok'])
        self.assertEqual(o['extra'], {'conc': 4, 'retry': ['[780573] p1'], 'login': 0, 'recall': 0})
        self.assertIsNone(o['sec_total'])   # .t0 없음
        self.assertRegex(o['ts'], r'^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d$')

    def test_11_stdout_is_one_json_line(self):
        self.assertEqual(len(self.r.stdout_lines), 1, self.r.out)


class K1Compare(unittest.TestCase):
    """완료 기준 4 — 옛 스크립트(main 03b6656)와 나란히."""

    def test_12_no_update_input_sheet_identical_to_old(self):
        rows = [r for r in BASE_ROWS if r[3] != 'K4']
        data = [store(A, True, [low('K1', 3, '맛없음'), low('K2', 2, '짜요'), low('K3', 1, '원래 글'),
                                low('K5', None, '[별점확인필요] x'), low('K7', 2, '줄\r\n바꿈'), low('K8', 2, ''),
                                low('K11', 2, '신규 글'), low('K12', None, '[별점확인필요] 신규')]),
                store(B, False, [low('K9', 3, 'B 바뀐 글')], reason='x'), store(C, True, [])]
        new, old = Run(self, NEW, rows, data), Run(self, OLD, rows, data)
        self.assertEqual((new.rc, old.rc), (0, 0), new.err + old.err)
        self.assertEqual(new.res['star_updated'] + new.res['text_updated'], 0)
        self.assertEqual(sheet(new.xlsx), sheet(old.xlsx))
        for k in ('new', 'deleted', 'rows', 'untouched_rows', 'date_updated', 'verified', 'new_rows'):
            self.assertEqual(new.res[k], old.res[k], k)

    def test_13_with_updates_only_star_text_cells_differ(self):
        new, old = Run(self, NEW, BASE_ROWS, BASE_JSON), Run(self, OLD, BASE_ROWS, BASE_JSON)
        sn, so = sheet(new.xlsx), sheet(old.xlsx)
        self.assertEqual(len(sn), len(so))
        diffs = {(i, j) for i, (a, b) in enumerate(zip(sn, so)) for j in range(6) if a[j] != b[j]}
        self.assertTrue(diffs)
        self.assertTrue(all(j in (2, 5) for _, j in diffs), diffs)   # 별점(3번째) · 본문(6번째) 칸만
        self.assertEqual({sn[i][3] for i, _ in diffs}, {'K2', 'K3', 'K4'})
        for k in ('new', 'deleted', 'rows', 'untouched_rows', 'new_rows'):
            self.assertEqual(new.res[k], old.res[k], k)


class K1Observe(unittest.TestCase):
    def test_14_no_ok_store_branch_writes_line_and_keeps_excel(self):
        data = [store(A, False, [], reason='p1 실패'), store(B, False, [], reason='x')]
        r = Run(self, NEW, BASE_ROWS, data)
        before = md5(r.xlsx)
        self.assertEqual(r.rc, 0)
        self.assertEqual(r.res['saved'], False)
        self.assertEqual(md5(r.xlsx), before)
        o = r.obs()
        self.assertEqual(len(o), 1)
        self.assertEqual(o[0]['save'], {'saved': False})
        self.assertEqual(len(r.stdout_lines), 1)

    def test_15_observation_failure_keeps_output_and_exit(self):
        good = Run(self, NEW, BASE_ROWS, BASE_JSON)
        bad = Run(self, NEW, BASE_ROWS, BASE_JSON, obs_dir_block=True)
        self.assertEqual(bad.rc, 0)
        self.assertIn('[WARN] 관찰 기록 실패', bad.err)
        strip = lambda res: {k: v for k, v in res.items() if k != 'saved_to'}
        self.assertEqual(strip(bad.res), strip(good.res))
        self.assertEqual(sheet(bad.xlsx), sheet(good.xlsx))
        # 저장하지 않는 갈래도
        bad0 = Run(self, NEW, BASE_ROWS, [store(A, False, [])], obs_dir_block=True)
        self.assertEqual((bad0.rc, bad0.res['saved']), (0, False))
        self.assertIn('[WARN] 관찰 기록 실패', bad0.err)

    def test_16_t0_fresh_stale_and_extra_broken(self):
        fresh = Run(self, NEW, BASE_ROWS, BASE_JSON, t0=int(time.time()) - 100, extra='{깨진')
        o = fresh.obs()[0]
        self.assertTrue(95 <= o['sec_total'] <= 160, o['sec_total'])
        self.assertIsNone(o['extra'])
        self.assertFalse((fresh.work / 'coupang.t0').exists())
        stale = Run(self, NEW, BASE_ROWS, BASE_JSON, t0=int(time.time()) - 4 * 3600)
        self.assertIsNone(stale.obs()[0]['sec_total'])
        self.assertFalse((stale.work / 'coupang.t0').exists())

    def test_17_observation_appends(self):
        r = Run(self, NEW, BASE_ROWS, BASE_JSON)
        p = subprocess.run([sys.executable, '-X', 'utf8', '-', str(r.json), str(r.xlsx)], input=NEW.encode('utf-8'),
                           capture_output=True)
        self.assertEqual(p.returncode, 0)
        o = r.obs()
        self.assertEqual(len(o), 2)
        self.assertEqual(o[1]['save']['star_updated'] + o[1]['save']['text_updated'], 0)   # 두 번째는 헛 갱신 0


class K1Verify(unittest.TestCase):
    """완료 기준 5 — verified 가 갱신 칸을 다시 읽는지: 쓰기 줄을 망가뜨린 변이에서 false 여야 한다."""

    def test_18_mutation_star_cell_write_breaks_verified(self):
        mut = NEW.replace('            c.value = v\n', '            c.value = (\'★★★★★\' if j == 3 else v)\n', 1)
        self.assertNotEqual(mut, NEW)
        r = Run(self, mut, BASE_ROWS, BASE_JSON)
        self.assertFalse(r.res['verified'])
        self.assertIn('갱신 칸 다름', r.res['verify_msg'])
        # 옛 스크립트의 검증(키·행 수만)은 같은 변이를 못 잡는다 — 이 줄이 새로 지키는 것
        mut_old = OLD.replace('            c.value = v\n', '            c.value = (\'★★★★★\' if j == 3 else v)\n', 1)
        self.assertTrue(Run(self, mut_old, BASE_ROWS, BASE_JSON).res['verified'])

    def test_19_script_compiles_and_single_block(self):
        compile(NEW, 'save', 'exec')
        md = (ROOT / 'SKILL.md').read_text(encoding='utf-8')
        self.assertEqual(md.count("<< 'ENDPY'"), 1)


PH = '(텍스트 없음)'


class K1Placeholder(unittest.TestCase):
    """④ 검증 막음 1(2026-12-11 · 수정 1) — 수집 JS 가 본문 없을 때 넣는 자리표시 '(텍스트 없음)' 은
    기존 본문을 덮지 않는다(완료 기준 2 '빈 본문이면 그대로'). 별점 갱신은 그대로 한다."""
    ROWS = [
        [A, '2026-12-01', star(2), 'P1', '메뉴', '밥이 덜 익었어요'],   # 자리표시 · 별점 같음 → 둘 다 그대로
        [A, '2026-12-01', star(2), 'P2', '메뉴', '고기가 질겨요'],      # 자리표시 · 별점 2 → 1 → 별점만
        [A, '2026-12-01', star(3), 'P3', '메뉴', PH],                  # 옛 칸이 자리표시 · 이번 글 생김 → 본문 갱신
    ]
    DATA = [store(A, True, [low('P1', 2, PH), low('P2', 1, PH), low('P3', 3, '새로 쓴 글')])]

    def test_20_collector_emits_this_placeholder(self):
        md = (ROOT / 'SKILL.md').read_text(encoding='utf-8')
        self.assertIn("|| '(텍스트 없음)') });", md)   # Step 2 수집 JS 가 빈 본문에 넣는 글 — 시험 입력과 같은 꼴

    def test_21_placeholder_keeps_old_text(self):
        r = Run(self, NEW, self.ROWS, self.DATA)
        self.assertEqual(r.rc, 0, r.err)
        rows = r.rows()
        self.assertEqual(rows[(A, 'P1')][5], '밥이 덜 익었어요')
        self.assertEqual(rows[(A, 'P2')][5], '고기가 질겨요')
        self.assertEqual(rows[(A, 'P2')][2], star(1))
        self.assertEqual(rows[(A, 'P3')][5], '새로 쓴 글')
        self.assertEqual((r.res['star_updated'], r.res['text_updated']), (1, 1))   # P2 별점 · P3 본문
        u = {x['key']: x for x in r.res['updated_rows']}
        self.assertEqual(set(u), {'P2', 'P3'})
        self.assertIsNone(u['P2']['text'])
        self.assertEqual(u['P3']['text'], [PH, '새로 쓴 글'])
        self.assertTrue(r.res['verified'], r.res['verify_msg'])

    def test_22_placeholder_text_column_same_as_old(self):
        rows, data = self.ROWS[:2], [store(A, True, [low('P1', 2, PH), low('P2', 1, PH)])]
        new, old = Run(self, NEW, rows, data), Run(self, OLD, rows, data)
        self.assertEqual((new.rc, old.rc), (0, 0), new.err + old.err)
        self.assertEqual(new.res['text_updated'], 0)
        sn, so = sheet(new.xlsx), sheet(old.xlsx)
        self.assertEqual([x[5] for x in sn], [x[5] for x in so])   # 본문 칸 = 옛 스크립트
        diffs = {(i, j) for i, (a, b) in enumerate(zip(sn, so)) for j in range(6) if a[j] != b[j]}
        self.assertEqual({(sn[i][3], j) for i, j in diffs}, {('P2', 2)})   # 다른 칸은 P2 별점 하나


if __name__ == '__main__':
    unittest.main()
