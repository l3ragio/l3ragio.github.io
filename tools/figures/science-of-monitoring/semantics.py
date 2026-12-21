"""Reference semantics used by every figure and mirrored by assets/js/monitoring-labs.js.

Sources (published versions):
  Touch and Crossing, Zenodo 23041651 (concept 10.5281/zenodo.21078483)
    Def 4.1  crossing-native monitor: one sticky bit s, initially 0;
             validate if s = 0 and tau_n >= theta (s := 1),
             invalidate if s = 1 and tau_n < theta (s := 0).
    Def 5.1  touch predicate: validate at a strict local maximum with value >= theta,
             invalidate at a strict local minimum with value <= theta; needs tau_{n+1},
             so the two endpoints of a finite trace never fire (Remark 5.2).
    Def 2.4  capability triple kappa = (window, state bits, anti-causal lag).
  Observation-Relative Monitorability, Zenodo 23041615 (concept 10.5281/zenodo.21700205)
    Def 3.5  crossing observation of a channel (up-crossing validates, down-crossing invalidates)
    Def 3.8  one token per tick from {0, P+, P-, Q+, Q-}; the Q event takes priority
    Def 3.12 priority-max aggregation 0 < P+ < P- < Q- < Q+ for same-tick collisions
    Def 3.10 the opener x is the first tick carrying P+
    Lemma 6.3 no observed trigger: the bounded implication holds trivially and says nothing
"""
from __future__ import annotations

import math
from dataclasses import dataclass

V, I = "V", "I"  # validate, invalidate


def crossing(trace, theta):
    """Def 4.1: list of (index, 'V'|'I')."""
    s, out = 0, []
    for n, v in enumerate(trace):
        if s == 0 and v >= theta:
            out.append((n, V)); s = 1
        elif s == 1 and v < theta:
            out.append((n, I)); s = 0
    return out


def touch(trace, theta, theta_d=None):
    """Def 5.1 (single barrier unless theta_d is given): list of (index, 'V'|'I')."""
    td = theta if theta_d is None else theta_d
    out = []
    for n in range(1, len(trace) - 1):
        a, b, c = trace[n - 1], trace[n], trace[n + 1]
        if a < b > c and b >= theta:
            out.append((n, V))
        elif a > b < c and b <= td:
            out.append((n, I))
    return out


def count(events, kind=V):
    return sum(1 for _, k in events if k == kind)


# ---------------------------------------------------------------- continuous reference
def upcrossing_times(f, theta, t0, t1, n=200001):
    """Times at which a continuous signal passes from below theta to >= theta (dense grid)."""
    out, prev_t, prev = [], t0, f(t0)
    for i in range(1, n):
        t = t0 + (t1 - t0) * i / (n - 1)
        y = f(t)
        if prev < theta <= y:
            out.append(t)
        prev_t, prev = t, y
    return out


def sample(f, fs, t0, t1, phase=0.0):
    """Sampling instants t = t0 + phase/fs + n/fs inside [t0, t1] and the sampled values."""
    ts, n = [], 0
    while True:
        t = t0 + (phase + n) / fs
        if t > t1 + 1e-12:
            break
        ts.append(t); n += 1
    # round away floating-point dust so exact zeros stay zeros (no spurious extrema)
    return ts, [round(f(t), 12) + 0.0 for t in ts]


# ---------------------------------------------------------------- bounded implication lab
PRIORITY = {"0": 0, "P+": 1, "P-": 2, "Q-": 3, "Q+": 4}  # Def 3.12


@dataclass
class Scenario:
    """Ground truth: P rises at tp and stays up (or falls at tp_end);
    Q is a pulse from tq to tq_end. Thresholds at 0.5 on 0/1 levels."""
    tp: float
    tq: float
    tq_end: float
    tp_end: float = math.inf

    def p(self, t):
        return 1.0 if round(self.tp, 12) <= t < round(self.tp_end, 12) else 0.0

    def q(self, t):
        return 1.0 if round(self.tq, 12) <= t < round(self.tq_end, 12) else 0.0


def tokens(sc: Scenario, dt: float, n_ticks: int, phase: float = 0.0):
    """Point-sample both channels at t_n = (n + phase) dt, detect edges with the
    crossing modality (Def 3.5) and keep one token per tick by priority-max (Def 3.12)."""
    # Decimal UI values can land exactly on a tick; preserve the half-open boundary.
    ts = [round((n + phase) * dt, 12) for n in range(n_ticks)]
    ev = {n: [] for n in range(n_ticks)}
    for name, fn in (("P", sc.p), ("Q", sc.q)):
        for n, kind in crossing([fn(t) for t in ts], 0.5):
            ev[n].append(name + ("+" if kind == V else "-"))
    toks = [max(ev[n], key=PRIORITY.get) if ev[n] else "0" for n in range(n_ticks)]
    collisions = [n for n in range(n_ticks) if len(ev[n]) > 1]
    return ts, toks, collisions, ev


def verdict(toks, k):
    """Bounded implication G(wp -> F<=k wq) read on one trigger.
    Returns (kind, opener, answer_tick):
      'vacuous'   no P+ token: the formula holds trivially and is uninformative (Lemma 6.3)
      'answered'  a Q+ token at a tick in [x, x+k]
      'violated'  no Q+ in [x, x+k] and the record reaches x+k: a bad prefix
      'open'      the record ends before x+k without Q+ (no verdict yet)
    Note: at the opener tick the token is P+ by definition, so Q+ there is impossible."""
    if "P+" not in toks:
        return "vacuous", None, None
    x = toks.index("P+")
    for t in range(x, min(len(toks), x + k + 1)):
        if toks[t] == "Q+":
            return "answered", x, t
    if x + k < len(toks):
        return "violated", x, None
    return "open", x, None


def ground_truth(sc: Scenario, k: int, dt: float):
    """Ideal reading with the same bound in time units: Q rises within k*dt after P rises."""
    if sc.tp == math.inf:
        return "no antecedent"
    return "holds" if 0 <= round(sc.tq - sc.tp, 12) <= round(k * dt, 12) else "fails"


CLASS_GLOSS = {  # ORM Table 4, informal glosses
    (1, 0, 0): "static-like", (1, 1, 0): "bounded-temporal", (1, 0, 1): "bounded-temporal",
    (1, 1, 1): "bounded-temporal", (0, 0, 0): "silent window", (0, 1, 0): "out-of-window onset",
    (0, 0, 1): "late retraction", (0, 1, 1): "complex / race",
}


def bands(toks, k):
    """4-band partition of ORM Def 3.9 around the opener x: pre (t < x), x, win
    (x+1 .. x+k), post (t > x+k). None when no opener (no P+ token)."""
    if "P+" not in toks:
        return None
    x = toks.index("P+")
    return ["pre" if t < x else "x" if t == x else "win" if t <= x + k else "post" for t in range(len(toks))]


def presence(toks, k):
    """(A, B, C) = (Q+ in win, Q- in win, P- in win), ORM Table 4 / Def 3.11."""
    b = bands(toks, k)
    if b is None:
        return None
    w = [tok for tok, band in zip(toks, b) if band == "win"]
    return (int("Q+" in w), int("Q-" in w), int("P-" in w))


def signature(toks):
    """Observed event order: the non-empty tokens with their ticks."""
    return [(t, tok) for t, tok in enumerate(toks) if tok != "0"]


def explain(toks, dt, k, phase=0.0):
    """What the record alone says about the order of the onsets and the delay.

    Lab model: P rises once (and may fall once), Q is one pulse, the channels are
    point-sampled at t_n = (n + phase) dt with no channel delay, and pulses may be
    shorter than a tick. An onset reported at tick n happened in (t_{n-1}, t_n]
    (before observation began when n = 0). Q+ has top priority, so it is never
    hidden; P+ is hidden when it shares its tick with a Q token; a pulse that starts
    and ends between two samples leaves no token at all.

    Returns a dict: order ('P first', 'Q first', 'undetermined', 'no onset'),
    delay (lower, upper) of tq - tp when both onsets are reported, within
    ('yes', 'no', 'undetermined', None) for 0 <= tq - tp <= k dt, and the list of
    explanation kinds the record cannot exclude."""
    ts = [(n + phase) * dt for n in range(len(toks))]
    np_ = toks.index("P+") if "P+" in toks else None
    nq = toks.index("Q+") if "Q+" in toks else None
    out = {"order": None, "delay": None, "within": None, "alternatives": []}
    if np_ is not None and nq is not None:
        out["order"] = "P first" if np_ < nq else "Q first"
        lo = ts[nq - 1] - ts[np_] if nq > 0 else -math.inf
        hi = ts[nq] - ts[np_ - 1] if np_ > 0 else math.inf
        out["delay"] = (lo, hi)
        if out["order"] == "P first":
            out["within"] = "yes" if hi <= k * dt + 1e-9 else "no" if lo >= k * dt - 1e-9 else "undetermined"
        else:
            out["within"] = "no"
        return out
    if nq is not None:            # Q reported, P never reported
        out["order"] = "undetermined"
        out["alternatives"] = ["P never rose", "P rose in a tick shared with a Q event, before Q",
                               "P rose in a tick shared with a Q event, after Q", "P was a pulse between two samples"]
        return out
    if np_ is not None:           # P reported, Q never reported
        out["order"] = "undetermined"
        out["alternatives"] = ["Q never rose", "Q was a pulse between two samples",
                               "Q rises after the end of the record"]
        return out
    out["order"] = "no onset"
    out["alternatives"] = ["neither rose", "either or both were pulses between samples"]
    return out


def prop_10_7_ii(sc: Scenario, dt: float) -> bool:
    """Condition (ii) of the observational-soundness proposition: dt <= delta/2 with
    delta = min(|I_P|, t_Q_up - t_P_up). Sufficient together with (i), (iii), (iv); not necessary."""
    ip = sc.tp_end - sc.tp
    delta = min(ip, sc.tq - sc.tp)
    return delta > 0 and dt <= delta / 2 + 1e-9  # tolerance for decimal inputs such as 1.7 - 1.3
