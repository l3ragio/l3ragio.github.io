"""Render a pair of 2 Hz sample trains for the same 1 Hz cosine."""
from pathlib import Path

import matplotlib as mpl
import matplotlib.pyplot as plt
import numpy as np

BG = "#111b24"
INK = "#f4ede2"
MUTED = "#b6c8d3"
TEAL = "#52e2c2"
AMBER = "#ffc37e"
THRESHOLD = 0.8
OUT = Path(__file__).resolve().parents[3] / "assets/img/posts/science-of-monitoring"


def signal(seconds):
    return np.cos(2 * np.pi * seconds)


def render(output=OUT):
    mpl.rcParams.update({"svg.fonttype": "none", "text.color": INK,
                         "axes.labelcolor": MUTED, "xtick.color": MUTED,
                         "ytick.color": MUTED, "axes.edgecolor": "#364a59", "font.size": 16})
    t = np.linspace(0, 2, 801)
    cases = (
        ("Samples at half-seconds", np.arange(5) / 2),
        ("The same clock, shifted by ¼ s", 0.25 + np.arange(4) / 2),
    )
    assert np.allclose(signal(cases[0][1]), [1, -1, 1, -1, 1])
    assert np.allclose(signal(cases[1][1]), 0)
    assert np.any(signal(cases[0][1]) > THRESHOLD)
    assert np.all(signal(cases[1][1]) < THRESHOLD)

    fig, axes = plt.subplots(2, 1, figsize=(6, 6.8), sharex=True, sharey=True,
                             facecolor=BG)
    fig.subplots_adjust(left=0.135, right=0.953, bottom=0.167, top=0.795, hspace=0.42)
    fig.text(0.055, 0.93, "One wave, two sampling phases", size=22, family="serif")
    fig.text(0.056, 0.884, "A 1 Hz cosine sampled at 2 Hz", size=17, color=MUTED)
    for ax, (label, samples) in zip(axes, cases):
        ax.set_facecolor(BG)
        ax.plot(t, signal(t), color=TEAL, lw=2)
        ax.axhline(THRESHOLD, color=AMBER, lw=1.3, ls=(0, (5, 3)))
        ax.plot(samples, signal(samples), "o", ms=7.6, mfc=INK, mec=BG, mew=0.9,
                zorder=3)
        ax.set_title(label, loc="left", color=INK, pad=10, size=16)
        ax.set_ylim(-1.22, 1.22)
        ax.set_xlim(-0.027, 2.027)
        ax.set_yticks([-1, 0, THRESHOLD], labels=["−1", "0", "0.8"])
        ax.set_xticks([0, 1, 2])
        ax.spines["right"].set_visible(False)
        ax.spines["top"].set_visible(False)
    axes[-1].set_xlabel("Time (seconds)")
    fig.text(0.056, 0.021, "Dots are samples. Dashes mark the threshold.",
             color=MUTED, size=14)
    output.mkdir(parents=True, exist_ok=True)
    fig.savefig(output / "figure-sampling-phase.svg", facecolor=BG, metadata={
        "Title": "The same wave, two sampling phases",
        "Description": "Both panels show a one-hertz cosine and a threshold at 0.8. "
                       "Samples at integer half-seconds alternate between 1 and minus 1. "
                       "Shifting that same sample train by a quarter-second gives all zeros.",
    })
    plt.close(fig)


if __name__ == "__main__":
    import sys

    render(Path(sys.argv[1]) if len(sys.argv) > 1 else OUT)
