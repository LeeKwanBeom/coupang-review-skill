# -*- coding: utf-8 -*-
"""Q1 — 명령 파일 세 개(q-review-all · coupang-review · baemin-review) 시험 (2026-12-11 · 계산)

실행(저장소 맨 위에서): python -X utf8 -m unittest tests.test_commands_q1 -v
명령 파일은 git 밖 운영 파일이다. 읽을 폴더는 환경변수 Q1_COMMANDS_DIR(없으면 ~/.claude/commands).
③ 구현 회차에서는 새 판 자리 D:\\review-verify\\review-upgrade-impl-20261211-reports\\commands 로 돌린다.
완료 기준 9(목록 이름 · `anthropic-skills:` 0) · 6(리허설 신규 대조 블록이 rehearsal:true 줄을 쌓음) · 8(그 블록은 엑셀 쓰기 0).
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

import openpyxl

CMD = Path(os.environ.get('Q1_COMMANDS_DIR') or (Path.home() / '.claude' / 'commands'))
FILES = ('q-review-all.md', 'coupang-review.md', 'baemin-review.md')


def text(n):
    return (CMD / n).read_text(encoding='utf-8').replace('\r\n', '\n')


def md5(p):
    return hashlib.md5(Path(p).read_bytes()).hexdigest()


def rehearsal_block():
    t = text('q-review-all.md')
    sec = t.split('## 리허설', 1)[1].split('\n## ', 1)[0]
    m = re.findall(r"python - [^\n]*<< 'ENDPY'\n(.*?)\nENDPY\n", sec, re.S)
    assert len(m) == 1, len(m)
    return m[0] + '\n'


class Q1Names(unittest.TestCase):
    def test_01_no_old_prefix(self):
        for n in FILES:
            self.assertNotIn('anthropic-skills:', text(n), n)

    def test_02_list_names_and_colon_fallback(self):
        a = text('q-review-all.md')
        for s in ('Skill 도구로 `coupang-review:coupang-review` 스킬을 불러', 'Skill 도구로 `baemin-review:baemin-review` 스킬을 불러',
                  '`:coupang-review` 로 끝나는(콜론이 든) 이름', '`:baemin-review` 로 끝나는(콜론이 든) 이름'):
            self.assertIn(s, a, s)
        self.assertLess(a.index('coupang-review:coupang-review'), a.index('baemin-review:baemin-review'), '쿠팡 → 배민 차례')
        c, b = text('coupang-review.md'), text('baemin-review.md')
        self.assertIn('Skill 도구로 `coupang-review:coupang-review` 스킬을 불러', c)
        self.assertIn('`:coupang-review` 로 끝나는(콜론이 든) 이름', c)
        self.assertIn('Skill 도구로 `baemin-review:baemin-review` 스킬을 불러', b)
        self.assertIn('`:baemin-review` 로 끝나는(콜론이 든) 이름', b)

    def test_03_rehearsal_structure_unchanged(self):
        a = text('q-review-all.md')
        # 완료 기준 8 — 리허설은 저장 절을 통째로 건너뛰는 지금 구조 그대로(41행)
        self.assertIn('- 각 스킬의 "실행 전 백업" 절(백업 블록)과 "엑셀 저장" 절 전체(JSON 기록·저장 스크립트)를 건너뛴다. `backup/` 폴더도 만들지 않는다.', a)
        self.assertIn('관찰 파일 `리뷰수집_관찰.jsonl` 한 줄도 이 판정의 대상이 아니다', a)
        self.assertNotIn('--dry-run', a)
        self.assertEqual(a.count('$ARGUMENTS'), 1)


class Q1Rehearsal(unittest.TestCase):
    def setUp(self):
        self.d = Path(tempfile.mkdtemp(prefix='q1_'))
        self.addCleanup(lambda: shutil.rmtree(self.d, ignore_errors=True))
        self.rv = self.d / 'review'
        self.rv.mkdir()
        self.work = self.d / 'skillwork'
        self.work.mkdir()
        self.k = self.rv / '쿠팡_저점수리뷰.xlsx'
        self.b = self.rv / '배민_저점수리뷰.xlsx'
        for p, row in ((self.k, ['김치찜의 정석', '2026-12-01', '★★☆☆☆', 'K1', '메뉴', '글']),
                       (self.b, ['참 제육', '2026-12-01', '★☆☆☆☆', '101', '닉', '메뉴', '글'])):
            wb = openpyxl.Workbook(); ws = wb.active; ws.title = '전체'; ws.append(['h'] * len(row)); ws.append(row); wb.save(p)
        (self.rv / 'backup').mkdir()
        self.block = rehearsal_block()

    def run_block(self, *extra):
        before = {p.name: md5(p) for p in (self.k, self.b)}
        files_before = sorted(x.name for x in self.rv.iterdir())
        p = subprocess.run([sys.executable, '-X', 'utf8', '-', str(self.k), str(self.b), *extra],
                           input=self.block.encode('utf-8'), capture_output=True)
        self.assertEqual(p.returncode, 0, p.stderr.decode('utf-8'))
        self.assertEqual({q.name: md5(q) for q in (self.k, self.b)}, before, '엑셀 쓰기 0')
        self.assertEqual(list((self.rv / 'backup').iterdir()), [], 'backup 쓰기 0')
        self.assertEqual(sorted(set(x.name for x in self.rv.iterdir()) - set(files_before)) or ['리뷰수집_관찰.jsonl'],
                         ['리뷰수집_관찰.jsonl'])
        out = [json.loads(x) for x in p.stdout.decode('utf-8').splitlines() if x.strip()]
        obs = [json.loads(x) for x in (self.rv / '리뷰수집_관찰.jsonl').read_text(encoding='utf-8').splitlines() if x.strip()]
        return out, obs, p.stderr.decode('utf-8')

    def test_04_no_args_two_lines(self):
        out, obs, _ = self.run_block()
        self.assertEqual([o['file'] for o in out], ['쿠팡_저점수리뷰.xlsx', '배민_저점수리뷰.xlsx'])
        self.assertEqual(out[0]['keys'], {'김치찜의 정석': ['K1']})
        self.assertEqual([(o['platform'], o['rehearsal'], o['save'], o['stores'], o['sec_total']) for o in obs],
                         [('coupang', True, None, None, None), ('baemin', True, None, None, None)])

    def test_05_summary_and_t0(self):
        now = int(time.time())
        (self.work / 'coupang.t0').write_text(str(now - 200), encoding='utf-8')
        (self.work / 'baemin.t0').write_text(str(now - 5 * 3600), encoding='utf-8')   # 낡음 → null
        summ = {'coupang': {'stores': [{'name': '김치찜의 정석', 'ok': True, 'reason': '', 'total': 953, 'collected': 953,
                                        'low': 6, 'warn': ''}], 'extra': {'conc': 4, 'retry': [], 'login': 0, 'recall': 0}},
                'baemin': {'stores': [], 'extra': {'stopped': '로그인 필요'}}}
        out, obs, _ = self.run_block(str(self.work), json.dumps(summ, ensure_ascii=False))
        self.assertEqual(len(out), 2)
        self.assertEqual(obs[0]['stores'], summ['coupang']['stores'])
        self.assertEqual(obs[0]['extra'], summ['coupang']['extra'])
        self.assertTrue(195 <= obs[0]['sec_total'] <= 260, obs[0]['sec_total'])
        self.assertIsNone(obs[1]['sec_total'])
        self.assertEqual(obs[1]['extra'], {'stopped': '로그인 필요'})
        self.assertEqual(list(self.work.iterdir()), [], '.t0 는 읽고 지움')

    def test_06_broken_summary_still_two_lines(self):
        out, obs, _ = self.run_block(str(self.work), '{깨진')
        self.assertEqual(len(out), 2)
        self.assertEqual([(o['platform'], o['stores']) for o in obs], [('coupang', None), ('baemin', None)])

    def test_07_missing_excel_reports_error_but_writes_lines(self):
        self.k.unlink()
        p = subprocess.run([sys.executable, '-X', 'utf8', '-', str(self.k), str(self.b)], input=self.block.encode('utf-8'),
                           capture_output=True)
        self.assertEqual(p.returncode, 0)
        out = [json.loads(x) for x in p.stdout.decode('utf-8').splitlines() if x.strip()]
        self.assertIn('error', out[0])
        self.assertFalse(self.k.exists(), '없는 엑셀을 만들지 않는다')
        self.assertEqual(len((self.rv / '리뷰수집_관찰.jsonl').read_text(encoding='utf-8').splitlines()), 2)

    def test_08_observation_failure_keeps_output(self):
        (self.rv / '리뷰수집_관찰.jsonl').mkdir()
        p = subprocess.run([sys.executable, '-X', 'utf8', '-', str(self.k), str(self.b)], input=self.block.encode('utf-8'),
                           capture_output=True)
        self.assertEqual(p.returncode, 0)
        self.assertEqual(len([x for x in p.stdout.decode('utf-8').splitlines() if x.strip()]), 2)
        self.assertIn('[WARN] 관찰 기록 실패', p.stderr.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
