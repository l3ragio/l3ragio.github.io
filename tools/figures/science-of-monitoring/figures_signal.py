"""Figures 1 to 4: sampling, aliasing, the two pipelines, threshold anatomy.

Every curve is computed from its equation and every event marker by
semantics.crossing / semantics.touch. Each function draws at the current width
(house.W) and returns the facts it asserts.
"""
from __future__ import annotations

import math

import numpy as np
from matplotlib.patches import FancyBboxPatch

import house as H
import semantics as S

TH = 0.5


def wave(t):
    return -np.cos(2 * np.pi * np.asarray(t))


def wave_scalar(t):
    return -math.cos(2 * math.pi * t)


def box(ax, x, y, w, h, text, colour, size=9.6):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.006,rounding_size=0.018",
                                fc=H.PANEL, ec=colour, lw=1.3))
    ax.text(x + w / 2, y + h / 2, text, ha="center", va="center", fontsize=size, color=H.INK, linespacing=1.25)


def arrow(ax, x0, y0, x1, y1, colour=H.MUTED):
    ax.annotate("", xy=(x1, y1), xytext=(x0, y0), arrowprops=dict(arrowstyle="-|>", color=colour, lw=1.2,
                                                                  shrinkA=0, shrinkB=0))


# --------------------------------------------------------------------- figure 1
def fig_sampling(out):
    T0, T1 = 0.0, 3.0
    nar = H.narrow()
    panels = [
        ("A", "Eight samples per period", 8.0, 0.0),
        ("B", "Two per period, sampling the peaks", 2.0, 0.0),
        ("C", "Two per period, sampling the mid-line", 2.0, 0.5),
        ("D", "2.2 per period, above the Nyquist rate", 2.2, 0.0),
    ]
    facts = {"true_upcrossings": len(S.upcrossing_times(wave_scalar, TH, T0, T1)), "true_peaks_above": 3}
    ph_h, gap = (1.3, 0.72) if nar else (1.45, 0.55)
    L = H.Layout("One signal, four observers", "The same wave and threshold. Only the sampling changes.",
                 "Circles are samples; the shaded band is where the wave is at or above the threshold. "
                 "Counts are validates found out of the 3 true excursions. Time is in periods of the wave.",
                 4 * (ph_h + gap) + (0.75 if nar else 0.45))
    t = np.linspace(T0, T1, 601)
    for i, (tag, title, fs, ph) in enumerate(panels):
        top = 0.35 + i * (ph_h + gap) + (0.15 if nar else 0)
        ax = L.ax(0.6, top, H.W - 0.85, ph_h)
        ts, ys = S.sample(wave_scalar, fs, T0, T1, ph)
        cr, tc = S.crossing(ys, TH), S.touch(ys, TH)
        ax.plot(t, wave(t), color=H.BLUE, lw=1.4, alpha=0.55)
        ax.axhline(TH, color=H.INK, lw=1, ls=(0, (5, 4)))
        ax.fill_between(t, TH, wave(t), where=wave(t) >= TH, color=H.BLUE, alpha=0.12, lw=0)
        ax.vlines(ts, -1.25, 1.25, color=H.GRID, lw=0.8)
        ax.plot(ts, ys, "-", color=H.MUTED, lw=1, alpha=0.8)
        ax.plot(ts, ys, "o", ms=5.5, mfc=H.BG, mec=H.INK, mew=1.4, zorder=5)
        for n_, k_ in cr:
            ax.plot(ts[n_], ys[n_] + (0.3 if k_ == "V" else -0.3), "^" if k_ == "V" else "v",
                    color=H.TEAL, ms=7.5, zorder=6)
        for n_, k_ in tc:
            ax.plot(ts[n_], ys[n_] + (0.62 if k_ == "V" else -0.62), "D" if k_ == "V" else "d",
                    color=H.AMBER, ms=6, zorder=6)
        nx, nt = S.count(cr), S.count(tc)
        ax.set_xlim(T0, T1); ax.set_ylim(-1.75, 1.75); ax.set_yticks([-1, 0, 1]); ax.set_xticks([0, 1, 2, 3])
        ax.set_title(f"{tag}  {title}", pad=20 if nar else 5)
        col = H.TEAL if nx == 3 else H.ROSE
        lab = f"crossing {nx}/3 · touch {nt}/3"
        if nar:
            ax.text(0, 1.03, lab, transform=ax.transAxes, ha="left", va="bottom", fontsize=9.6,
                    fontweight="bold", color=col)
        else:
            ax.text(T1, 1.95, lab, ha="right", va="bottom", fontsize=10, fontweight="bold", color=col)
        H.tidy(ax)
        facts[tag] = {"fs": fs, "phase": ph, "samples": len(ts), "crossing_validates": nx, "touch_validates": nt}
    lg = [("▲", H.TEAL, "crossing validate"), ("▼", H.TEAL, "crossing invalidate"),
          ("◆", H.AMBER, "touch validate"), ("◆", H.AMBER, "touch invalidate")]
    yl = 0.35 + 4 * (ph_h + gap) + (0.15 if nar else 0) - 0.05
    for j, (m, c, lab) in enumerate(lg):
        col_, row_ = (j % 2, j // 2) if nar else (j, 0)
        x = 0.35 + col_ * ((H.W - 0.6) / (2 if nar else 4))
        y = yl + row_ * 0.24
        L.text(x, y, m, color=c, fontsize=9.5 if lab != "touch invalidate" else 7.5, va="center")
        L.text(x + 0.2, y, lab, color=H.MUTED, fontsize=9.3, va="center")
    assert facts["A"]["crossing_validates"] == 3 and facts["A"]["touch_validates"] == 3
    assert facts["C"]["crossing_validates"] == 0 and facts["C"]["touch_validates"] == 0
    assert facts["D"]["crossing_validates"] < 3, facts
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 2
FS2, F0, A2, B2, TH2 = 4.0, 0.25, 0.70, 0.45, 0.90


def x1(t):
    return A2 * np.sin(2 * np.pi * F0 * np.asarray(t))


def x2(t):
    return x1(t) + B2 * np.sin(2 * np.pi * FS2 * np.asarray(t))


def fig_aliasing(out):
    ts = np.arange(0, 17) / FS2
    dense = np.linspace(0, 4, 200001)
    up = lambda y: int(np.count_nonzero((y[:-1] < TH2) & (y[1:] >= TH2)))
    facts = {"max_sample_difference": float(np.max(np.abs(x1(ts) - x2(ts)))),
             "x1_max": float(x1(dense).max()), "x2_max": float(x2(dense).max()),
             "x1_upcrossings": up(x1(dense)), "x2_upcrossings": up(x2(dense))}
    assert facts["max_sample_difference"] < 1e-12
    assert facts["x1_max"] < TH2 < facts["x2_max"] and facts["x1_upcrossings"] == 0 < facts["x2_upcrossings"]
    nar = H.narrow()
    ph = 1.5 if nar else 1.65
    L = H.Layout("Two signals, one record", "Four samples per second. Both signals give exactly the same numbers.",
                 "Signal 2 adds a component at the sampling rate itself: it is zero at every sample. "
                 "Time in seconds; grid lines are the sampling instants.", 2 * ph + 1.35)
    t = np.linspace(0, 4, 1601)
    rows = [(x1, "Signal 1 never reaches the threshold", H.TEAL),
            (x2, "Signal 2 crosses it four times" + ("" if nar else " between samples"), H.AMBER)]
    for i, (f, lab, col) in enumerate(rows):
        ax = L.ax(0.6, 0.35 + i * (ph + 0.6), H.W - 0.85, ph)
        y = f(t)
        ax.plot(t, y, color=col, lw=1.6)
        ax.axhline(TH2, color=H.INK, lw=1, ls=(0, (5, 4)))
        ax.text(4, TH2 + 0.08, "threshold", ha="right", fontsize=9.3)
        ax.fill_between(t, TH2, y, where=y >= TH2, color=H.AMBER, alpha=0.4, lw=0)
        ax.vlines(ts, -1.3, 1.3, color=H.GRID, lw=0.8)
        ax.plot(ts, f(ts), "o", ms=5, mfc=H.BG, mec=H.INK, mew=1.3, zorder=5)
        ax.set_xlim(0, 4); ax.set_ylim(-1.3, 1.3); ax.set_yticks([-1, 0, 1])
        ax.set_title(lab, color=col, pad=5)
        H.tidy(ax)
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 3
def fig_pipelines(out):
    t = np.linspace(0, 2, 2001)
    pulse = 0.35 + 0.75 * np.exp(-((t - 1.0) / 0.035) ** 2)
    kern = np.ones(int(0.25 / (t[1] - t[0]))); kern /= kern.sum()
    filt = np.convolve(pulse, kern, mode="same")
    th = 0.8
    facts = {"raw_peak": float(pulse.max()), "filtered_peak": float(filt.max()), "threshold": th,
             "raw_crosses": bool(pulse.max() >= th), "filtered_crosses": bool(filt.max() >= th)}
    assert facts["raw_crosses"] and not facts["filtered_crosses"]
    nar = H.narrow()
    rows = [
        (H.BLUE, "Reconstruction", ["physical signal", "anti-aliasing filter", "sampler", "samples", "rebuilt signal"]),
        (H.TEAL, "Monitoring", ["phenomenon", "observation channel", "sampler and event detector", "event record",
                                "verdict on a property"]),
    ]
    diag_h = 3.3 if nar else 2.3
    L = H.Layout("Two pipelines, two goals",
                 "Signal processing protects the waveform. A monitor needs the distinctions its property uses.",
                 f"A pulse {1000 * 2 * 0.035 * math.sqrt(math.log(2)):.0f} ms wide at half height peaks at "
                 f"{facts['raw_peak']:.2f}. A 250 ms moving average, a crude anti-aliasing filter, lowers the "
                 f"peak to {facts['filtered_peak']:.2f}, below the threshold.", diag_h + 2.25)
    ax = L.ax(0.0, 0.05, H.W, diag_h)
    H.blank(ax)
    if nar:   # two columns of five boxes
        for c, (col, name, steps) in enumerate(rows):
            x = 0.06 + c * 0.48
            ax.text(x, 0.99, name, fontsize=10.5, color=col, fontweight="bold", va="top")
            for j, s in enumerate(steps):
                y = 0.78 - j * 0.185
                box(ax, x, y, 0.42, 0.13, "\n".join(H.wrap(s, 9, 1.65)), col, size=9)
                if j < 4:
                    arrow(ax, x + 0.21, y - 0.004, x + 0.21, y - 0.052)
    else:
        for r, (col, name, steps) in enumerate(rows):
            y = 0.72 - r * 0.5
            ax.text(0.04, y + 0.2, name, fontsize=10.8, color=col, fontweight="bold")
            n = len(steps); w = 0.165; g = (0.92 - n * w) / (n - 1)
            for j, s in enumerate(steps):
                x = 0.04 + j * (w + g)
                box(ax, x, y - 0.13, w, 0.27, "\n".join(H.wrap(s, 9.6, 1.25)), col)
                if j < n - 1:
                    arrow(ax, x + w + 0.004, y, x + w + g - 0.004, y)
    ax2 = L.ax(0.6, diag_h + 0.45, H.W - 0.85, 1.45)
    ax2.plot(t, pulse, color=H.BLUE, lw=1.5, label="before the filter")
    ax2.plot(t, filt, color=H.AMBER, lw=1.8, label="after a moving average")
    ax2.axhline(th, color=H.INK, lw=1, ls=(0, (5, 4)))
    ax2.text(1.5, th + 0.04, "threshold", ha="right", fontsize=9.3)
    ax2.set_xlim(0.5, 1.5); ax2.set_ylim(0.2, 1.2); ax2.set_yticks([0.4, 0.8, 1.2])
    ax2.set_title("A smoothing filter can remove the event", pad=5)
    ax2.legend(loc="upper left", fontsize=9)
    H.tidy(ax2)
    H.save(L.fig, out)
    return facts


# --------------------------------------------------------------------- figure 4
CASES = [
    ("Stays below", [-3, -2, -1, -2, -3]),
    ("Rises above, falls back", [-2, -1, 1, 2, 1, -1, -2]),
    ("Dips to the threshold from above", [-1, 1, 0, 1, -1]),
    ("Keeps rising", [-2, -1, 1, 2, 3]),
    ("Rests on the threshold", [-1, 0, 0, 0, -1]),
    ("Three peaks, one excursion", [-1, 2, 1, 2, 1, 2, -1]),
]


def fig_anatomy(out):
    facts = {}
    cols = 2 if H.narrow() else 3
    rows = math.ceil(len(CASES) / cols)
    cw = (H.W - 0.3) / cols
    ph, rh = 1.25, 2.45
    L = H.Layout("Six encounters with a threshold", "Integer samples, threshold at 0. Events from the two definitions.",
                 "V validate, I invalidate. Crossing keeps one bit and fires when the level changes side. Touch keeps "
                 "no bit and looks one sample ahead: it fires at strict peaks at or above the threshold and at strict "
                 "troughs at or below it.", rows * rh + 0.1)
    for i, (name, tr) in enumerate(CASES):
        r, c = divmod(i, cols)
        title = H.wrap(name, 10.3, cw - 0.3)
        ax = L.ax(0.3 + c * cw + 0.1, 0.5 + r * rh, cw - 0.35, ph)
        n = np.arange(len(tr))
        cr, tc = S.crossing(tr, 0), S.touch(tr, 0)
        ax.axhline(0, color=H.INK, lw=1, ls=(0, (5, 4)))
        ax.plot(n, tr, "-", color=H.BLUE, lw=1.3, alpha=0.75)
        ax.plot(n, tr, "o", ms=5, mfc=H.BG, mec=H.INK, mew=1.3, zorder=5)
        for k, kind in cr:
            ax.plot(k, tr[k] + 0.75 * (1 if kind == "V" else -1), "^" if kind == "V" else "v", color=H.TEAL, ms=8, zorder=6)
        for k, kind in tc:
            ax.plot(k, tr[k] + 1.5 * (1 if kind == "V" else -1), "D" if kind == "V" else "d", color=H.AMBER, ms=6.5, zorder=6)
        ax.set_xlim(-0.5, len(tr) - 0.5); ax.set_ylim(-4.2, 4.2)
        ax.set_xticks(n); ax.set_yticks([])
        ax.set_title("\n".join(title), pad=4, fontsize=10.3)
        lbl = lambda ev: " ".join(k for _, k in ev) or "none"
        ax.text(0, -0.3, f"crossing: {lbl(cr)}", transform=ax.transAxes, color=H.TEAL, fontsize=9.3, va="top")
        ax.text(0, -0.46, f"touch: {lbl(tc)}", transform=ax.transAxes, color=H.AMBER, fontsize=9.3, va="top")
        H.tidy(ax)
        ax.spines["left"].set_visible(False)
        facts[name] = {"trace": tr, "crossing": cr, "touch": tc}
    H.save(L.fig, out)
    return facts
