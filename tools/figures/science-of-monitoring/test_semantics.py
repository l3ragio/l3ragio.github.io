"""Checks that the reference semantics match the published definitions and results.

Run: python -m unittest test_semantics.py  (from this folder)
Also writes fixtures.json, which the JavaScript labs are tested against.
"""
from __future__ import annotations

import json
import math
import random
import unittest
from pathlib import Path

import semantics as S

HERE = Path(__file__).resolve().parent

# Threshold-interaction cases of the anatomy figure (theta = 0). Expected events are
# derived by hand from Def 4.1 and Def 5.1 of Touch and Crossing.
ANATOMY = {
    "approach": ([-3, -2, -1, -2, -3], [], []),
    "peak": ([-2, -1, 1, 2, 1, -1, -2], [(2, "V"), (5, "I")], [(3, "V")]),
    "dip_to_threshold": ([-1, 1, 0, 1, -1], [(1, "V"), (4, "I")], [(1, "V"), (2, "I"), (3, "V")]),
    "rising": ([-2, -1, 1, 2, 3], [(2, "V")], []),
    "plateau_on_threshold": ([-1, 0, 0, 0, -1], [(1, "V"), (4, "I")], []),
    "three_peaks": ([-1, 2, 1, 2, 1, 2, -1], [(1, "V"), (6, "I")], [(1, "V"), (3, "V"), (5, "V")]),
}


def random_trace(rng, n):
    """Starts and ends below theta = 0, no two equal consecutive samples (no plateau)."""
    while True:
        tr = [rng.choice([-1, 1]) * rng.randint(1, 4) * 0.5 for _ in range(n)]
        tr[0], tr[-1] = -abs(tr[0]) - 0.25, -abs(tr[-1]) - 0.25
        if all(a != b for a, b in zip(tr, tr[1:])):
            return tr


def descends_between_peaks(tr, theta):
    peaks = [n for n, k in S.touch(tr, theta) if k == "V"]
    return all(min(tr[a:b + 1]) < theta for a, b in zip(peaks, peaks[1:]))


class Modalities(unittest.TestCase):
    def test_anatomy_cases(self):
        for name, (tr, cross, tch) in ANATOMY.items():
            with self.subTest(name):
                self.assertEqual(S.crossing(tr, 0), cross)
                self.assertEqual(S.touch(tr, 0), tch)

    def test_prop_3_1_dip(self):
        # (+1, 0, +1) inside a trace: touch fires at the 0, crossing does not
        tr = [-1, 1, 0, 1, -1]
        self.assertIn((2, "I"), S.touch(tr, 0))
        self.assertNotIn(2, [n for n, _ in S.crossing(tr, 0)])

    def test_prop_6_1_count_inequality(self):
        rng = random.Random(20261218)
        for _ in range(20000):
            tr = random_trace(rng, rng.randint(3, 14))
            nx, nt = S.count(S.crossing(tr, 0)), S.count(S.touch(tr, 0))
            self.assertLessEqual(nx, nt, tr)
            self.assertEqual(nx == nt, descends_between_peaks(tr, 0), tr)

    def test_nyquist_phase(self):
        f = lambda t: -math.cos(2 * math.pi * t)
        _, good = S.sample(f, 2.0, 0.0, 3.0, phase=0.0)
        _, bad = S.sample(f, 2.0, 0.0, 3.0, phase=0.5)
        self.assertEqual(S.count(S.crossing(good, 0.5)), 3)
        self.assertTrue(all(abs(v) < 1e-12 for v in bad))
        self.assertEqual(S.crossing(bad, 0.5), [])
        self.assertEqual(S.touch(bad, 0.5), [])


class Implication(unittest.TestCase):
    def test_resolved(self):
        sc = S.Scenario(tp=1.3, tq=3.1, tq_end=99)
        _, toks, coll, _ = S.tokens(sc, 1.0, 12)
        self.assertEqual(toks[2], "P+"); self.assertEqual(toks[4], "Q+")
        self.assertEqual(S.verdict(toks, 3)[0], "answered")
        self.assertEqual(coll, [])

    def test_same_bin_loses_the_trigger(self):
        sc = S.Scenario(tp=1.3, tq=1.7, tq_end=99)
        _, toks, coll, _ = S.tokens(sc, 1.0, 12)
        self.assertEqual(coll, [2]); self.assertEqual(toks[2], "Q+")
        self.assertEqual(S.verdict(toks, 3)[0], "vacuous")
        self.assertEqual(S.ground_truth(sc, 3, 1.0), "holds")
        self.assertFalse(S.prop_10_7_ii(sc, 1.0))

    def test_pulse_between_samples(self):
        sc = S.Scenario(tp=1.3, tq=2.2, tq_end=2.7)
        _, toks, _, _ = S.tokens(sc, 1.0, 12)
        self.assertNotIn("Q+", toks)
        self.assertEqual(S.verdict(toks, 3)[0], "violated")
        self.assertEqual(S.ground_truth(sc, 3, 1.0), "holds")

    def test_decimal_tick_boundary_uses_half_open_pulse(self):
        sc = S.Scenario(tp=0.1, tq=0.2, tq_end=0.1 + 0.2)
        _, toks, _, _ = S.tokens(sc, 0.3, 3)
        self.assertEqual(toks, ["0", "P+", "0"])
        self.assertEqual(S.ground_truth(S.Scenario(0.1, 0.4, 1.0), 1, 0.3), "holds")

    def test_refined_sampling_recovers(self):
        for sc in (S.Scenario(1.3, 1.7, 99), S.Scenario(1.3, 2.2, 2.7)):
            _, toks, coll, _ = S.tokens(sc, 0.2, 60)
            self.assertEqual(coll, [])
            self.assertEqual(S.verdict(toks, 15)[0], "answered")
            self.assertTrue(S.prop_10_7_ii(sc, 0.2) or sc.tq_end - sc.tq < 0.5)

    def test_missing_antecedent_records_coincide(self):
        never = S.Scenario(tp=math.inf, tq=3.1, tq_end=99)
        unseen = S.Scenario(tp=1.2, tp_end=1.6, tq=3.1, tq_end=99)  # P pulse between ticks
        a = S.tokens(never, 1.0, 12)[1]
        b = S.tokens(unseen, 1.0, 12)[1]
        self.assertEqual(a, b)
        self.assertEqual(S.verdict(a, 3)[0], "vacuous")


class Interpretability(unittest.TestCase):
    """Exhaustive check of explain(): every world on a grid that leaves the same record
    agrees with what explain() says the record determines."""

    def test_explain_against_all_worlds(self):
        dt, n, k = 1.0, 8, 3
        grid = [i * 0.25 for i in range(1, 29)]
        groups = {}
        for tp in grid + [math.inf]:
            for tp_end in ([math.inf] if tp == math.inf else [math.inf, tp + 0.2] + [g for g in grid if g > tp + 0.3]):
                for tq in grid:
                    for tq_end in (tq + 0.2, tq + 1.5, tq + 2.5, 99.0):
                        sc = S.Scenario(tp, tq, tq_end, tp_end)
                        toks = tuple(S.tokens(sc, dt, n)[1])
                        groups.setdefault(toks, []).append(sc)
        checked = 0
        for toks, worlds in groups.items():
            e = S.explain(list(toks), dt, k)
            real = [w for w in worlds if w.tp != math.inf]
            if e["order"] == "P first":
                self.assertTrue(all(w.tp < w.tq for w in worlds), toks)
                lo, hi = e["delay"]
                self.assertTrue(all(lo < w.tq - w.tp < hi for w in worlds), toks)
                if e["within"] != "undetermined":
                    want = e["within"] == "yes"
                    self.assertTrue(all((w.tq - w.tp <= k * dt) == want for w in worlds), toks)
            elif e["order"] == "Q first":
                self.assertTrue(all(w.tq < w.tp for w in worlds), toks)
            elif "Q+" in toks:  # Q reported, P not: both orders must really occur on the grid
                self.assertTrue(any(w.tp < w.tq for w in real) and any(w.tq < w.tp for w in real), toks)
            checked += len(worlds)
        self.assertGreater(checked, 40000)

    def test_bands_and_presence(self):
        toks = ["0", "0", "P+", "Q+", "0", "Q-", "0", "0"]
        self.assertEqual(S.bands(toks, 3), ["pre", "pre", "x", "win", "win", "win", "post", "post"])
        self.assertEqual(S.presence(toks, 3), (1, 1, 0))
        self.assertIsNone(S.bands(["0", "Q+"], 3))


def write_fixtures():
    rng = random.Random(7)
    traces = []
    for _ in range(300):
        n = rng.randint(2, 16)
        tr = [round(rng.uniform(-2, 2) * 4) / 4 for _ in range(n)]
        th = rng.choice([-0.5, 0.0, 0.25, 1.0])
        traces.append({"trace": tr, "theta": th,
                       "crossing": S.crossing(tr, th), "touch": S.touch(tr, th)})
    scen = []
    for _ in range(400):
        tp = round(rng.uniform(0.2, 4), 2)
        tq = round(tp + rng.uniform(-1, 5), 2)
        w = round(rng.uniform(0.1, 3), 2)
        dt = rng.choice([0.25, 0.5, 1.0, 1.5])
        k = rng.randint(1, 6)
        ph = rng.choice([0.0, 0.3, 0.5])
        tp_end = rng.choice([None, round(tp + rng.uniform(0.1, 4), 2)])
        sc = S.Scenario(tp, tq, tq + w, math.inf if tp_end is None else tp_end)
        nt = int(14 / dt) + 1
        ts, toks, coll, _ = S.tokens(sc, dt, nt, ph)
        ex = S.explain(toks, dt, k, ph)
        scen.append({"explain": {"order": ex["order"], "within": ex["within"],
                                 "delay": None if ex["delay"] is None else [None if math.isinf(v) else round(v, 9) for v in ex["delay"]],
                                 "alternatives": ex["alternatives"]},
                     "bands": S.bands(toks, k), "presence": S.presence(toks, k),
                     "tp_end": tp_end,
                     "tp": tp, "tq": tq, "tq_end": tq + w, "dt": dt, "k": k, "phase": ph,
                     "n": nt, "tokens": toks, "collisions": coll,
                     "verdict": list(S.verdict(toks, k)), "truth": S.ground_truth(sc, k, dt),
                     "prop": S.prop_10_7_ii(sc, dt)})
    (HERE / "fixtures.json").write_text(json.dumps({"traces": traces, "scenarios": scen}), encoding="utf-8")


if __name__ == "__main__":
    write_fixtures()
    unittest.main()
