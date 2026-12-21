"""Figures 5 to 12: capability order, finite evidence, implication timelines, the
missing antecedent, one record with three stories, window classes, window
corridor, architecture. Each draws at the current width (house.W)."""
from __future__ import annotations

import itertools
import math

import numpy as np
from matplotlib.patches import FancyBboxPatch, Rectangle

import house as H
import semantics as S

from figures_signal import arrow

# --------------------------------------------------------------------- figure 5
# Capability triples (window, state bits, look-ahead), Touch and Crossing:
# Def 2.4 (crossing, touch), Fig 6 caption and Cor 10.8 (Schmitt-internal, DirRes, hub).
NODES = {
    "crossing": ((1, 1, 0), "Crossing", "one bit, present sample only"),
    "touch": ((3, 0, 1), "Touch", "no state, sees one sample ahead"),
    "schmitt": ((3, 1, 1), "Schmitt, internal form", "touch plus an alternation latch"),
    "dirres": ((1, 2, 0), "Direction-resolved", "ternary state, two bits"),
    "hub": ((3, 2, 1), "General monitor", "componentwise maximum"),
}


def leq(a, b):
    return all(x <= y for x, y in zip(a, b))


def hasse_edges():
    keys = list(NODES)
    edges = []
    for a, b in itertools.permutations(keys, 2):
        ka, kb = NODES[a][0], NODES[b][0]
        if ka != kb and leq(ka, kb):
            if not [c for c in keys if c not in (a, b) and leq(ka, NODES[c][0]) and leq(NODES[c][0], kb)]:
                edges.append((a, b))
    return sorted(edges)


def fig_capabilities(out):
    edges = hasse_edges()
    incomparable = sorted({tuple(sorted((a, b))) for a, b in itertools.combinations(NODES, 2)
                           if not leq(NODES[a][0], NODES[b][0]) and not leq(NODES[b][0], NODES[a][0])})
    join = tuple(max(x) for x in zip(NODES["crossing"][0], NODES["touch"][0]))
    facts = {"hasse_edges": edges, "incomparable_pairs": incomparable, "join_crossing_touch": join}
    assert ("crossing", "touch") in incomparable and join == (3, 1, 1)
    assert set(edges) == {("crossing", "dirres"), ("crossing", "schmitt"), ("touch", "schmitt"),
                          ("dirres", "hub"), ("schmitt", "hub")}
    nar = H.narrow()
    pos = {"crossing": (0.25, 0.1), "touch": (0.75, 0.1), "schmitt": (0.72, 0.5),
           "dirres": (0.26, 0.5), "hub": (0.5, 0.88)} if nar else \
          {"crossing": (0.2, 0.1), "touch": (0.8, 0.1), "schmitt": (0.68, 0.5), "dirres": (0.2, 0.5), "hub": (0.44, 0.88)}
    bw, bh = (0.46, 0.2) if nar else (0.3, 0.17)
    body = 4.6 if nar else 4.2
    L = H.Layout("What a monitor can hold",
                 "Capability triples (window, state bits, look-ahead), ordered component by component",
                 "Lines join a triple to the next larger one. The two primitive modalities are incomparable, and their "
                 "join (3, 1, 1) is the Schmitt-like latch. The general monitor reaches (3, 2, 1). That it is also the "
                 "least upper bound under simulation is a conjecture, proved only for the four-valued monitor. The "
                 "order compares resources, not correctness.", body)
    ax = L.ax(0.15, 0.05, H.W - 0.3, body - 0.1)
    H.blank(ax)
    for a, b in edges:
        (xa, ya), (xb, yb) = pos[a], pos[b]
        ax.plot([xa, xb], [ya + bh / 2, yb - bh / 2], color=H.MUTED, lw=1.3, zorder=1)
    ax.plot([pos["crossing"][0] + bw / 2, pos["touch"][0] - bw / 2], [0.1, 0.1], color=H.ROSE, lw=1.2, ls=(0, (2, 3)))
    if not nar:
        ax.text(0.5, 0.13, "incomparable", ha="center", fontsize=9.3, color=H.ROSE)
    for k, (kap, name, desc) in NODES.items():
        x, y = pos[k]
        col = H.TEAL if k == "crossing" else H.AMBER if k == "touch" else H.BLUE
        ax.add_patch(FancyBboxPatch((x - bw / 2, y - bh / 2), bw, bh, boxstyle="round,pad=0.004,rounding_size=0.02",
                                    fc=H.PANEL, ec=col, lw=1.4, zorder=2))
        d = H.wrap(desc, 8.4, bw * (H.W - 0.3) - 0.1)
        ax.text(x, y + bh * 0.28, name, ha="center", va="center", fontsize=9.6, fontweight="bold", color=col, zorder=3)
        ax.text(x, y + bh * 0.02, f"κ = {kap}", ha="center", va="center", fontsize=9.3, color=H.INK, zorder=3)
        ax.text(x, y - bh * 0.27, "\n".join(d), ha="center", va="center", fontsize=8.4, color=H.MUTED, zorder=3,
                linespacing=1.1)
    if nar:
        ax.text(0.5, -0.02, "crossing and touch: incomparable", ha="center", fontsize=9, color=H.ROSE, va="top")
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 6
def fig_evidence(out):
    cells = {  # Intersection Algebra v3, Table 2 and Lemma 5.3
        (False, False): ["G p   (S ∩ K)", "F p ∧ G q   (K only)"],
        (False, True): ["p   (S ∩ C)", "p ∨ G q   (S only)", "p ∧ F q   (C only)", "(p ∨ GF p) ∧ q   (no class)"],
        (True, True): ["F p   (C ∩ L)", "G p ∨ F q   (L only)"],
        (True, False): ["GF p, FG p   (L ∩ K)"],
    }
    nar = H.narrow()
    body = 4.6 if nar else 3.9
    L = H.Layout("What a finite record can settle",
                 "Every property over infinite traces, sorted by which verdicts some prefix can reach",
                 "L (liveness): no finite prefix refutes. K (coliveness): no finite prefix confirms. S (safety): every "
                 "violation is refuted by a prefix. C (cosafety): every success is confirmed by one. The four classes "
                 "overlap. S ∪ C is monitorable, L ∩ K never is, the other cells are mixed.", body)
    lw_ = 0.7 if nar else 1.05
    ax = L.ax(lw_ + 0.1, 0.35, H.W - lw_ - 0.35, body - 0.45)
    H.blank(ax)
    cell_in = (H.W - lw_ - 0.35) / 2
    fs = 8.8 if nar else 9.6
    for (no_refute, can_confirm), items in cells.items():
        x, y = (0.5 if can_confirm else 0.0), (0.0 if no_refute else 0.5)
        hue = H.TEAL if (not no_refute and can_confirm) else H.ROSE if (no_refute and not can_confirm) else H.AMBER
        ax.add_patch(Rectangle((x + 0.01, y + 0.01), 0.48, 0.47, fc=H.PANEL, ec=hue, lw=1.3))
        tag = {(False, False): "outside L, inside K", (False, True): "outside L and K",
               (True, True): "inside L, outside K", (True, False): "L ∩ K: no verdict ever"}[(no_refute, can_confirm)]
        ax.text(x + 0.035, y + 0.45, tag, fontsize=fs - 0.4, color=hue, fontweight="bold", va="top")
        yy = y + 0.36
        for it in items:
            lines = H.wrap(it, fs, cell_in - 0.2, serif=True)
            ax.text(x + 0.035, yy, "\n".join(lines), fontsize=fs, color=H.INK, va="top", family="serif", linespacing=1.15)
            yy -= 0.075 * len(lines) + 0.012
    for row_i, txt in enumerate(["some prefix\nrefutes", "no prefix\nrefutes"]):
        ax.text(-0.02, 0.75 - row_i * 0.5, txt, ha="right", va="center", fontsize=9, color=H.MUTED)
    ax.text(0.25, 1.02, "no prefix\nconfirms" if nar else "no prefix confirms", ha="center", va="bottom", fontsize=9, color=H.MUTED)
    ax.text(0.75, 1.02, "some prefix\nconfirms" if nar else "some prefix confirms", ha="center", va="bottom", fontsize=9, color=H.MUTED)
    H.save(L.fig, out)
    return {"cells": {str(k): v for k, v in cells.items()}}


# --------------------------------------------------------------------- figures 7, 8, 9
BAND_STYLE = {"pre": ("pre", H.MUTED, 0.10), "x": ("x", H.INK, 0.32), "win": ("window", H.TEAL, 0.26),
              "post": ("post", H.MUTED, 0.05)}
WORDS = {"answered": ("answered in the window", H.TEAL), "violated": ("violation reported", H.ROSE),
         "vacuous": ("no trigger: trivially true", H.AMBER), "open": ("still open", H.MUTED)}


def draw_timeline(L, top, sc, dt, n, k, title, truth_note):
    nar = H.narrow()
    ax = L.ax(0.45, top, H.W - 0.65, 1.45)
    ts, toks, coll, _ = S.tokens(sc, dt, n)
    kind, x, ans = S.verdict(toks, k)
    bd = S.bands(toks, k)
    t_end = ts[-1] + dt * 0.5
    ax.set_xlim(-0.2, t_end); ax.set_ylim(-0.4, 3.95); ax.set_yticks([])
    if bd:   # reference bands on the bins (t_{n-1}, t_n] of ORM Def 3.9
        spans = {}
        for i, b in enumerate(bd):
            a = ts[i - 1] if i else 0.0
            _, col, al = BAND_STYLE[b]
            ax.add_patch(Rectangle((a, 3.35), ts[i] - a, 0.45, fc=col, alpha=al + 0.12, lw=0))
            ax.add_patch(Rectangle((a, -0.4), ts[i] - a, 3.75, fc=col, alpha=al * 0.45, lw=0))
            spans.setdefault(b, [a, ts[i]])[1] = ts[i]
        for b, (a, z) in spans.items():
            if z - a >= (0.9 if nar else 0.5) * dt:
                ax.text((a + z) / 2, 3.57, BAND_STYLE[b][0], ha="center", va="center", fontsize=8.6,
                        color=H.INK, fontweight="bold")
    else:
        ax.text(t_end / 2, 3.57, "no opener: no bands, no window", ha="center", va="center", fontsize=8.8,
                color=H.AMBER, fontweight="bold")
    for t in ts:
        ax.axvline(t, color=H.GRID, lw=0.8, zorder=0, ymax=0.85)
    tt = np.linspace(0, t_end, 2000)
    ax.step(tt, [2.05 + 0.7 * sc.p(v) for v in tt], where="post", color=H.BLUE, lw=1.5)
    ax.step(tt, [1.05 + 0.7 * sc.q(v) for v in tt], where="post", color=H.BLUE, lw=1.5)
    ax.text(-0.15, 2.4, "P", color=H.BLUE, fontsize=10, ha="right", va="center", fontweight="bold")
    ax.text(-0.15, 1.4, "Q", color=H.BLUE, fontsize=10, ha="right", va="center", fontweight="bold")
    for i, tok in enumerate(toks):
        if tok != "0":
            ax.text(ts[i], 0.2, tok.replace("+", "⊤").replace("-", "⊥"), ha="center", fontsize=9.6,
                    color=H.TEAL if tok.startswith("Q") else H.INK, fontweight="bold")
        else:
            ax.text(ts[i], 0.2, "·", ha="center", fontsize=9.6, color=H.MUTED)
        if i in coll:
            ax.add_patch(Rectangle((ts[i] - 0.22, 0.05), 0.44, 0.55, fc="none", ec=H.ROSE, lw=1.2))
    w, c = WORDS[kind]
    ax.set_title(title, pad=19 if nar else 4, fontsize=10.3)
    if nar:
        ax.text(0, 1.02, f"record: {w}", transform=ax.transAxes, ha="left", va="bottom", fontsize=9.2, color=c, fontweight="bold")
    else:
        ax.text(t_end, 4.02, f"record: {w}", ha="right", va="bottom", fontsize=9.6, color=c, fontweight="bold")
    ax.text(t_end - 0.05, 0.72, truth_note, ha="right", va="center", fontsize=8.6, color=H.MUTED, style="italic")
    for s_ in ("top", "right", "left"):
        ax.spines[s_].set_visible(False)
    step = max(1, int(round(1 / dt)))
    ax.set_xticks(ts[::step]); ax.set_xticklabels([f"{t:g}" for t in ts[::step]], fontsize=8.6)
    return {"tokens": toks, "collisions": coll, "verdict": kind, "opener": x, "answer": ans, "bands": bd,
            "explain": S.explain(toks, dt, k)}


def stack(title, subtitle, note, rows, row_h=None):
    nar = H.narrow()
    rh = row_h or (2.2 if nar else 1.95)
    L = H.Layout(title, subtitle, note, len(rows) * rh + 0.1)
    facts = {}
    for i, (sc, dt, n, k, ttl, tn) in enumerate(rows):
        facts[ttl] = draw_timeline(L, 0.42 + i * rh, sc, dt, n, k, ttl, tn)
        facts[ttl]["prop_10_7_ii"] = S.prop_10_7_ii(sc, dt)
    return L, facts


def fig_implication(out):
    rows = [
        (S.Scenario(1.3, 3.1, 99), 1.0, 8, 3, "1  Resolved: one tick apart or more", "truth: Q follows P after 1.8 s"),
        (S.Scenario(1.3, 1.7, 99), 1.0, 8, 3, "2  Same bin: P and Q on one tick", "truth: Q follows P after 0.4 s"),
        (S.Scenario(1.3, 2.2, 2.7), 1.0, 8, 3, "3  A short Q pulse between ticks", "truth: Q answers P after 0.9 s"),
        (S.Scenario(1.3, 1.7, 99), 0.2, 38, 15, "4  Row 2 sampled five times finer", "same ground truth as row 2"),
    ]
    L, facts = stack("When the clock decides the verdict",
                     "G(wp → F≤k wq), crossing detection, one token per tick, a window of 3 s",
                     "The strip on top of each row is the paper's band partition around the first P⊤: pre, the opener "
                     "x, the window x+1 to x+k, and post. A red box marks a tick where two edges collided; the Q token "
                     "wins. Row 4 meets the sampling condition Δt ≤ δ/2 of the paper's soundness result, with δ the gap "
                     "between the onsets; rows 2 and 3 do not.", rows)
    v = [f["verdict"] for f in facts.values()]
    assert v == ["answered", "vacuous", "violated", "answered"], v
    H.save(L.fig, out)
    return facts


def fig_missing(out):
    rows = [
        (S.Scenario(1.3, 3.1, 99), 1.0, 8, 3, "P occurs and the monitor sees it", "the window opens: Q can be tested"),
        (S.Scenario(math.inf, 3.1, 99), 1.0, 8, 3, "P never occurs", "logical vacuity: about the system"),
        (S.Scenario(1.2, 3.1, 99, tp_end=1.6), 1.0, 8, 3, "P occurs between two ticks", "miscalibration: about the monitor"),
    ]
    L, facts = stack("Silence is not a no", "Three worlds. The last two leave the same record and the same verdict.",
                     "With no P⊤ token the bounded implication holds trivially and carries no information. Telling the "
                     "two silent worlds apart needs evidence from outside the record, such as an independent witness "
                     "that P keeps being emitted.", rows)
    toks = [f["tokens"] for f in facts.values()]
    assert toks[1] == toks[2] and list(facts.values())[1]["verdict"] == "vacuous"
    H.save(L.fig, out)
    return facts


def fig_three_stories(out):
    rows = [
        (S.Scenario(1.2, 1.7, 99), 1.0, 7, 3, "P rises first, Q follows 0.5 s later", "P could have caused Q"),
        (S.Scenario(1.7, 1.2, 99), 1.0, 7, 3, "Q rises first, P follows 0.5 s later", "Q cannot be P's effect"),
        (S.Scenario(math.inf, 1.5, 99), 1.0, 7, 3, "P never rises", "there is no antecedent at all"),
    ]
    L, facts = stack("One record, three stories", "Three different worlds, one tick per second. The monitor's record is "
                     "the same in all three.",
                     "Both onsets fall between the samples at 1 s and 2 s, so the antecedent's token is lost under the "
                     "consequent's. The record fits a world where P precedes Q, one where Q precedes P, and one with no "
                     "P at all: it cannot say whether Q is an effect of P. Finer ticks separate the first two.", rows)
    toks = [tuple(f["tokens"]) for f in facts.values()]
    assert len(set(toks)) == 1, toks
    assert all(f["explain"]["order"] == "undetermined" for f in facts.values())
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 10
CLASSES = [  # (A, B, C), provisional gloss (Table 4), catalogue count (eightick_derive.py, V1+V2)
    ((1, 0, 0), "static-like", 7600), ((1, 1, 0), "bounded-temporal", 7200),
    ((1, 0, 1), "bounded-temporal", 7200), ((1, 1, 1), "bounded-temporal", 2400),
    ((0, 0, 0), "silent window", 3200), ((0, 1, 0), "out-of-window onset", 7600),
    ((0, 0, 1), "late retraction", 7600), ((0, 1, 1), "complex / race", 7200),
]


def enumerate_catalogue():
    """8 ticks, 5 tokens, opener P+ at tick 2, no earlier P+, window = ticks 3-5 (k = 3).
    Mirrors eightick_derive.py (V1 + V2)."""
    alph = [".", "Pt", "Pf", "Qt", "Qf"]
    per = {}
    for s in itertools.product(alph, repeat=8):
        if s[2] != "Pt" or "Pt" in s[:2]:
            continue
        w = s[3:6]
        key = (int("Qt" in w), int("Qf" in w), int("Pf" in w))
        per[key] = per.get(key, 0) + 1
    return per


def fig_classes(out):
    per = enumerate_catalogue()
    facts = {"total": sum(per.values()), "per_class": {str(k): v for k, v in per.items()}}
    assert facts["total"] == 50000 and all(per[c] == n for c, _, n in CLASSES)
    nar = H.narrow()
    cols = 2 if nar else 4
    rows_per_group = 4 // cols
    tile_h = 0.95
    body = 0.55 + 2 * (rows_per_group * (tile_h + 0.15) + 0.45)
    L = H.Layout("Eight ways a window can look",
                 "One trigger, a window of k = 3 ticks, three questions about what happens inside",
                 "Each tick carries one of five tokens. Of the 5^8 = 390 625 eight-tick words, 50 000 open with a first "
                 "trigger; they fall into these eight classes (counts recomputed here). The names are the paper's "
                 "informal glosses, not definitions.", body)
    L.text(0.3, 0.1, "A: did Q switch on?" + ("\n" if nar else "   ") + "B: did Q switch off?   C: did P switch off?",
           fontsize=9.8, color=H.INK, va="top", linespacing=1.4)
    tw = (H.W - 0.6 - (cols - 1) * 0.12) / cols
    y = 0.55 + (0.2 if nar else 0)
    for g, (label, colr) in enumerate([("A = 1: the consequent appears in the window", H.TEAL),
                                       ("A = 0: no consequent onset in the window", H.ROSE)]):
        L.text(0.3, y, label, fontsize=9.5, color=colr, va="top")
        y += 0.3
        for j, (abc, gloss, n) in enumerate(CLASSES[g * 4:(g + 1) * 4]):
            r, c = divmod(j, cols)
            ax = L.ax(0.3 + c * (tw + 0.12), y + r * (tile_h + 0.15), tw, tile_h)
            H.blank(ax)
            ax.add_patch(FancyBboxPatch((0.02, 0.03), 0.96, 0.94, boxstyle="round,pad=0.0,rounding_size=0.06",
                                        fc=H.PANEL, ec=colr, lw=1.3))
            ax.text(0.5, 0.74, "({}, {}, {})".format(*abc), ha="center", va="center", fontsize=11.5, fontweight="bold", color=colr)
            ax.text(0.5, 0.45, gloss, ha="center", va="center", fontsize=8.8, color=H.INK)
            ax.text(0.5, 0.2, f"{n:,} words".replace(",", " "), ha="center", va="center", fontsize=8.8, color=H.MUTED)
        y += rows_per_group * (tile_h + 0.15) + 0.15
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 11
SWEEP = [  # Controlling the Observation Class, Table 7 / sim_window_sweep_data.tex
    (2, 27.27, 21.21, 51.52, 0.3859), (3, 41.94, 24.19, 33.87, 0.4780), (5, 58.62, 19.83, 21.55, 0.6229),
    (8, 58.62, 19.83, 21.55, 0.7684), (12, 58.62, 19.83, 21.55, 0.8791), (20, 58.62, 19.83, 21.55, 0.9671),
]


def fig_corridor(out):
    k = np.array([r[0] for r in SWEEP]); ok = np.array([r[1] for r in SWEEP])
    viol = np.array([r[2] for r in SWEEP]); vac = np.array([r[3] for r in SWEEP]); pq = np.array([r[4] for r in SWEEP])
    facts = {"pr_indep_formula": "1 - (1 - 0.15)^(k+1)",
             "max_abs_dev": float(np.max(np.abs(1 - 0.85 ** (k + 1) - pq))),
             "rows_sum_100": bool(np.allclose(ok + viol + vac, 100, atol=0.02))}
    assert facts["max_abs_dev"] < 5e-4 and facts["rows_sum_100"]
    nar = H.narrow()
    ph = 3.0
    L = H.Layout("Too short, too long", "Window length k against the outcome of the signature catalogue (paper data)",
                 "Shading marks the paper's two regimes. In the data the OK share falls from 58.6 % to 27.3 % at k = 2 "
                 "while Violated stays near 21 %. Independent Q: base rate 0.15 per tick over the k + 1 ticks of the "
                 "window.", ph + (1.45 if nar else 0.85))
    ax = L.ax(0.62, 0.2, H.W - 0.85, ph)
    ax.axvspan(1.5, 3, color=H.ROSE, alpha=0.10, lw=0)
    ax.axvspan(8, 21, color=H.AMBER, alpha=0.10, lw=0)
    ax.text(2.25, 97, "premature\nfalsification", ha="center", fontsize=8.4, color=H.ROSE, va="top")
    ax.text(5.5, 97, "CC1\ncorridor", ha="center", fontsize=8.4, color=H.MUTED, va="top")
    ax.text(14.5, 70, "causal inflation", ha="center", fontsize=8.8, color=H.AMBER, va="top")
    ax.plot(k, ok, "o-", color=H.TEAL, label="OK %")
    ax.plot(k, viol, "s-", color=H.ROSE, label="Violated %")
    ax.plot(k, vac, "^-", color=H.MUTED, label="Vacuous %")
    ax.plot(k, 100 * pq, "D--", color=H.AMBER, label="independent Q in window, %")
    ax.set_xlim(1.5, 21); ax.set_ylim(0, 100); ax.set_xticks([2, 3, 5, 8, 12, 20])
    if nar:
        ax.legend(loc="upper center", bbox_to_anchor=(0.45, -0.2), ncol=2, fontsize=8.6)
    else:
        ax.legend(loc="center right", fontsize=9, bbox_to_anchor=(1.0, 0.42))
    H.tidy(ax, "window length k (ticks)", "percent")
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 12
def fig_architecture(out):
    layers = [
        ("World", "a continuous behaviour: signals, thresholds, the true order of events", H.BLUE, ""),
        ("Observation channel", "delay, skew, drift and jitter: Δ = L + S + D + J", H.MUTED, "Observation-Relative"),
        ("Sampler", "ticks of length Δt and a phase: what falls between ticks is gone", H.MUTED, "both papers"),
        ("Detection kernel", "crossing (1, 1, 0) or touch (3, 0, 1): what counts as an event", H.AMBER, "Touch and Crossing"),
        ("Event record", "one token per tick from ∅, P⊤, P⊥, Q⊤, Q⊥", H.MUTED, "Observation-Relative"),
        ("Window classes", "bands around the trigger; eight classes (A, B, C)", H.TEAL, "Observation-Relative"),
        ("Property and evidence", "which verdicts some finite prefix can reach", H.TEAL, "Intersection Algebra"),
        ("Verdict", "true for this record, under a declared observation theory", H.INK, "Observation-Relative"),
    ]
    nar = H.narrow()
    lh = 1.22 if nar else 0.8
    body = len(layers) * lh + 0.1
    L = H.Layout("From a phenomenon to a verdict", "The layers a monitor passes through, and the paper that studies each",
                 "The dashed box spans the layers that the engineering paper adjusts. Tuning moves a record between "
                 "classes; it cannot add an event the signal does not contain.", body)
    ax = L.ax(0.25, 0.05, H.W - 0.4, body - 0.1)
    H.blank(ax)
    n = len(layers)
    bw = 0.66 if nar else 0.69
    box_in = bw * (H.W - 0.4)
    for i, (name, desc, col, src) in enumerate(layers):
        y = 1 - (i + 1) / n
        ax.add_patch(FancyBboxPatch((0.0, y + 0.012), bw, 1 / n - 0.03, boxstyle="round,pad=0.004,rounding_size=0.015",
                                    fc=H.PANEL, ec=col, lw=1.2))
        ax.text(0.025, y + 1 / n - 0.03, name, fontsize=10, fontweight="bold", color=col, va="top")
        if src and not nar:
            ax.text(bw - 0.015, y + 1 / n - 0.04, src, fontsize=8.2, color=H.MUTED, va="center", ha="right", style="italic")
        d = H.wrap(desc + (f" · {src}" if (src and nar) else ""), 8.4, box_in - 0.25)
        ax.text(0.025, y + 0.03, "\n".join(d), fontsize=8.4, color=H.INK, va="bottom", linespacing=1.15)
        if i < n - 1:
            arrow(ax, bw / 2, y + 0.012, bw / 2, y - 0.006)
    top, bottom = 1 - 2 / n + 0.012, 1 - 6 / n + 0.012
    ax.add_patch(FancyBboxPatch((bw + 0.03, bottom), 1 - bw - 0.03, top - bottom + 1 / n - 0.03,
                                boxstyle="round,pad=0.004,rounding_size=0.015", fc="none", ec=H.AMBER, lw=1.2, ls=(0, (4, 3))))
    side = "Controlling the Observation Class\n\nselects the monitor type and tunes phase, threshold and window"
    lines = []
    for para in side.split("\n"):
        lines += H.wrap(para, 8.6, (1 - bw - 0.05) * (H.W - 0.4)) or [""]
    ax.text((bw + 1.03) / 2, (top + bottom + 1 / n) / 2, "\n".join(lines), ha="center", va="center", fontsize=8.6,
            color=H.AMBER, linespacing=1.3)
    H.save(L.fig, out)
    return {"layers": [l[0] for l in layers]}


JOBS = [
    ("fig-05-capability-order", fig_capabilities),
    ("fig-06-finite-evidence", fig_evidence),
    ("fig-07-clock-decides", fig_implication),
    ("fig-08-silence-is-not-a-no", fig_missing),
    ("fig-09-one-record-three-stories", fig_three_stories),
    ("fig-10-eight-window-classes", fig_classes),
    ("fig-11-window-corridor", fig_corridor),
    ("fig-12-phenomenon-to-verdict", fig_architecture),
]
