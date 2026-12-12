# Understanding versus Complexity · v2 proposal

13 December 2026. Working note for the author, based on the [v1.1 manuscript](https://doi.org/10.5281/zenodo.24664519), especially §§2, 3 and 5, and Supplement §§2 and 9.

## Editorial record

The [blog post](https://l3ragio.github.io/posts/understanding-versus-complexity/) first labelled the fixed zero threshold in Figures 4(a–c), the common level of the three continuations in 4(b), and the truth divider in each of the three lanes of 4(d). See [PR #31](https://github.com/l3ragio/l3ragio.github.io/pull/31).

The follow-up adds a separate example and figure near 4(d). Its operational budget is fixed at three cell queries. Understanding the construction of an array format can yield an executable exclusion rule, and which rules apply varies with the active format. In baseline query units the reachable frontier moves with the resulting savings. The new panel uses a declared recurring schedule and an exact discrete model. Read the curves at their marked ticks.

## Recommendation for the paper

Add a short worked example after Figure 4(d) in §5 and put the construction and proof in Supplement §9 after the exact temporal model. In §3, refer forward to it when distinguishing an operator already held, a construction procedure, and the cost of a call. Cite it as an additional model of how a shortcut can arise. Keep the existing Figure 4 evidence and temporal claims tied to their own histories.

The conceptual addition is a directed mechanism from a certificate of a structural property, through a specified effective constructor, to a sound procedure admitted for a typed family. In the notation of §2 a valid certificate can add an artifact to M. For it to affect reach, there must also be a usable artifact in the agent's held operator repertoire, or a runnable procedure built from what is held. An opaque operator can already serve a task. A certificate can also add explanatory insight while leaving the optimal strategy unchanged. Both possibilities should remain explicit.

## Proposed statement

Fix a controller model, execution prices and budget k. At tick t let Q_t be the declared tasks and V_t the checkable ones. Let P_t(T) be the admitted effective procedures (with a uniform procedure for the instances of each task family T). For integer query costs, let c_t(T) be the minimum of their worst-case execution costs, with infinity for an empty set. If extending to other prices, require an attained optimum or define affordability by the existence of an admitted procedure costing at most k.

Let B(T) be the attained, finite baseline worst-case cost for the task and let D_t(T) = B(T) − c_t(T), with the baseline procedure still admitted. On this domain, a checkable task fits iff B(T) ≤ k + D_t(T). This identity re-expresses the original cost test. Its explanatory content comes from exhibiting a concrete, priced derivation that produces the saving. Call k + D_t(T) the frontier in **baseline cost coordinates for that family**. A single time-dependent cutoff across tasks requires an additional condition, such as a common saving or an appropriate ordered cost profile. Two tasks with the same baseline cost and different savings can lie on opposite sides.

With integer costs, emptiness of V_t ∖ {T ∈ Q_t : c_t(T) ≤ k} is equivalent to a nonnegative minimum margin on V_t (with an empty checkable set passing vacuously). The corresponding test on Q_t measures coverage of all declared tasks, and agrees here because every answer can be checked. Retaining all procedures at the same prices makes costs weakly decrease on a fixed task family. With fixed Q_t and V_t, this kind of growth cannot reopen coverage once reached. The plotted example compares the currently active formats. A claim about all old and new tasks together would need to account for the old costs as well.

## Exact example for Supplement §9

For each format j, the input has n_j cells and exactly one mark. In the blind baseline contract all n_j placements are possible for the controller. An understood generator invariant identifies a block of u_j cells that can never be marked in that format. Compile that certificate to a rule that takes the declared format and returns the block's indices without probing the array. All remaining placements are possible. The rule is reusable across instances and starts already verified and implemented.

With the rule, the exact deterministic worst-case number of solving queries is n_j − u_j − 1. Query all but one remaining candidate, stopping if the mark is found. If fewer probes suffice in every case, an adversary can answer empty and still leave at least two valid positions, which require different outputs. Setting u_j to zero gives the baseline n_j − 1. Checking a proposed answer takes one cell query. The figure counts solving queries, and this separate check establishes membership in V_t. Replay the six declared formats in this order.

| Tick | Cells n | Baseline B | Saved D | Frontier 3 + D | Exact cost B − D | Fits |
| --- | ---: | ---: | ---: | ---: | ---: | :---: |
| 0 | 8 | 7 | 3 | 6 | 4 | No |
| 1 | 7 | 6 | 4 | 7 | 2 | Yes |
| 2 | 5 | 4 | 3 | 6 | 1 | Yes |
| 3 | 4 | 3 | 1 | 4 | 2 | Yes |
| 4 | 5 | 4 | 0 | 3 | 4 | No |
| 5 | 7 | 6 | 1 | 4 | 5 | No |

The sampled curves are B(t) = 5 + 2 cos(πt/3) and D(t) = 2 + 2 cos(π(t − 1)/3). They specify a periodic schedule and a visual interpolation. Monotone retention of the rules is compatible with this trace. The useful saving varies with the active input, and the model has no dynamical law for the growth of understanding. Ticks 1 and 5 control for baseline cost. An additional control holds the baseline at six at all ticks (seven cells per format) with the same exclusion sizes. The exact costs then become [3, 2, 3, 5, 6, 5] and still cross the same budget.

The baseline and the enriched contract differ in the structural guarantee available to the controller. If an unrestricted baseline optimizer already has and can exploit that same guarantee, its optimum already includes the shortcut. One can instead hold the instance contract fixed and model the difference in the agent's declared procedures. Either interpretation should say which information and procedures are actually admitted. Query cost conditions on the verified rule and the format. A broader account should itemize rule discovery, proof and validation, compilation, routing or decoding, execution, and any required output check. Care is needed when charging the rule per instance versus amortizing it across a family.

## Relation to the radicals analogy

The analogy supports stating which operations are allowed. An asymptotic claim requires a uniform implementation or a precisely priced oracle model, an input-size parameter, a tractable encoding or reduction, and the costs of invocation and any output reconstruction. The finite example establishes an exact saving in queries under its two declared contracts. It establishes no general complexity-class claim.

For comparison, algorithmic knowledge takes account of the algorithms and effort needed to act on available knowledge. Knowledge compilation distinguishes the representation cost from which queries it supports in polynomial time. Decision-tree complexity gives the model for the exact query argument. [Halpern, Moses and Vardi, *Algorithmic Knowledge*](https://www.cs.cornell.edu/home/halpern/papers/algorithmic_knowledge.pdf) · [Darwiche and Marquis, *A Knowledge Compilation Map*](https://arxiv.org/abs/1106.1819) · [Buhrman and de Wolf, *Complexity Measures and Decision Tree Complexity*](https://homepages.cwi.nl/~rdewolf/publ/other/tcs.pdf)
