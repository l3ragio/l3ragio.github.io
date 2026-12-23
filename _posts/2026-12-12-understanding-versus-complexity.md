---
title: "What Comes After a Computational Frontier Falls?"
date: 2026-12-12T22:57:45+01:00
categories: [formal-methods]
tags: [complexity, epistemology, mck, ltl]
description: "A new tool can turn a computational barrier into an ordinary operation. A new language can then make problems visible that the old world had no way to ask."
math: false
image:
  path: /assets/img/posts/understanding-versus-complexity/hero.jpg
  width: 1200
  height: 630
  alt: "Horse-drawn carts follow brass tracks through an open stone gate beside a rocky inlet. A swing bridge stops short of the opposite landing."
---

> **TL;DR.** A computational barrier can fall when an agent acquires an operation that solves the problems it already knows how to pose. A successor language can turn that operation into a primitive and give the agent problems it could never have stated before. [*Understanding versus Complexity*][zenodo] asks how the first frontier disappears and under what conditions another takes shape.
{: .prompt-tip }

## The Road Through the Wall

A city spends years looking for routes through its walls. Its surveyors can check a proposed route by tracing each turn on a map. Finding one through the whole city takes work. Then they acquire an instrument that takes the map and returns a route whenever one exists. Finding a way through becomes an ordinary operation. A road is laid through the wall.

On the other side is an archipelago. Its crossings move with the tides. From the first landing you can see a connection to a middle island and another from that island to the shore. Your instrument finds a route through both. Now you have to ask whether you can make the crossings **in that order, in time**.

Take two ferry schedules. Each has exactly the same two connections on a static map, with one sailing per connection. You start at the first landing at tick 0 and need to reach the shore by tick 5.

| Schedule | First landing → middle island | Middle island → shore | Can you reach the shore by tick 5? |
|---|---|---|---|
| A | Leaves at 2, arrives at 3 | Leaves at 1, arrives at 2 | No. You miss the second ferry |
| B | Leaves at 2, arrives at 3 | Leaves at 4, arrives at 5 | Yes. You wait one tick |

The static map gives the instrument the same input both times. You can make a new map with a separate node for each place and time, and then use the old route finder on that graph. You will need the timetable and a way to build the graph at a cost you can afford. The new question has brought its own representation and resource bill.

The city and the ferries are an illustration. The paper's own examples make precise how a barrier can fall for one set of tasks and how the tasks themselves can change. [Paper, §§3, 5–6][paper]

## When the First Barrier Falls

The essay starts from P versus NP. A satisfying assignment for a Boolean formula is easy to check. You substitute the values and see whether every clause holds. Finding such an assignment is a different task. If P equals NP, polynomial-length witnesses checkable in polynomial time can also be found in polynomial time whenever they exist. That equality remains open. To see a frontier move for an agent, the paper gives the agent a specific operation and keeps track of where the work goes. [Paper, §§1, 3][paper]

The class diagram begins with familiar inclusions.

`NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXP ⊆ EXPSPACE`

In Figure 2(a), EXPSPACE is the outermost ellipse. Every language in any smaller ellipse is also in it. The paper puts one reference family and one solver at each level, then asks a different question of those six solvers. Which ones suffice to decide every language in a given class?

Call that set `Λ★` for the class `Λ`. An operator sufficient for every task in a large class is already sufficient for every task in a subclass. As the task set grows, the set of sufficient operators can only shrink. In Figure 2(c), this puts the EXPSPACE operator set in the innermost ellipse.

`NL★ ⊇ P★ ⊇ NP★ ⊇ PSPACE★ ⊇ EXP★ ⊇ EXPSPACE★`

One picture orders sets of languages. The other orders sets of operators by what they suffice for. The same EXPSPACE solver that sits at the center of the second picture suffices for every reference family, provided the agent has the reductions into it. In the example the controller computes one logarithmic-space many-one reduction, writes its query, calls the solver once, and returns the solver's decision. A reduction that exists mathematically is useful to this agent only when it holds a way to perform it.

In the log-space model the bound counts the controller's working memory. The controller has a separate write-only tape for the query. The work of solving the query sits inside the operator, and getting the operator has a cost of its own. This is how a job that once exceeded the controller's means can become a call in the next program. The class chain still describes complexity in its original models. [Figure 2 and §3, pp. 3–5][paper]

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-2-hierarchy.png" w="1120" h="1006" alt="Two nested hierarchies. EXPSPACE is outermost among language classes and innermost among the sets of sufficient operators. A held reduction lets one call to the EXPSPACE solver decide an instance in any of the six reference families.">
  <figcaption><span class="plate-head">Paper figure 2 · Two orderings of the hierarchy</span>The outer layer on the right, NL*, contains all six reference operators because each suffices for NL. The inner layer, EXPSPACE*, contains the reference operators sufficient for the broadest class shown. The nesting allows equality.</figcaption>
</figure>

Sufficiency in the right-hand picture asks what an operator could decide with the relevant reductions. **Necessity for an agent** asks what it would lose if a tool were taken away. In the paper's declared one-call policy, the only reduction the agent holds from the top reference family is the one to its own solver, `e₅`. Therefore the agent needs `e₅` to cover all six families. It can cover them once it holds `e₅` because it already holds reductions from all six to that solver. Different reductions or a policy that combines several tools can give another agent a different route. [Paper, §3 and Supplement, S71–S75][paper]

## What a Fifth Root Can Undo

The fifth root undoes `x⁵`. It solves `x⁵ = 2` in one step in a language with root extraction. Now ask for the real solution of `x⁵ + x = 3`. The left-hand side is strictly increasing and runs through every real value, so there is exactly one solution. Galois theory says that the roots of this polynomial lie outside what you can express from rational numbers using arithmetic and successive root extractions.[^quintic] The obstruction concerns exactly those operations.

Give the language one more operation. Let `B(a)` be the unique real number whose fifth power plus itself is `a`. This is a real version of the Bring radical, with the parameter written on the right. The richer language can now express the answer as `B(3)`. The same operation serves the whole family `x⁵ + x = a`. Some expressive move beyond classical radicals is necessary if we want that exact root as an expression. A Bring radical is one sufficient choice. [Bring radical][bring]

How much work does the call save? That depends on what the operation returns. As an exact expression, `B(3)` names the solution. To return a numerical approximation for rational `a`, you can bisect a bracket and check the sign of `x⁵ + x − a` at each midpoint. For `k` requested bits of absolute precision, the number of bisections is at most linear in the input bit length plus `k`, and the sign checks use rational arithmetic of polynomial bit cost. The impossibility of a classical radical expression and the cost of computing an approximation answer different questions.

This is the calculation hidden behind “one call” in the class diagram. An efficient method needs a way to translate the input, perform the new operation, and turn its output into an answer at the required precision. If we charge the call as a primitive, the bound is relative to that price. If we implement the call, the running time includes that implementation. A polynomial number of calls on polynomial-size arguments gives an end-to-end polynomial bound when each call, translation, and reconstruction also takes polynomial time.

## What the New World Asks

Call the set of tasks whose answers you can check `V` and the set of tasks you can solve `S`. The operational frontier is `V ∖ S`. It can be empty in a world where you solve everything you know how to check, even if some of the questions you can formulate have no such check. Solving every formulable task is the stronger claim.

Suppose the first frontier is empty. Keep every solver and every check the agent had, and let it gain new ones. The next frontier consists exactly of the tasks that have become checkable and are still beyond its solving means.

`V₂ ∖ S₂ = (V₂ ∖ V₁) ∖ S₂` when `V₁ ⊆ V₂`, `S₁ ⊆ S₂` and `V₁ ∖ S₁ = ∅`.

The equality is about capabilities. A successor language can change which capabilities are called for. In the stone city a crossing is a line on a map. In the archipelago it is an event with a departure and an arrival. A route is now a sequence of events that has to fit a clock. You can verify a proposed itinerary by checking its legs and their order. Finding one within your means is a fresh question. The two-ferry example shows why the old map alone cannot answer it. A new operational frontier arises if the agent has checks for such tasks and still lacks a way to solve some of them.

A new primitive can therefore be part of a world with new kinds of work. A route finder becomes one component of an itinerary planner. A scheduler might in turn become one component of a language for arranging crossings that respond to the plans people make. Each step can change what counts as an instance, an answer, and a feasible cost. The essay leaves open whether the supply of tools will keep pace with what their users learn to ask. [Paper, §§5–6][paper]

## The Budget Line

Figure 4 makes reconstitution visible with a fixed budget of three queries. In its toy history new arrays are introduced, each with a single marked cell to find. Acquiring the appropriate shortcut reduces the cost to a call and a checking query. The history is read at integer ticks, with the budget line itself counted as a pass. At tick 4 every current task is solvable within budget. At tick 5 the statement becomes false as new tasks enter. At tick 8 it holds again. Each shortcut, once held, stays available.

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-4-a-c-margin-deadlines.png" w="1120" h="1176" alt="The margin reaches the horizontal zero threshold at ticks 4 and 8 and falls below it from ticks 5 to 7. A two-tick recovery window closes at tick 7 and is missed. A three-tick window closes at tick 8 and is met.">
  <figcaption><span class="plate-head">Paper figure 4(a, c) · The same recovery meets one deadline</span>The vertical axis shows the fixed budget of three queries minus the worst cost. The statement holds at or above the zero threshold. The dots give the exact values at the ticks. The squares show what the slower observer samples.</figcaption>
</figure>

| Claim about that failure | What the record shows |
|---|---|
| Recovery within two ticks | The window closes at tick 7 with the statement still false |
| Recovery within three ticks | The statement holds again at tick 8, the last allowed tick |

The recovery at tick 8 meets the second deadline. The first deadline has already been missed. An observer sampling only at ticks 3, 9 and 15 sees the statement hold each time and misses the gaps between samples. A record of met deadlines cannot settle whether every future failure will recover on time when the continuations are unrestricted. A proof about the dynamics would supply evidence of a different kind. [Figure 4(a–c) and §5, pp. 7–8][paper]

[Try the sampling schedule and both deadlines in the laboratory.](#frontier-lab)

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-4-b-three-futures.png" w="1120" h="846" alt="One observed line branches into three possible futures. One stays above the shared fixed threshold, one keeps crossing it, and one stays below it.">
  <figcaption><span class="plate-head">Paper figure 4(b) · Three continuations of one record</span>The three schematic paths extend the same observed past and are read against the same fixed threshold. The statement holds at or above that line.</figcaption>
</figure>

## When the Difficulty Changes Kind

The old difficulty can give way to a different question about what the new instrument makes possible. In Figure 4(d), an agent acquires a solver it can call for all six reference families through reductions it already holds. In MCK terms the solver is opaque to the agent, `C`, and serves as an operator, `K`. The agent lacks a certificate of understanding for it, `M`. One acquisition closes the declared gap in reach and opens a gap in understanding. Later the agent gets an account of the solver. These gaps have separate histories, even when they arise from the same event. [Figures 1 and 4(d), pp. 2, 7–8][paper]

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-1-opacity.png" w="1120" h="1132" alt="On the left, orange regions R2 and R6 lie in opacity C outside understanding M. On the right, C lies entirely inside M. Opacity survives in the teal overlap. The lower rows show four admissible paths into the overlap.">
  <figcaption><span class="plate-head">Paper figure 1 · What absorption changes</span>Absorption empties the part of C outside M. The overlap still contains artifacts that the agent understands in part. The arrows show admissible region changes. The paper also defines assimilation from R2 to R1, which removes opacity.</figcaption>
</figure>

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-4-d-reach-absorption.png" w="1120" h="1370" alt="Three step timelines each have a fixed dashed truth threshold. The six families become reachable at tick 3 and the new solver is understood from tick 6. Absorption holds again at tick 6, fails at tick 9 and returns at tick 12.">
  <figcaption><span class="plate-head">Paper figure 4(d) · Reach and understanding follow different timelines</span>Each dashed line separates the high and low levels of its own statement. At tick 3 the new solver closes the operational gap and opens the epistemic one. The artifact encountered at tick 9 is outside the task catalogue. At tick 12 it leaves the open region.</figcaption>
</figure>

Figure 3 offers another world. A camera and a generator can deliver the same picture of a house. Once the file can be produced both ways, you can get excellent at making the picture and still be unable to determine from that file which process made it. Finding a seed shows that a generator *could* have made the picture. The provenance question asks which history produced this copy. Like the ferry timetable, it needs information that the old representation can leave out. [Figure 3, p. 6][paper]

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-3-origins.png" w="1120" h="1408" alt="Three panels show a house drawn by hand, photographed from the scene, and represented by a shared image that can come from camera capture or generation.">
  <figcaption><span class="plate-head">Paper figure 3 · One image can have two origins</span>A camera records light from the scene. When a generator can produce the same image, evidence of capture has to come from beyond the image itself.</figcaption>
</figure>

## When Understanding Moves the Frontier

Figure 4 counts a shortcut once the agent holds it. How might understanding give the agent such a shortcut? Go back to the marked cells. This time the arrays arrive in several formats. Each has exactly one mark. Suppose the agent works out how a format is generated and proves that a certain block always comes out blank. It can turn that proof into a reusable rule. Given the format, the rule tells it which cells it can skip before it reads any of them.

At ticks 1 and 5, there are seven cells. With only the one-mark promise, the worst case takes six queries. After six empty cells, the seventh must hold the mark. The rule skips four cells in the first format and one in the second. That leaves three candidates at tick 1 and six at tick 5. The worst costs are two queries and five respectively. The same three-query budget covers the first case.

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-understanding-frontier.png" w="1120" h="1280" alt="At ticks 1 and 5, the baseline cost is six queries. The derived rules cut it to two at tick 1 and five at tick 5. A fixed three-query budget covers ticks 1, 2 and 3. In the upper panel, the same test is expressed as a moving frontier of three plus the queries saved.">
  <figcaption><span class="plate-head">An extension to paper figure 4 · When the available primitives change</span>Below, the cost with the available rules is tested against three queries. Above, the same comparison is made in baseline queries. The frontier for the current format is three plus the number saved. The curves join the exact values at the marked ticks.</figcaption>
</figure>

What makes the frontier rise and fall here is the sequence of formats. The agent can keep every rule it learns. As the formats recur, different rules apply, and some let it skip more cells than others. The cycle in the picture is a choice of schedule. The accounting starts with the rules already proved and implemented, and counts only probes of the array.

This gives the analogy with radicals a second use. A structural insight can yield an operation an agent can use again, as the proof about the blank block yields a rule for every array of that format. Whether such an operation opens a larger family of problems depends on where it applies and what it costs to use.


## Try It: Sample the Frontier

Read the same history with two clocks. Start with one sample per cycle at ticks 3, 9 and 15, then move the offset from 3 to 5. The first clock confirms “every sampled tick is within budget.” The second falsifies that statement. To confirm a claim about every tick, the observer needs evidence about the ticks between readings, too. Now sample every tick and compare recovery windows of two and three ticks. The recovery at tick 8 meets the second deadline exactly.

In **Available primitives**, turn the certified rules off and on. Both plots give the same feasibility verdict at each tick. The upper frontier moves with the queries the applicable rule saves. The lower plot keeps the actual budget at three. In **Reach & understanding**, compare ticks 3 and 6 to see the gain in reach and the later recovery in understanding.

An observed counterexample can falsify an “every tick” statement. Confirming it on a finite interval requires observing the whole interval under the lab's evidence rule. A single observed witness can confirm an “at least once” statement. Figure 4(b) goes further and asks about unrestricted futures. There, an unobserved future may still change the verdict. The lab tests finite histories like those in [*The Science of Monitoring*]({{ '/posts/science-of-monitoring/' | relative_url }}).

{% include frontier-lab.html %}

## Reading the Picture

In the city a brass-inlaid road runs through an open gate. People are already using it. Beyond the gate the road reaches a landing, where the bridges turn with the tide. You can see the next bank, and you can see that the bridge will reach it. The question is whether it will be there when you need to cross.

## When a Proof Becomes a Tool

On 20 November 2026, Levent Alpöge announced proofs of the Riemann hypothesis and its generalization to Dirichlet L-functions, found with Claude. Lean FRO and Mathlib verified the formal statement and proof of the Riemann hypothesis. The Clay Mathematics Institute's December update drew attention to the work still involved in understanding the argument. By 11 December, Michael Rubinstein's working outline of the shortened proof was explaining how its main steps fit together. Finding a proof, checking it, and learning how to reuse it are three achievements. [Alpöge's note][alpoge-rh] · [Lean and Mathlib verification][lean-rh] · [Clay update][clay-rh] · [Rubinstein's outline][rubinstein-rh]

On 7 December, Alpöge announced further results with a collaborator and Claude, and mentioned a candidate notion of absolute shtuki in arithmetic geometry. The public Lean archive gives the theorem statements. The candidate definition does not appear there. [December 7 report][december-announcement] · [Analysis of the Lean archive][december-archive]

On 12 December, OpenAI released a separate set of preprints that develops a geometry of tensors first used to study algorithmic complexity into a tool for arithmetic. Related manuscripts use that approach for claims about the extended Riemann hypothesis for Dedekind zeta functions and about Diophantine problems such as abc and Vojta. The release includes Lean artifacts with stated scopes. The scope of the common method documented here is a set of arithmetic results. The Millennium Prize Problems have their own individual status at Clay. [December 12 preprints][tensor-release] · [Lean scope for the extended hypothesis][tensor-lean] · [Clay problem list][clay-list]

Suppose a structure found this way gives us a reusable operation. To ask about polynomial time, we would need to say what grows with the input, how to translate instances into that structure, and what it costs to produce and use an answer. One checked proof settles a particular statement. An operation that works uniformly within a budget would change what an agent could do on the next family of problems. That is the sense in which a mathematical discovery could become a new primitive.

## One Reading of Mine

When an agent can solve a whole benchmark, I want to know what I can build with that ability. A solver that used to be the object of the evaluation can become an instrument for the next one. That makes it possible to ask about sequences, interactions, and settings that the old benchmark could never describe. Whether any of these become a new barrier depends on the means we have when we get there.

In the [note on causal antecedents][closure], the question was what the old record left out. Here I would ask what the achievement lets us put in. Once you can get through the gate, you can go far enough to learn why the tide matters.

## Provenance

*Understanding versus Complexity: On the Disappearance, Inversion and Reconstitution of Computational Frontiers* is a preprint by Davide Bragetti. The illustrations above adapt the figures from version 1.1. Version 1.2, dated 13 December 2026, adds Figure 5 and a worked example in Supplement ?11 about compiling a certified structural guarantee into a rule. The Zenodo record includes the technical supplement with proofs, countermodels and finite checks. The essay names the people whose feedback and companion work it drew on in its acknowledgements. [Zenodo v1.2][zenodo] · [alphaXiv][alphaxiv] · [Paper page][landing]

[zenodo]: https://doi.org/10.5281/zenodo.25158527
[alphaxiv]: https://www.alphaxiv.org/abs/2611.understanding-complexity-computational-frontiers
[landing]: /research/papers/understanding-versus-complexity/
[paper]: /research/papers/understanding-versus-complexity/paper.pdf
[closure]: /posts/closure-of-causal-antecedents/
[bring]: https://kurser.math.su.se/pluginfile.php/16103/mod_folder/content/0/2020/2020_K47_report.pdf#page=29
[dedekind]: https://kconrad.math.uconn.edu/blurbs/gradnumthy/galois-Q-factor-mod-p.pdf
[galois]: https://www.math.ucla.edu/~sharifi/notes/algebra-ch10.html
[alpoge-rh]: https://alpo.ge/remark.pdf
[lean-rh]: https://leanprover-community.github.io/blog/posts/riemann-hypothesis/
[clay-rh]: https://www.claymath.org/news/millennium-prize-problems-update/
[rubinstein-rh]: https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/
[december-announcement]: https://www.quantamagazine.org/the-ai-avalanche-continues-to-sweep-over-math-20261211/
[december-archive]: https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf
[tensor-release]: https://github.com/openai/math/blob/main/history.md#december-12-2026
[tensor-lean]: https://github.com/openai/math/blob/main/lean/docs/384.md
[clay-list]: https://www.claymath.org/millennium-problems/

[^quintic]: Put `f = x⁵ + x − 3`. Modulo 7, its greatest common divisors with `x⁷ − x` and `x⁴⁹ − x` are both 1, so it has no factor of degree 1 or 2 and is irreducible. Modulo 2 it factors as `(x² + x + 1)(x³ + x² + 1)`, with both factors irreducible. Dedekind's cycle-type theorem gives a 5-cycle from the first factorization and a disjoint 2-cycle and 3-cycle from the second. Cubing the latter gives a transposition. A 5-cycle and any transposition generate `S₅`, which is not solvable. Since `f` is irreducible, even one radical root would place the splitting field in a solvable extension after adjoining the needed roots of unity and taking a normal closure. [Dedekind's theorem][dedekind] · [Galois theory and radicals][galois]
