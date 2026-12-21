"""Build every figure in two widths into OUT and write figure_facts.json.

<name>-wide.svg   8.4 in, for desktop and tablet
<name>-narrow.svg 4.2 in, for phones
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import house as H
import figures_signal as A
import figures_monitors as B

OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent / "out"
ONLY = set(sys.argv[2:])

JOBS = [
    ("fig-01-one-signal-four-observers", A.fig_sampling),
    ("fig-02-two-signals-one-record", A.fig_aliasing),
    ("fig-03-two-pipelines", A.fig_pipelines),
    ("fig-04-six-encounters", A.fig_anatomy),
] + B.JOBS

facts_path = OUT / "figure_facts.json"
facts = json.loads(facts_path.read_text(encoding="utf-8")) if facts_path.exists() else {}
JOBS = [(re.sub(r"^fig-\d\d-", "", n), f) for n, f in JOBS]   # descriptive names, no numbers
for name, fn in JOBS:
    if ONLY and not any(o in name for o in ONLY):
        continue
    for label, width in (("wide", H.WIDE), ("narrow", H.NARROW)):
        H.set_width(width)
        f = fn(OUT / f"{name}-{label}.svg")
        if label == "wide":
            facts[name] = f
    print("ok", name)
facts_path.write_text(json.dumps(facts, indent=1, default=str), encoding="utf-8")
