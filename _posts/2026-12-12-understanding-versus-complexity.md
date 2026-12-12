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
  <figcaption><span class="plate-head">Paper figure 2 · Two orderings of the hierarchy</span>The star marks a set of sufficient reference operators. Moving to a larger task class strengthens the sufficiency requirement, so the operator sets nest in the opposite order. The nesting allows equality.</figcaption>
</figure>

## What the New World Asks

Call the set of tasks whose answers you can check `V` and the set of tasks you can solve `S`. The operational frontier is `V ∖ S`. It can be empty in a world where you solve everything you know how to check, even if some of the questions you can formulate have no such check. Solving every formulable task is the stronger claim.

Suppose the first frontier is empty. Keep every solver and every check the agent had, and let it gain new ones. The next frontier consists exactly of the tasks that have become checkable and are still beyond its solving means.

`V₂ ∖ S₂ = (V₂ ∖ V₁) ∖ S₂` when `V₁ ⊆ V₂`, `S₁ ⊆ S₂` and `V₁ ∖ S₁ = ∅`.

The equality is about capabilities. A successor language can change which capabilities are called for. In the stone city a crossing is a line on a map. In the archipelago it is an event with a departure and an arrival. A route is now a sequence of events that has to fit a clock. You can verify a proposed itinerary by checking its legs and their order. Finding one within your means is a fresh question. The two-ferry example shows why the old map alone cannot answer it. A new operational frontier arises if the agent has checks for such tasks and still lacks a way to solve some of them.

A new primitive can therefore be part of a world with new kinds of work. A route finder becomes one component of an itinerary planner. A scheduler might in turn become one component of a language for arranging crossings that respond to the plans people make. Each step can change what counts as an instance, an answer, and a feasible cost. The essay leaves open whether the supply of tools will keep pace with what their users learn to ask. [Paper, §§5–6][paper]

## The Budget Line

Figure 4 makes reconstitution visible with a fixed budget of three queries. In its toy history new arrays are introduced, each with a single marked cell to find. Acquiring the appropriate shortcut reduces the cost to a call and a checking query. The history is read at integer ticks, with the budget line itself counted as a pass. At tick 4 every current task is solvable within budget. At tick 5 the statement becomes false as new tasks enter. At tick 8 it holds again. Each shortcut, once held, stays available.

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-4-a-c-margin-deadlines.png" w="1120" h="1176" alt="The margin is zero at ticks 4 and 8 and drops below zero from ticks 5 to 7. A two-tick recovery window closes at tick 7 and is missed. A three-tick window closes at tick 8 and is met.">
  <figcaption><span class="plate-head">Paper figure 4(a, c) · The same recovery meets one deadline</span>At a margin of zero the statement holds. The dots give the exact values at the ticks. The squares show what the slower observer samples.</figcaption>
</figure>

| Claim about that failure | What the record shows |
|---|---|
| Recovery within two ticks | The window closes at tick 7 with the statement still false |
| Recovery within three ticks | The statement holds again at tick 8, the last allowed tick |

The recovery at tick 8 meets the second deadline. The first deadline has already been missed. An observer sampling only at ticks 3, 9 and 15 sees the statement hold each time and misses the gaps between samples. A record of met deadlines cannot settle whether every future failure will recover on time when the continuations are unrestricted. A proof about the dynamics would supply evidence of a different kind. [Figure 4(a–c) and §5, pp. 7–8][paper]

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-4-b-three-futures.png" w="1120" h="846" alt="One observed line branches into three possible futures. One stays above the threshold, one keeps crossing it, and one stays below it.">
  <figcaption><span class="plate-head">Paper figure 4(b) · Three continuations of one record</span>The dashed paths are schematic. Each extends the same observed past, so the record alone leaves all three futures open.</figcaption>
</figure>

## When the Difficulty Changes Kind

The old difficulty can give way to a different question about what the new instrument makes possible. In Figure 4(d), an agent acquires a solver it can call for all six reference families through reductions it already holds. In MCK terms the solver is opaque to the agent, `C`, and serves as an operator, `K`. The agent lacks a certificate of understanding for it, `M`. One acquisition closes the declared gap in reach and opens a gap in understanding. Later the agent gets an account of the solver. These gaps have separate histories, even when they arise from the same event. [Figures 1 and 4(d), pp. 2, 7–8][paper]

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-1-opacity.png" w="1120" h="1132" alt="On the left, orange regions R2 and R6 lie in opacity C outside understanding M. On the right, C lies entirely inside M. Opacity survives in the teal overlap. The lower rows show four admissible paths into the overlap.">
  <figcaption><span class="plate-head">Paper figure 1 · What absorption changes</span>Absorption empties the part of C outside M. The overlap still contains artifacts that the agent understands in part. The arrows show admissible region changes. The paper also defines assimilation from R2 to R1, which removes opacity.</figcaption>
</figure>

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-4-d-reach-absorption.png" w="1120" h="1370" alt="Three step timelines show the six families becoming reachable at tick 3, the new solver understood from tick 6, and absorption holding again at tick 6, failing at tick 9 and returning at tick 12.">
  <figcaption><span class="plate-head">Paper figure 4(d) · Reach and understanding follow different timelines</span>At tick 3 the new solver closes the operational gap and opens the epistemic one. The artifact encountered at tick 9 is outside the task catalogue. At tick 12 it leaves the open region.</figcaption>
</figure>

Figure 3 offers another world. A camera and a generator can deliver the same picture of a house. Once the file can be produced both ways, you can get excellent at making the picture and still be unable to determine from that file which process made it. Finding a seed shows that a generator *could* have made the picture. The provenance question asks which history produced this copy. Like the ferry timetable, it needs information that the old representation can leave out. [Figure 3, p. 6][paper]

<figure class="plate">
  <img src="/assets/img/posts/understanding-versus-complexity/figure-3-origins.png" w="1120" h="1408" alt="Three panels show a house drawn by hand, photographed from the scene, and represented by a shared image that can come from camera capture or generation.">
  <figcaption><span class="plate-head">Paper figure 3 · One image can have two origins</span>A camera records light from the scene. When a generator can produce the same image, evidence of capture has to come from beyond the image itself.</figcaption>
</figure>

## Reading the Picture

In the city a brass-inlaid road runs through an open gate. People are already using it. Beyond the gate the road reaches a landing, where the bridges turn with the tide. You can see the next bank, and you can see that the bridge will reach it. The question is whether it will be there when you need to cross.

## One Reading of Mine

When an agent can solve a whole benchmark, I want to know what I can build with that ability. A solver that used to be the object of the evaluation can become an instrument for the next one. That makes it possible to ask about sequences, interactions, and settings that the old benchmark could never describe. Whether any of these become a new barrier depends on the means we have when we get there.

In the [note on causal antecedents][closure], the question was what the old record left out. Here I would ask what the achievement lets us put in. Once you can get through the gate, you can go far enough to learn why the tide matters.

## Provenance

*Understanding versus Complexity: On the Disappearance, Inversion and Reconstitution of Computational Frontiers* is a preprint by Davide Bragetti. Version 1.1, dated 29 November 2026, refines the title and clarifies the difference between the known domain and understanding in MCK. The Zenodo record includes the technical supplement with proofs, countermodels and finite checks. The essay names the people whose feedback and companion work it drew on in its acknowledgements. [Zenodo v1.1][zenodo] · [alphaXiv][alphaxiv] · [Paper page][landing]

[zenodo]: https://doi.org/10.5281/zenodo.24664519
[alphaxiv]: https://www.alphaxiv.org/abs/2611.understanding-complexity-computational-frontiers
[landing]: /research/papers/understanding-versus-complexity/
[paper]: /research/papers/understanding-versus-complexity/paper.pdf
[closure]: /posts/closure-of-causal-antecedents/
