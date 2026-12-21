"""House style and layout for the explanatory figures of the l3ragio.github.io blog.

Dark plates matching the recent posts: night-blue ground, teal and amber accents,
serif titles, sans labels. Text stays text in the SVG (svg.fonttype = none).

Every figure is drawn twice from the same code:
  WIDE   8.4 in, shown at up to 44 rem on desktop (about 1.15 px per point)
  NARROW 4.6 in, shown at phone width (about 1.05 px per point)
so type stays readable on both. Layout() measures and wraps the title, subtitle
and closing note for the width at hand and returns axes in inches from the top
of the body.
"""
from __future__ import annotations

import re
import textwrap
from pathlib import Path

import matplotlib

matplotlib.use("svg")
import matplotlib.pyplot as plt  # noqa: E402

WIDE, NARROW = 8.4, 4.2
W = WIDE  # current width, set by set_width()

BG = "#111a22"
PANEL = "#18232d"
INK = "#e8eef2"
MUTED = "#9fb0bd"
GRID = "#2c3b48"
TEAL = "#4fe0c1"      # crossing / kept
AMBER = "#ffc07a"     # touch / at risk
ROSE = "#ff8f8f"      # lost or wrong
BLUE = "#8ab4ff"      # ground truth
SANS = ["Inter", "Segoe UI", "Helvetica Neue", "Arial", "DejaVu Sans"]
SERIF = ["Spectral", "Georgia", "DejaVu Serif"]

matplotlib.rcParams.update({
    "svg.fonttype": "none",
    "font.family": "sans-serif",
    "font.sans-serif": SANS,
    "font.serif": SERIF,
    "font.size": 10.5,
    "text.color": INK,
    "axes.facecolor": PANEL,
    "axes.edgecolor": GRID,
    "axes.labelcolor": MUTED,
    "axes.titlecolor": INK,
    "axes.titlesize": 10.8,
    "axes.titleweight": "bold",
    "axes.titlelocation": "left",
    "xtick.color": MUTED,
    "ytick.color": MUTED,
    "xtick.labelsize": 9.2,
    "ytick.labelsize": 9.2,
    "figure.facecolor": BG,
    "savefig.facecolor": BG,
    "legend.frameon": False,
    "legend.fontsize": 9.4,
    "lines.linewidth": 1.8,
    "svg.hashsalt": "science-of-monitoring",
})


def set_width(w: float) -> None:
    global W
    W = w


def narrow() -> bool:
    return W < 6


def wrap(text: str, size: float, width_in: float, serif: bool = False) -> list[str]:
    """Wrap to the given width; average glyph advance is about 0.52 em (sans), 0.5 em (serif)."""
    em = 0.5 if serif else 0.52
    chars = max(12, int(width_in * 72 / (size * em)))
    lines = []
    for para in text.split("\n"):
        lines += textwrap.wrap(para, chars) or [""]
    return lines


class Layout:
    """Header, body and note, stacked; the figure height follows the wrapped text."""

    TITLE, SUB, NOTE = 17.5, 10.3, 9.3

    def __init__(self, title, subtitle, note, body_h):
        self.left = 0.3
        tw = W - 2 * self.left
        self.t_lines = wrap(title, self.TITLE, tw, serif=True)
        self.s_lines = wrap(subtitle, self.SUB, tw) if subtitle else []
        self.n_lines = wrap(note, self.NOTE, tw) if note else []
        self.head_h = 0.2 + len(self.t_lines) * 0.3 + len(self.s_lines) * 0.19 + 0.22
        self.note_h = (0.18 + len(self.n_lines) * 0.165 + 0.12) if note else 0.15
        self.body_h = body_h
        self.fig = plt.figure(figsize=(W, self.head_h + body_h + self.note_h))
        H_ = self.fig.get_figheight()
        y = 0.2
        for ln in self.t_lines:
            self.fig.text(self.left / W, 1 - y / H_, ln, family="serif", fontsize=self.TITLE, color=INK, va="top")
            y += 0.3
        for ln in self.s_lines:
            self.fig.text(self.left / W, 1 - y / H_, ln, fontsize=self.SUB, color=MUTED, va="top")
            y += 0.19
        y = self.head_h + body_h + 0.18
        for ln in self.n_lines:
            self.fig.text(self.left / W, 1 - y / H_, ln, fontsize=self.NOTE, color=MUTED, va="top")
            y += 0.165

    def ax(self, left, top, width, height):
        """Axes in inches: left from the figure edge, top from the start of the body."""
        H_ = self.fig.get_figheight()
        return self.fig.add_axes([left / W, 1 - (self.head_h + top + height) / H_, width / W, height / H_])

    def text(self, x_in, y_in, s, **kw):
        """Text at inches (x from the left edge, y from the start of the body)."""
        H_ = self.fig.get_figheight()
        return self.fig.text(x_in / W, 1 - (self.head_h + y_in) / H_, s, **kw)


def tidy(ax, xlabel=None, ylabel=None):
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    if xlabel:
        ax.set_xlabel(xlabel)
    if ylabel:
        ax.set_ylabel(ylabel)


def blank(ax):
    ax.set_axis_off()
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)


def save(fig, path: Path) -> Path:
    """Write a deterministic SVG (no date metadata) and return its path."""
    path.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(path, format="svg", metadata={"Date": None, "Creator": None})
    plt.close(fig)
    svg = path.read_text(encoding="utf-8")
    svg = re.sub(r"<metadata>.*?</metadata>\s*", "", svg, flags=re.S)
    path.write_text(svg, encoding="utf-8", newline="\n")
    return path
