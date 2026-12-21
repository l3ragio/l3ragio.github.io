---
title: "Did the Answer Come in Time?"
date: 2026-12-21 15:26:00 +0100
author: davide
categories: [formal-methods]
tags: [runtime-verification, ltl, epistemology, monitorability]
description: "The alarm sounded and the valve opened. Whether the record can show that the answer came in time depends on the clock, the event detector, and the window."
math: true
image:
  path: /assets/img/posts/science-of-monitoring/hero.jpg
  width: 1200
  height: 628
  alt: "A brass linkage connects a float in a stone harbour to an ink drum, a paper strip marked with dots, and a bell."
---

> **TL;DR.** The alarm can sound and the valve can open in time while the monitor records a violation. If the alarm itself disappears between samples, the record may contain no obligation to check. What the verdict tells us about the plant depends on which distinctions the clock, the event detector, and the observation window preserve. [*Observation-Relative Monitorability of Bounded Temporal Implication*][orm]
{: .prompt-tip }

## The Alarm and the Valve

<blockquote class="verse">
  <span>Quid est ergo tempus? Si nemo ex me quaerat, scio;</span>
  <span class="in">si quaerenti explicare velim, nescio.</span>
</blockquote>

*Augustine, Confessions XI.14: "What then is time? If no one asks me, I know; if I wish to explain it to someone who asks, I do not know."*

At a plant, every pressure alarm P must be followed by the opening of a relief valve Q within three seconds. A monitor reads both signals once a second. At each tick it writes down a change from the previous reading, with room for one entry.

Here are four afternoons. In each one, the rule held.

| Plant | Record | Verdict |
|---|---|---|
| alarm 1.3 s, valve 3.1 s | alarm tick 2, valve tick 4 | answered |
| alarm 1.3 s, valve 1.7 s | valve tick 2 | trivially true |
| alarm 1.3 s, valve 2.2 to 2.7 s | alarm tick 2 | violation |
| alarm 1.2 to 1.6 s, valve 3.1 s | valve tick 4 | trivially true |

"Trivially true" means the complete example record contains no trigger to test. The first record shows the alarm followed by the valve. In the second and fourth, an alarm shares a tick with the valve or comes and goes between two ticks. The third reports a violation because the valve opened and closed between readings. Each verdict follows from its record. We know what happened at the plant because we can see the histories in the first column.

The paper asks what exactly has to be true of the clock, the channel and the event detector for the verdict to be about the plant.

## What the Monitor Sees

Write $$w_p$$ and $$w_q$$ for the recorded onsets of P and Q. The monitor evaluates the bounded implication

$$\Phi_k = \mathbf{G}\,\big(w_p \rightarrow \mathbf{F}_{\le k}\, w_q\big),$$

Each recorded onset of P requires a recorded onset of Q in the next k ticks. The paper writes the bounded eventuality as F≤k, with the window starting after the opener. Three parts of the instrument determine what reaches this formula.

- **A channel.** Transmission delay, clock skew and drift, and jitter perturb the observed timing. The paper combines bounds on those contributions into an observation error budget Δ.
- **A sampler.** The monitor reads the signals at ticks of length Δt. A change is recorded at the first tick at or after it happens, so all the monitor knows is the interval between two ticks.
- **An event detector.** A change of level is recorded as a *crossing*: P confirmed when P rises through its threshold, P retracted when it falls back, and the same for Q. Each tick carries exactly one token: nothing, P⊤, P⊥, Q⊤ or Q⊥. When two changes fall in the same tick, the Q token wins, because it carries the diagnostic information.

The record is read around its first trigger. The tick x of the first P⊤ is the *opener*. Before it lies *pre*, the next k ticks are the *window*, and everything after is *post*. A complete trace with no P⊤ satisfies the formula vacuously. A finite record with no opener only shows that the monitor has yet to test a trigger.

Figure 1 runs the first three afternoons through these rules, and the second one again with a faster clock.

<figure class="plate plate-fig">
  <img class="fig-wide" src="/assets/img/posts/science-of-monitoring/clock-decides-wide.svg" w="605" h="692" alt="Four timelines of P and Q with ticks one second apart and a band strip on top. Row 1: P rises at 1.3 s and Q at 3.1 s; tokens P-confirmed at tick 2 and Q-confirmed at tick 4; the window from tick 3 to 5 is answered. Row 2: Q rises 0.4 s after P; both changes fall in tick 2 and only Q's token survives; no opener, no window, trivially true. Row 3: Q is a short pulse between ticks 2 and 3; it is missed and a violation is reported. Row 4: row 2 sampled five times finer; both tokens appear in order and the window is answered.">
  <img class="fig-narrow" src="/assets/img/posts/science-of-monitoring/clock-decides-narrow.svg" w="302" h="846" alt="Four timelines of P and Q with ticks one second apart and a band strip on top. Row 1: P rises at 1.3 s and Q at 3.1 s; tokens P-confirmed at tick 2 and Q-confirmed at tick 4; the window from tick 3 to 5 is answered. Row 2: Q rises 0.4 s after P; both changes fall in tick 2 and only Q's token survives; no opener, no window, trivially true. Row 3: Q is a short pulse between ticks 2 and 3; it is missed and a violation is reported. Row 4: row 2 sampled five times finer; both tokens appear in order and the window is answered.">
  <figcaption><span class="plate-head">Figure 1 · When the clock decides the verdict</span>Every line, token and verdict is computed from the paper's rules. Row 2 records no trigger at all, and row 3 reports a violation that did not happen. Row 4 recovers both onsets by using a tick half as long as the gap between them.</figcaption>
</figure>

**How to read it.**

- The two blue step lines are the plant: P above, Q below, high while the signal is on.
- The thin vertical lines are the ticks. Under them is the record: one token per tick, a dot for nothing.
- The strip on top colours the bands around the first recorded P⊤: pre, the opener x, the window and post. Each band covers the interval in which a change reported at that tick can have happened.
- A red box marks a tick where two changes collided and one token was lost.

**Row by row.**

- **Row 1** is the reference case: two changes more than a tick apart, two tokens, the answer inside the window.
- **Row 2** is the alarm and the valve 0.4 s apart. Both changes land in the tick that ends at 2 s, and the valve's token hides the alarm's. The record holds a consequent and no antecedent.
- **Row 3** is a valve that opens for half a second between two readings. The record holds the trigger and nothing else, so when the window closes the monitor reports a violation. The paper calls this a *spurious falsifier*: an observation artifact read as a violation.
- **Row 4** is row 2 again with ticks of 0.2 s. The changes land in different ticks, both tokens survive, and the window is answered.

A crossing detector keeps one bit, the current side of the threshold, and fires on a change of side. A *touch* detector recognises a strict sampled peak at or above the confirmation threshold or a strict trough at or below the retraction threshold. It needs the neighbouring samples, so it can recognise the extremum one sample later. Crossing needs persistent state, while touch needs the extra sample. The two resource requirements are incomparable in the paper’s model. [*Touch and Crossing*, §§4–6, 9][tc]

## What the Paper Proves

*Observation-Relative Monitorability* asks when a rule evaluated on the record can stand in for one about the plant. The answer depends on the formula and on the observation model. The paper distinguishes three regimes.

- **Zero offset.** Under the paper’s zero-offset assumptions, its zero-delay formula represents the static implication.
- **Bounded error.** With a known finite error bound and the stated precedence or persistence assumptions, a sufficiently wide window gives a bounded representative. The paper’s construction uses a window of at least twice the error bound when both are measured in ticks.
- **Unbounded error.** A fixed finite deadline can no longer preserve the intended implication. The paper uses an unbounded response, which may always be answered later and has neither a finite confirming nor a finite refuting prefix over unrestricted traces. [*Observation-Relative Monitorability*, Theorem 7.11][orm]

The paper also gives a sufficient condition for carrying an ideal timing guarantee through the observation pipeline. Sample at a tick at most half the shorter of the antecedent’s duration and the gap between onsets. Use an edge-preserving detector with timing error below half a tick. Choose a window that covers the antecedent’s duration and the observation error, with at least one extra tick for quantisation. Under those conditions, a plant that meets the paper’s ideal timing hypothesis produces a satisfying record. A satisfying record can still come from a history that fails that hypothesis. [*Observation-Relative Monitorability*, Proposition 10.7 and Remark 10.8][orm]

### The same wave at two sampling phases

The classical Nyquist–Shannon theorem concerns reconstruction of a band-limited signal from ideal samples. At exactly twice a sinusoid’s frequency, the sampling phase can decide whether the samples reveal its peaks at all. Here a 1 Hz cosine is sampled at 2 Hz. Move the sampling clock by a quarter of a second and every sample is zero, although the wave still rises above the same threshold. [Shannon, 1949](https://doi.org/10.1109/JRPROC.1949.232969)

<figure class="plate">
  <img src="/assets/img/posts/science-of-monitoring/figure-sampling-phase.svg" w="576" h="653" alt="The same 1 Hz cosine and threshold at 0.8 appear in two panels. At 2 Hz the first set of samples alternates between 1 and minus 1. Shifting that clock by a quarter second gives samples of zero throughout.">
  <figcaption><span class="plate-head">One wave, two sampling phases</span>The first clock samples peaks and troughs. The shifted clock samples only the midline, below the threshold.</figcaption>
</figure>

<div id="sampling-lab" class="lab" data-lab="sampling">
  <p class="lab-title">Sampling and threshold detectors</p>
  <svg class="lab-chart" viewBox="0 0 640 240" role="img" aria-label="Sampled signals and their threshold"></svg>
  <form class="lab-form lab-sampling-controls" aria-label="Sampling controls"></form>
  <ul class="lab-status"></ul>
  <noscript><p>The sampling figure above shows fixed examples.</p></noscript>
</div>

In **Two signals**, both waves share a sampling clock. Their frequency, amplitude and phase are independent. In **Moving threshold**, the third curve moves the decision boundary. An upward crossing occurs when the signal goes from below to above that boundary. The touch detector still looks for a strict peak in the sampled signal and checks the threshold at that sample. The moving-threshold model counts are numerical estimates. Triangles and diamonds show the validations recorded by each detector.

Even when each waveform could in principle be reconstructed, a monitor that works directly from sampled event tokens can place two onsets in the same tick. The resolution needed for the alarm and valve depends on their separation, the detector’s timing error, and what the record keeps when events collide. [*Observation-Relative Monitorability*, Lemma 10.6 and Proposition 10.7][orm]

## Silence Is Not a No

The second and fourth afternoons ended in the same words: trivially true, nothing to check. They came from different worlds.

<figure class="plate plate-fig">
  <img class="fig-wide" src="/assets/img/posts/science-of-monitoring/silence-is-not-a-no-wide.svg" w="605" h="539" alt="Three timelines. In the first, P occurs, the monitor records P-confirmed, a window opens and Q answers. In the second, P never occurs. In the third, P occurs only between two ticks and is never recorded. The second and third records are identical: only a Q-confirmed token, no opener, trivially true.">
  <img class="fig-narrow" src="/assets/img/posts/science-of-monitoring/silence-is-not-a-no-narrow.svg" w="302" h="643" alt="Three timelines. In the first, P occurs, the monitor records P-confirmed, a window opens and Q answers. In the second, P never occurs. In the third, P occurs only between two ticks and is never recorded. The second and third records are identical: only a Q-confirmed token, no opener, trivially true.">
  <figcaption><span class="plate-head">Figure 2 · Silence is not a no</span>Logical vacuity is a fact about the system: P never happened. Observational miscalibration is a fact about the monitor: P happened and was never recorded. The bounded implication cannot tell them apart.</figcaption>
</figure>

The paper names the two cases. *Logical vacuity*: the antecedent never held, a property of the system. *Observational miscalibration*: the antecedent held and the monitor never saw it, a property of the monitor. When a complete record has no trigger, $$\Phi_k$$ holds for every k. That record can fit a plant whose alarm stayed quiet and a plant whose alarm the monitor missed. An independent channel that establishes that P occurred would separate the two cases for that run. [*Observation-Relative Monitorability*, §6][orm]

The lesson is short. **A missing observation is not a negative observation.** A report of “no violation” with zero recorded triggers gives no instance of an alarm answered in time. Runtime verification of distributed systems reaches the same point from another side: Basin, Klaedtke and Zălinescu give their logic a third truth value for the knowledge gaps left by lost and late messages.

## One Record, Three Stories

Silence is the extreme case. A thin record can hide more than a missing trigger: it can hide which event came first.

<figure class="plate plate-fig">
  <img class="fig-wide" src="/assets/img/posts/science-of-monitoring/one-record-three-stories-wide.svg" w="605" h="551" alt="Three timelines with ticks one second apart. In the first, P rises at 1.2 s and Q at 1.7 s. In the second, Q rises at 1.2 s and P at 1.7 s. In the third, P never rises and Q rises at 1.5 s. Each record shows only a Q-confirmed token at tick 2, with no opener and no window.">
  <img class="fig-narrow" src="/assets/img/posts/science-of-monitoring/one-record-three-stories-narrow.svg" w="302" h="654" alt="Three timelines with ticks one second apart. In the first, P rises at 1.2 s and Q at 1.7 s. In the second, Q rises at 1.2 s and P at 1.7 s. In the third, P never rises and Q rises at 1.5 s. Each record shows only a Q-confirmed token at tick 2, with no opener and no window.">
  <figcaption><span class="plate-head">Figure 3 · One record, three stories</span>Both changes fall between the readings at 1 s and 2 s, and the token priority keeps only Q's. The same record fits P before Q, Q before P, and no P at all.</figcaption>
</figure>

From such a record the monitor cannot say whether the valve answered the alarm, opened before it, or opened with no alarm at all. This illustrates the paper’s *tick-time violation*. Two plant histories can call for different conclusions while the monitor receives the same record and gives the same verdict. [*Observation-Relative Monitorability*, Definition 3.12][orm]

A richer record can settle more. In the table, there is one alarm, at most one valve pulse, and no channel delay. Each recorded onset lies between its reporting tick and the previous one.

| What the record shows | What it settles about the plant |
|---|---|
| P⊤ and Q⊤ on different ticks | the order of the onsets; their gap lies in an interval two ticks wide |
| the same, with that interval inside the bound | Q answered in time |
| the same, with the interval straddling the bound | the deadline remains unresolved |
| Q⊤ and no P⊤ | nothing about the order: P first, Q first and no P all fit |
| P⊤ and no Q⊤ | not that Q failed: it may have pulsed between two ticks, or come after the record ends |

The laboratory uses this model. An exhaustive check on 45,696 grid histories exercises the deductions in the table.

Order also matters after the opener. The paper records whether Q switched on, whether Q switched off, and whether P switched off. When all three are present, several orderings give the same three answers. For instance, “P rises, Q rises, P falls, Q falls” and “P rises, P falls, Q rises, Q falls” both contain the same four transitions. Only the first has Q arriving while P is active. The paper uses ordered signatures to track that difference. [*Observation-Relative Monitorability*, §4][orm]

## Try It

<div class="lab" data-lab="implication">
  <p class="lab-title">Try it · Temporal implication laboratory</p>
  <svg viewBox="0 0 640 286" role="img" aria-label="Interactive timeline of a bounded implication"></svg>
  <form class="lab-form" aria-label="Temporal implication controls"></form>
  <ul class="lab-status"></ul>
  <noscript><p>This laboratory needs JavaScript. Figures 1 and 3 show fixed histories.</p></noscript>
</div>

The laboratory applies the rules of this post with no channel delay. The strip on top draws the bands around the first recorded trigger, and the amber bars show where each recorded change can lie. The panel keeps three things apart: what the monitor records, what that record settles about the plant, and the plant itself.

Things to try:

- Move the valve's onset into the same tick as the alarm's: the trigger disappears and the order is no longer settled.
- Make the valve's pulse shorter than a tick and move the phase: the pulse vanishes and a violation appears.
- Let the alarm fall early: a P⊥ enters the window and the class changes.
- Shorten the tick until record and plant agree again.

## Eight Ways a Window Can Look

Fix one trigger and a window of three ticks, and ask the three questions of the last section: did Q switch on (A), did Q switch off (B), did P switch off (C)? The answers give eight observation classes.

<figure class="plate plate-fig">
  <img class="fig-wide" src="/assets/img/posts/science-of-monitoring/eight-window-classes-wide.svg" w="605" h="374" alt="Eight boxes labelled with the triples A, B, C. Where Q switches on in the window: 1 0 0 static-like, 7600 words; 1 1 0, 1 0 1 and 1 1 1 bounded-temporal, with 7200, 7200 and 2400 words. Where it does not: 0 0 0 silent window, 3200; 0 1 0 out-of-window onset, 7600; 0 0 1 late retraction, 7600; 0 1 1 complex or race, 7200.">
  <img class="fig-narrow" src="/assets/img/posts/science-of-monitoring/eight-window-classes-narrow.svg" w="302" h="581" alt="Eight boxes labelled with the triples A, B, C. Where Q switches on in the window: 1 0 0 static-like, 7600 words; 1 1 0, 1 0 1 and 1 1 1 bounded-temporal, with 7200, 7200 and 2400 words. Where it does not: 0 0 0 silent window, 3200; 0 1 0 out-of-window onset, 7600; 0 0 1 late retraction, 7600; 0 1 1 complex or race, 7200.">
  <figcaption><span class="plate-head">Figure 4 · Eight ways a window can look</span>Of the 5⁸ = 390,625 eight-tick words, 50,000 meet the catalogue’s opener and window filters. The counts per class match the paper. The names are the paper’s informal glosses.</figcaption>
</figure>

The partition is complete by construction and checked by exhaustive enumeration. What the observation model changes is which class a given afternoon lands in. A slower clock, a later phase or a shorter window moves the same plant behaviour from one class to another.

A companion paper, [*Controlling the Observation Class*][me], turns that movement into an engineering variable.

- **Choosing a monitor.** In the paper’s eight-tick catalogue, all eight monitor types tie on the diagnostic ambiguity measure. The edge-triggered types minimise opener sensitivity. The repeat-collapsing edge detector with a half-tick probe is selected using timing-error resolution as the tie-break. [*Controlling the Observation Class*, Theorem 7.4][me]
- **Tuning the clock.** A feedback loop from digital receivers estimates the sampling phase. Under the stated hypotheses and from a neighbourhood of the true phase, the estimate converges almost surely. When the emitters satisfy the underlying implication, the observations eventually reach the static-like class. The path can pass back and forth across class boundaries. [*Controlling the Observation Class*, Theorem 8.8 and Corollary 8.10][me]
- **Sizing the window.** Too short, and genuine answers arrive after the window closes. Too long, and an unrelated Q, one that would have happened anyway, lands inside it.

<figure class="plate plate-fig">
  <img class="fig-wide" src="/assets/img/posts/science-of-monitoring/window-corridor-wide.svg" w="605" h="388" alt="A line chart against window length k from 2 to 20. The OK share rises from 27 percent at k equals 2 to about 59 percent from k equals 5. Vacuous falls from 52 to 22 percent. Violated stays around 20 percent. The probability of an independent Q in the window rises from 39 to 97 percent. Shading marks premature falsification below k equals 3 and causal inflation from k equals 8.">
  <img class="fig-narrow" src="/assets/img/posts/science-of-monitoring/window-corridor-narrow.svg" w="302" h="481" alt="A line chart against window length k from 2 to 20. The OK share rises from 27 percent at k equals 2 to about 59 percent from k equals 5. Vacuous falls from 52 to 22 percent. Violated stays around 20 percent. The probability of an independent Q in the window rises from 39 to 97 percent. Shading marks premature falsification below k equals 3 and causal inflation from k equals 8.">
  <figcaption><span class="plate-head">Figure 5 · Too short, too long</span>The engineering paper's window sweep, plotted from its data table. The independent-Q curve is 1 − 0.85^(k+1): a base rate of 0.15 per tick over the k + 1 ticks of the window.</figcaption>
</figure>

An independently triggered valve opening can land inside the window. The engineering paper’s causal-coherence criterion constrains which settings the tuning loop may accept. A verdict improved by retuning still needs a physical justification for the link between alarm and valve. [*Controlling the Observation Class*][me]

## The Temporal Reading

Even with a perfect clock, some claims are out of reach of any finite record. [*The Intersection Algebra*][ia] sorts properties of infinite traces by which verdicts a finite prefix can reach: safety, where every violation is refuted by some prefix; cosafety, where every success is confirmed by one; liveness, where no prefix refutes; coliveness, where no prefix confirms. The four classes overlap.

| Claim | Formula | Class | A finite record |
|---|---|---|---|
| every alarm is answered within k ticks | G(w_p → F≤k w_q) | safety ∩ coliveness | can refute it |
| some alarm goes unanswered for k ticks | F(w_p ∧ ¬F≤k w_q) | cosafety ∩ liveness | can confirm it |
| every alarm is eventually answered | G(w_p → F w_q) | liveness ∩ coliveness | can do neither |

The bounded formula on an unrestricted record can be refuted by a missed deadline. Every finite run of answered alarms can still be followed by an unanswered one. Its classification on records is therefore fixed. An unbounded channel error changes which formula can represent the intended physical claim, leading to the unbounded response in the last row. [*Observation-Relative Monitorability*, Theorem 7.11][orm]

<figure class="plate plate-fig">
  <img class="fig-wide" src="/assets/img/posts/science-of-monitoring/finite-evidence-wide.svg" w="605" h="404" alt="A two by two grid. Columns: no prefix confirms, some prefix confirms. Rows: some prefix refutes, no prefix refutes. Refutation only: G p, which is safety and coliveness, and F p and G q, coliveness only. Both: the atom p, p or G q, p and F q, and one formula in no class. Confirmation only: F p, and G p or F q. Neither, liveness and coliveness: GF p and FG p.">
  <img class="fig-narrow" src="/assets/img/posts/science-of-monitoring/finite-evidence-narrow.svg" w="302" h="525" alt="A two by two grid. Columns: no prefix confirms, some prefix confirms. Rows: some prefix refutes, no prefix refutes. Refutation only: G p, which is safety and coliveness, and F p and G q, coliveness only. Both: the atom p, p or G q, p and F q, and one formula in no class. Confirmation only: F p, and G p or F q. Neither, liveness and coliveness: GF p and FG p.">
  <figcaption><span class="plate-head">Figure 6 · What a finite record can settle</span>Properties sorted by which verdicts some finite prefix can reach; the witnesses and their cells are the intersection algebra's. Every safety or cosafety property is monitorable, no property in liveness ∩ coliveness is, and the cells in between contain both.</figcaption>
</figure>

Earlier posts use the same map. [*Kipling's If- as Linear Temporal Logic*](/posts/kipling-if-as-ltl/) finds the poem's virtues refutable but never confirmable. [*I Believe Only What I Can Prove*](/posts/i-believe-only-what-i-can-prove/) follows an acceptance rule that waits for confirmation. [*When Is the List of Causes Complete?*](/posts/closure-of-causal-antecedents/) shows records refuting a list of causes that they can never certify. The bounded implication adds one question to that map: before asking which verdicts a record *can* reach, ask whether the record is about the plant at all.

## Reading the Picture

A wave lifts the float in the harbour. The drum draws a curve, the paper strip keeps a few marks, and the bell can sound or stay quiet. Each instrument leaves a different record of the same movement. A rule about which event came first can use only the distinctions the instrument preserves.

Back at the plant, the engineering question begins with the shortest gap the rule needs to distinguish. Then come the bounds on timestamp error, the possibility of a pulse between readings, and the number of alarms the monitor actually tested. A useful report gives the reader enough of that information to tell an unanswered alarm from one the record never saw.

## The Papers

The temporal implication paper is a preprint archived on Zenodo. The article uses the version dated 29 September 2026. Three papers supply the detector, the engineering model, and the classification of finite evidence.

- [*Touch and Crossing: Dual Primitive Modalities of Threshold Monitors*][tc], by Davide Bragetti: the two event detectors and why neither dominates. [Paper page](/research/papers/touch-and-crossing/).
- [*Controlling the Observation Class of a Runtime Monitor*][me], by Davide Bragetti, Carlo Bragetti and Giuseppe F. Italiano: monitor selection, self-tuning and the window corridor. [Paper page](/research/papers/observation-class-control/).
- [*The Intersection Algebra of Safety, Cosafety, Liveness, and Coliveness over Linear Temporal Logic*][ia], by Davide Bragetti: what finite records can settle. [Paper page](/research/papers/intersection-algebra-ltl/).

The first two companions are preprints and the third a working paper; none is a peer-reviewed publication. The scientific figures are generated from the papers’ definitions, data, or explicit examples. The scripts and checks are in the [site repository](https://github.com/l3ragio/l3ragio.github.io/tree/main/tools/figures/science-of-monitoring).

## References

- Davide Bragetti, Alessandro Bragetti, Giuseppe F. Italiano, [*Observation-Relative Monitorability of Bounded Temporal Implication*][orm], Zenodo preprint, 2026. The DOI identifies the version cited here. Full text on the [paper page](/research/papers/observation-relative-monitorability/).
- D. Basin, F. Klaedtke, E. Zălinescu. Failure-aware runtime verification of distributed systems. *FSTTCS*, LIPIcs 45, 2015. [doi:10.4230/LIPIcs.FSTTCS.2015.590](https://doi.org/10.4230/LIPIcs.FSTTCS.2015.590)
- A. Bauer, M. Leucker, C. Schallhart. Runtime verification for LTL and TLTL. *ACM TOSEM* 20(4), 2011. [doi:10.1145/2000799.2000800](https://doi.org/10.1145/2000799.2000800)
- C. A. Furia, M. Rossi. A theory of sampling for continuous-time metric temporal logic. *ACM TOCL* 12(1), 2010. [doi:10.1145/1838552.1838560](https://doi.org/10.1145/1838552.1838560)
- T. A. Henzinger, N. E. Saraç. Monitorability under assumptions. *RV*, LNCS 12399, 2020. [doi:10.1007/978-3-030-60508-7_1](https://doi.org/10.1007/978-3-030-60508-7_1)
- D. Peled, K. Havelund. Refining the safety-liveness classification of temporal properties according to monitorability. In *Models, Mindsets, Meta*, LNCS 11200, 2019. [doi:10.1007/978-3-030-22348-9_14](https://doi.org/10.1007/978-3-030-22348-9_14)
- C. E. Shannon. Communication in the presence of noise. *Proceedings of the IRE* 37(1), 1949. [doi:10.1109/JRPROC.1949.232969](https://doi.org/10.1109/JRPROC.1949.232969)

<script src="/assets/js/monitoring-labs.js" defer></script>

[orm]: https://doi.org/10.5281/zenodo.23041615
[tc]: https://doi.org/10.5281/zenodo.23041651
[me]: https://doi.org/10.5281/zenodo.23041626
[ia]: https://doi.org/10.5281/zenodo.23043255
