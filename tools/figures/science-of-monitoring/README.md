# Scientific figures for “Did the Answer Come in Time?”

The figures and laboratories accompany [the article](https://l3ragio.github.io/posts/science-of-monitoring/). The six responsive figures have separate layouts for desktop and phone. The sampling-phase figure uses one portrait layout at every width.

| Published figure | Basis |
| --- | --- |
| When the clock decides the verdict | Bounded implication paper, Definitions 3.5, 3.8, and 3.12. Constructed alarm/valve timelines use exact point samples and one token per tick. |
| One wave, two sampling phases | Two sample trains of the same 1 Hz cosine at 2 Hz, with offsets of zero and one quarter second. |
| Silence is not a no | Bounded implication paper, §6. The no-alarm history and the missed-pulse history project to the same record. |
| One record, three stories | Bounded implication paper, Definition 3.12. Three constructed histories share a record after binning and token priority. |
| Eight ways a window can look | Monitor engineering paper, §6. Counts from the eight-tick catalogue with the opener fixed and three window ticks. |
| Too short, too long | Monitor engineering paper, Table 7. The independent-Q curve uses its illustrative independent per-tick probability of 0.15. |
| What a finite record can settle | Intersection algebra paper, §§5 and 8. Witnesses are arranged by the existence of confirming and refuting prefixes. |

## Regeneration

From this directory, with Python 3.11 or later, NumPy, Matplotlib, and Node.js 18 or later, run the following. Choose a separate output directory to inspect the SVGs before replacing the published assets.

```bash
python build.py out clock-decides silence-is-not-a-no one-record-three-stories eight-window-classes window-corridor finite-evidence
python sampling_phase.py out
python test_semantics.py
node labs.test.mjs ../../../assets/js/monitoring-labs.js fixtures.json
```

The Python checks generate the test fixtures. The JS checks compare the threshold and temporal implication implementations with the Python reference. The figure build also writes numerical evidence to out/figure_facts.json.
