---
title: "Two Facts Beyond the Verdict"
date: 2026-11-29T19:00:00+01:00
categories: [formal-methods]
tags: [runtime-verification, ltl, epistemology, mck]
description: "A maintenance log reads 3/4: a date, a ratio, a part code, a routine or a loop. Five rules for accepting such a message decide differently, verdicts alone cannot apply three of them, and what finite evidence can settle depends on what the verifier lets change. A short tour of Verification Policies under Semantic Decoding in MCK."
math: false
image:
  path: /assets/img/heroes/two-facts-beyond-the-verdict.jpg
  alt: "An old bearded scribe holds up a clay tablet inscribed 3/4 above a busy hill town. Five threads of light run from it to a calendar wheel on a civic building, a balance scale on a market stall, a gear on a craftsman's workbench, clockwork people strolling down the avenue, and an aqueduct that curls into a spiral. On the table in front, a ledger of ticks and crosses and two wax seals."
---

> **TL;DR.** A message with several admissible readings can be accepted by different rules, and on the same readings they decide differently. Three of the five rules studied here ask *where* a reading ends in the verifier's classification, not only whether it is supported, so a log of verdicts cannot apply them: exactly two further facts are needed. And whether a finite history settles that a rule always, or eventually, accepts depends on which changes the verifier admits. [*Verification Policies under Semantic Decoding in MCK*](https://www.alphaxiv.org/abs/2611.verification-policies-semantic-decoding-mck), by Davide Bragetti and Silvio Micali, is archived on Zenodo ([all versions](https://doi.org/10.5281/zenodo.24470586); [version 1.1](https://doi.org/10.5281/zenodo.25245284)); an earlier edition is on alphaXiv. This post is a short tour of it.
{: .prompt-tip }

## The Entry 3/4

A maintenance record carries the entry `3/4`. The paper's running example gives it five readings:

| Reading | Ends at | Verdict |
|---|---|---|
| date: inspected on 3 April | a statement it understands | supported by its log |
| ratio: 3 of 4 valves passed | a statement it understands | contradicted by its log |
| part code | a catalogue entry it cannot interpret | none |
| test 3 of series 4 | a routine it understands and runs | supported |
| cross-reference to `4/3` | never ends: `4/3` points back | none, it diverges |

Should the entry be accepted? The paper's answer is that it depends on the rule, and it studies five:

| Rule | Accept when | On all five |
|---|---|---|
| **A** | every reading ends at a supported statement | ✗ only the date |
| **B** | some reading does | ✓ the date |
| **C** | no reading ends at inert opacity | ✗ the part code |
| **E** | some reading is supported, anywhere | ✓ date, routine |
| **N** | no reading is contradicted | ✗ the ratio |

A, B and C look at where a reading ends, and a statement here means one the verifier understands; E and N look only at verdicts. E and N are the familiar shapes: "some interpretation is fine" and "no interpretation is wrong". Deciding by some, or by all, admissible interpretations is classical: credulous and sceptical acceptance in abstract argumentation, supervaluation's truth on every admissible precisification. E and N are rules of that kind, and the paper claims nothing new for them. A, B and C are the rules it proposes. They are *typed by regions*: they care whether the supported item is a statement or a procedure, and whether a reading left without a verdict ended at inert opacity.

## What the Verifier Sees

The regions come from MCK, an observer-relative classification of artifacts by three predicates: integrated meaning `M`, residual opacity `C` and function `K` (operator character). Their combinations give seven regions. A reading can end in four of them:

- R<sub>1</sub>: understood, no residue, not operational. The date, the ratio.
- R<sub>2</sub>: inert and opaque. The catalogue entry.
- R<sub>5</sub>: understood and operational. The routine.
- R<sub>6</sub>: an opaque operator.

A region is not a truth value. It records how this verifier classifies an artifact. R<sub>1</sub> and R<sub>5</sub> differ by operator character alone, not as true and false.

Readings are walks in a *decoding graph*. The entry is a symbol; its edges lead to other symbols or to referents, and an edge may be labelled by a *decoder*, an artifact the verifier must hold to take it. An edge whose decoder it does not hold is *latent*: that reading is not available and contributes nothing. A maximal walk either *completes* at a referent, with that referent's region and verdict, *stalls* at a symbol with no usable edge, or *diverges*. The *profile* of the entry is the set of these outcomes.

![The running example. Three overlapping circles labelled M, C and K divide the plane into seven regions, R1 to R7. The entry m, a small square, sits in R4, the region of symbols, partly understood and partly opaque. A solid arrow labelled f goes from m to t-plus, a referent in R1 that the verifier evaluates positively: the date. A second solid arrow goes from m to o, a dashed circle in R2: the part code, reached but not evaluable. A dashed arrow labelled g goes from m to n-minus, a black referent in R1 evaluated negatively: the ratio, which the verifier cannot reach because it does not hold the decoder g. The decoder f sits in R5, held by the verifier; the decoder g sits in a dotted area of R3 that only an external witness, not the verifier, classifies. A legend on the right repeats each symbol's meaning.](/assets/img/posts/two-facts-beyond-the-verdict/fig1-regions-running-example.svg){: w="848" h="324" }
_Figure 1 of the paper, the entry in its present state. Two readings are available: the date and the part code. The ratio is latent, behind a decoder the verifier does not hold. Reproduced from the paper under CC BY 4.0._

In this present state, A and C reject (the part code is opaque) while B, E and N accept. The ratio, which would make N reject, plays no part until the verifier holds `g`.

The verdicts are the verifier's own evaluation, with no soundness assumed. A second example shows that regions are not truth values either: "`x² = 2` has a solution" is contradicted over the integers, supported over the reals, a supported routine as Newton's iteration, and opaque over the 7-adic numbers for a verifier that has not integrated them. Yet the 7-adic reading is true (`3² ≡ 2 mod 7`, and the root lifts by Hensel's lemma). R<sub>2</sub> is no more falsity than R<sub>1</sub> is truth.

## Same Readings, Different Decisions

Each row below is one state of the example, named by the readings available in it.

| Readings available | A | B | C | E | N |
|---|---|---|---|---|---|
| all five | ✗ | ✓ | ✗ | ✓ | ✗ |
| date | ✓ | ✓ | ✓ | ✓ | ✓ |
| date, part code (present state) | ✗ | ✓ | ✗ | ✓ | ✓ |
| routine | ✗ | ✗ | ✓ | ✓ | ✓ |
| part code | ✗ | ✗ | ✗ | ✗ | ✓ |
| ratio | ✗ | ✗ | ✓ | ✗ | ✗ |
| date, loop | ✗ | ✓ | ✓ | ✓ | ✓ |

_Table 1 of the paper, with ✓ for accept and ✗ for reject._

The paper's Proposition 4 reads the table: A implies B, C, E and N, B implies E, and no other implication holds among the five. The row "routine" separates B from E: the only reading ends at a supported procedure, so E accepts and B rejects. B asks for a supported *statement*. The rows "part code" and "ratio" show C and N independent, each rejecting where the other accepts.

## Two Facts Beyond the Verdict

Here is the paper's central question about information. Suppose the verifier keeps, for each reading, only its status: supported (`+`), contradicted (`−`), pending (`◦`, a stall or an unevaluated referent) or divergent (`∞`). Call that set the *verdict profile*. Is it enough?

For E and N, yes: they are functions of it. For A, B and C, no. The rows "date" and "routine" have the same verdict profile, `{+}`, and A and B decide them differently. An opaque catalogue entry and a stalled walk are both `◦`, and C tells them apart.

Theorem 5 says exactly what has to be added. Group the ten possible outcomes into classes such that every rule of a family depends only on which classes the profile meets; the theorem identifies the coarsest such grouping, of which every other is a refinement.

- For A, B and C the classes are three: *positive in R<sub>1</sub>*, *opaque in R<sub>2</sub>*, and *everything else*.
- For A, B, C together with every rule on verdict profiles, the classes are six: +<sub>1</sub> (positive in R<sub>1</sub>), +<sub>5</sub> (positive in R<sub>5</sub>), `−`, ◦<sub>2</sub> (opaque in R<sub>2</sub>), other pending, `∞`.

So beyond the verdicts a verifier must keep two regional facts, and needs no others: whether a positive verdict sits in R<sub>1</sub> rather than at a procedure, and whether a pending reading ended at inert opacity rather than elsewhere.

Two limits on that statement. The passage to the coarsest partition that preserves given observations is a standard construction, as in Paige and Tarjan's relational coarsest partition problem and in complete abstract interpretation; what is new is its application to region-typed rules. And the six classes are enough to *decide* the rules in one state, not to predict what a state can still become: an unevaluated statement in R<sub>1</sub> and an opaque operator share a class, yet only the first can still lead to A when the verifier may only add readings and verdicts.

## When Can a Finite History Settle It?

Both regional facts can change. The paper admits five operations on a decoding graph: *expansion* (a new edge, or a decoder that comes to be held), *evaluation* (a first verdict), a *K-toggle* (a referent gains or loses operator character and keeps its verdict), *integration* (an opaque referent becomes understood, with no verdict yet) and *revision* (a verdict reversed or withdrawn). Theorem 6 lists exactly which decisions one step of each can reverse. The regional moves can reverse each of A, B and C in either direction while every verdict stays, and with it E and N: toggle the date from a statement to a routine and B is lost, while no verdict has changed.

A rule concerns one state. A claim like "the entry is always acceptable under P", written `GP`, or "eventually acceptable", `FP`, concerns an unending history of states. Which finite histories settle such a claim? The paper's answer runs through *locked states*: states from which no admitted sequence of operations can reverse the decision. One state where P fails refutes `GP`. Because the verifier may always idle, a history confirms `GP` exactly when P has held throughout and its last state is P-locked. Theorem 7 lists the locked states for each rule in three regimes: (I) expansion and evaluation, (II) these and the regional moves, (III) these and revision. It assumes *expansion in full*: the verifier can always gain a fresh reading that ends in any region. It also assumes that every operation is available wherever it applies, and no fairness.

![Four circles in the Peled and Havelund arrangement, labelled safety (Sf), cosafety (coSf), liveness (Lv) and coliveness (coLv); opposite circles only touch. The ten claims "always P" and "eventually P" for the five rules are written in the cells, with superscripts naming the regimes in which a claim lies there. In safety and coliveness: GA, GC, GN, GB in regimes II and III, GE in regime III. In safety and cosafety: GE in regimes I and II, GB in regime I, FC in regime I, FN in regimes I and II. In cosafety and liveness: FB, FE, FN in regime III, FC in regimes II and III. In cosafety alone: FA. Grey examples outside the ten claims fill other cells: GFE in regime III in liveness and coliveness, and three composite claims in safety, liveness and coliveness alone. A legend on the right explains the regimes and marks.](/assets/img/posts/two-facts-beyond-the-verdict/fig2-temporal-evidence-classes.svg){: w="926" h="596" }
_Figure 2 of the paper: where each claim sits in the algebra of safety, cosafety, liveness and coliveness, relative to the histories each regime allows. Reproduced from the paper under CC BY 4.0._

Reading the figure:

- **`GN`, "no reading is ever contradicted"**: one contradicted reading refutes it, and no finite history confirms it, in every regime (safety and coliveness).
- **`FE`, "some reading is eventually supported"**: one supported reading confirms it, and nothing refutes it (cosafety and liveness), in every regime. A later withdrawal cannot undo "eventually": the state where E held has already happened.
- **Regime I**: four claims, `GB`, `GE`, `FC` and `FN`, can be both confirmed and refuted by a finite history. Admitting more operations moves each of them out, and these are the only changes among the thirty placements. With regional moves, no history confirms `GB` (the date may become a routine) and none refutes `FC` (the catalogue entry may be integrated), though neither move touches a verdict. With revision, no history confirms `GE` and none refutes `FN`.

The claim did not change between regimes. What changed is the set of histories the verifier admits as possible, and with it what a finite record can settle. The paper makes the same point with arithmetic: no run of passing instances confirms "every instance passes", but once a proof has been checked, with a sound system, a faithful formal statement and a correct instance checker, only the history without failures remains possible.

No finite history confirms `GA`, `GC` or `GN` in any regime. Part of the reason is a closure assumption: that the readings on which a rule decided are all the readings. As with the [closure of causal antecedents](/posts/closure-of-causal-antecedents/), records can refute it but cannot establish it on their own.

## What the Paper Does Not Say

- It characterises possible rules for a verifier. It does not claim that any agent or system uses them.
- Verdicts are the verifier's own, with no soundness assumed, and acceptance asserts no truth.
- The five operations are admitted, not shown to occur. Histories carry no probabilities and no fairness: no operation is bound to happen.
- On language models, softmax alone is neither a truth predicate nor a proof checker. Given positive weights and Boolean values from a separate evaluation, a weighted sum gives an existential or a universal rule over *that fixed list* of candidates. Nothing shows the list contains every admissible interpretation, and none of these mechanisms assigns MCK regions.
- Whether a mechanism that generates decoders would extend a stalled reading with probability one is named as an open direction. Nothing about it is proved.
- Lean 4 statements of Proposition 4 and Theorems 5 to 7 are proved and checked; Tables 1 and 3, the composite entries of Figure 2 and the paper's Sections 3 and 6 are outside the formalisation. The Zenodo record adds that the correspondence between the Lean statements and the paper was reviewed by automated reviewers, with no independent human review.

## Where It Sits

The regions and their predicates come from [*Meaning, Opacity, and Function*](/research/papers/meaning-opacity-function/), which classifies artifacts relative to an observer. The denotation graph, assimilation and the discovery predicate come from [*MCK Region Transitions*](/research/papers/mck-region-transitions/), which treats the graph as static; decoder labels and verdicts are added here, and expansion, evaluation and revision are assumptions of this paper. The temporal classes and their algebra are those of [*The Intersection Algebra of Safety, Cosafety, Liveness, and Coliveness*](/research/papers/intersection-algebra-ltl/), the vocabulary of the [earlier post](/posts/i-believe-only-what-i-can-prove/) on what a finite record can confirm, read here relative to the histories of each regime. Relative safety and liveness are those of Ultes-Nitsche and Wolper, who credit earlier work; safety and cosafety under an assumption are also those of Henzinger and Saraç; cosafety and coliveness are the duals.

## Provenance and References

Version 1.1, deposited on Zenodo on 15 December 2026 under CC BY 4.0; version 1.0 appeared on 23 November 2026, and version 1.1 changes only its authorship. Authors: Davide Bragetti, Silvio Micali. The paper thanks Cas Cremers, whose insights were extremely influential in the development of the work, and Carmelo Asaro and Giuseppe F. Italiano for suggestions that led to the paragraph on generative decoding; the Zenodo record lists the three of them as contributors, not authors. The paper states that Claude Code drafted the text, proofs, checks and figures under the first author's direction, that ChatGPT helped prepare the review instructions, that the first author proposed the policies, and that all authors are responsible for the work. A [technical supplement](https://doi.org/10.5281/zenodo.25245285) holds the extended version with complete proofs, the Python model and its data, and the Lean formalisation. The figures above are reproduced from the paper.

- Davide Bragetti, Silvio Micali, *Verification Policies under Semantic Decoding in MCK*, Zenodo, version 1.1, 2026: [doi:10.5281/zenodo.25245284](https://doi.org/10.5281/zenodo.25245284); all versions: [doi:10.5281/zenodo.24470586](https://doi.org/10.5281/zenodo.24470586). Technical supplement: [doi:10.5281/zenodo.25245285](https://doi.org/10.5281/zenodo.25245285). Earlier edition on [alphaXiv](https://www.alphaxiv.org/abs/2611.verification-policies-semantic-decoding-mck).
- Davide Bragetti, Carmelo Asaro, Giuseppe F. Italiano, [*Meaning, Opacity, and Function: An Observer-Relative Classification of Artifacts*](https://doi.org/10.5281/zenodo.21772772), Zenodo, 2026.
- Davide Bragetti, Edoardo Palumbo, Carmelo Asaro, Giuseppe F. Italiano, [*MCK Region Transitions: Restricted Realization Mechanisms and Their Limits*](https://doi.org/10.5281/zenodo.22017442), Zenodo, 2026.
- Davide Bragetti, [*The Intersection Algebra of Safety, Cosafety, Liveness, and Coliveness over Linear Temporal Logic*](https://doi.org/10.5281/zenodo.20155195), Zenodo, 2026.
- Davide Bragetti, [*On the Closure of Causal Antecedents*](https://doi.org/10.5281/zenodo.24217158), Zenodo, 2026.
- From the paper's references: Dung, *On the acceptability of arguments*, Artificial Intelligence 77(2), 1995. Baroni, Caminada and Giacomin, *An introduction to argumentation semantics*, Knowledge Engineering Review 26(4), 2011. Raffman and Hyde, *Sorites paradox*, Stanford Encyclopedia of Philosophy, 2025 (on supervaluation). Paige and Tarjan, *Three partition refinement algorithms*, SIAM Journal on Computing 16(6), 1987. Giacobazzi, Ranzato and Scozzari, *Making abstract interpretations complete*, Journal of the ACM 47(2), 2000. Peled and Havelund, *Refining the safety-liveness classification of temporal properties according to monitorability*, LNCS 11200, 2019. Ultes-Nitsche and Wolper, *Checking properties within fairness and behavior abstractions*, arXiv:cs/0101017, 2001. Henzinger and Saraç, *Monitorability under assumptions*, RV 2020, LNCS 12399.
