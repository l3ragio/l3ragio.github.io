---
title: "When Causes Become Consequences — and Consequences Become Causes"
date: 2026-12-22T16:30:00+01:00
author: davide
categories: [formal-methods]
tags: [causality, neural-networks, interpretability, verification]
description: "A digit can be read correctly and still change what a machine remembers. Three neural experiments show what it takes to tell which cause made a difference."
image:
  path: /assets/img/posts/when-causes-become-consequences/hero-recurrent-memory.jpg
  width: 1734
  height: 907
  alt: "A brass machine links weighted levers to a bit register. Its input strip reads 4 7 2 5 9, and its recall slip reads 9, 7."
---

A machine reads five handwritten digits aloud. You hear **four, seven, two, five, nine**. Every word is right. You ask it to repeat the last digit and the third from the end. It answers **nine, seven**. Now you have two questions. Why did it forget the two? And what makes you think it remembered the seven?

It might have copied the second digit. It might always say seven when something goes wrong. A detail of the four might have changed the state in which it saw the seven. The spoken answers give us a good record of what the machine said. They leave all three stories open.

## When is a list of causes complete?

In [an earlier picture](/posts/closure-of-causal-antecedents/) I put four hammers above a button. Imagine a long record in which every press can be traced to one of them. A storm sets a boulder rolling towards the button. I stopped the picture before contact.

That pause matters. If the boulder presses the button while the hammers are still, it gives us a way to press it that the list missed. If it knocks a descending hammer aside and the button stays up, it gives us a way for a familiar attempt to fail. We have to decide in advance whether our record means *the hammer descended* or *the hammer successfully pressed the button*. The second description builds success into the premise.

In [On the Closure of Causal Antecedents](https://doi.org/10.5281/zenodo.24538897), the question is whether a classification chosen independently of the answer carries enough information to determine that answer. Find two admissible cases in the same class with different outcomes and the classification fails. Proving that it suffices requires a boundary on the cases we are entitled to consider.

A small neural network gives us a place to draw that boundary and check every point inside it.

## A pixel loses its power

Take a fixed handwritten 3. Keep the network and all but two pixel positions fixed. Each of the two remaining intensities has 256 possible values. The whole square contains 65,536 pairs.

In one direct construction for target class 7, the target appears when the first intensity minus the second is at least 152. Put the first pixel at 152 and the second at zero. The machine returns 7. Raise just the second intensity to one. The condition fails.

On the line where the second pixel was fixed at zero, “the first pixel reaches 152” was an exact rule. Moving one unit into the square was enough to defeat its sufficiency. You can [try those two readings](https://l3ragio.github.io/neural-causal-laws-studio/?lab=ffnn&target=7&x=152&y=0).

The [feedforward preprint](https://doi.org/10.5281/zenodo.25536339) asks a second question. Can direct editing and training arrive at the same law? For two selected comparisons, with targets 5 and 7, the answer was yes for the target event on the specified one-pixel and two-pixel tests. For 7, the full class predictions still differed on **358 indexed one-pixel evaluations**. Both networks could say “something other than seven” and disagree about which digit it was.

We often decide what counts as an answer before we realise how much that decision will conceal.

## The four is still in the room

Return to **4, 7, 2, 5, 9**. The requested labels are 9 and 2. The task gives us a complete account of which labels should determine that pair. It says very little about what the machine has carried forward.

Let one feature of the four set a flag. Let one feature of the seven cause an error only when the flag is set. What the machine did in response to the four is a consequence of the first frame and a condition for what happens on the second. This is the connection between [closure of consequents](https://doi.org/10.5281/zenodo.25256752) and [temporal antecedents](https://doi.org/10.5281/zenodo.25121703).

Here is a different construction. A feature of the seven determines whether recall fails. When it fails, a feature of the earlier four determines which wrong digit appears.

![Two histories agree under the first continuation and give 7 and 8 under the second. Both have the error pattern 0, 1.](/assets/img/posts/when-causes-become-consequences/recall.svg)
_The circuit receives the local labels correctly by construction. The correct memory digit is 2. Each column uses the same continuation for both histories._

An engineer asked only to forecast an error can give the two histories a single code. An engineer asked to forecast the digit needs at least two codes. If the histories had already merged into one state, a deterministic machine given the same remaining inputs could never separate them again. Conversely, storing the index of the response row suffices at this cut if the decoder is unrestricted.

This is the familiar distinguishing-continuation argument behind Myhill–Nerode. It counts distinguishable states at a specified point. It gives no count of neurons. [Switch the observer in the Studio](https://l3ragio.github.io/neural-causal-laws-studio/?lab=rnn&n=2&cut=1&law=10&A=0&B=1&v=1&read=digit) from the digit to the error indicator. The outputs stay put. The minimum changes.

What happened in trained networks? In the [recurrent preprint](https://doi.org/10.5281/zenodo.25536403), five of 34,659 same-class image replacements preserved every correct local reading and the correct final current digit while recall failed. The event held in both arithmetic settings. Under the recorded single-precision computation, the first changed decision came at the end in all five cases. In two cases the changed frame immediately preceded the digit to be recalled. In three it came **after** it.

Those five events occurred in different contexts. We did not independently establish that a human judge would consider each replacement equivalent. A stricter search found no witness in 2,396 cells and its verification remained incomplete. No run in the original six-run acquisition test met its criterion. None of the 21 localisation records met the localisation rule. The historical qualification on procedural blindness remains open.

The little flag story is still a hypothesis about trained networks. To test it we would need all four combinations of two admissible changes, with the same preparation and a common continuation. A successful single substitution leaves that question open.

## Alice, two keys and one answer

Alice can reach a room by either of two doors. She has key K, K opens door P, and P leads to the room. A second route uses key J and door Q. Each route needs three facts. Three true facts scattered across the doors may leave Alice outside.

There are 64 worlds in this small story. The question is whether Alice **can** enter. To find out which door she actually used we would have to observe another event.

![A three-token Transformer reads two triples with a shared detector. Two attention heads write the route signals into a query before a threshold decision.](/assets/img/posts/when-causes-become-consequences/routes.svg)
_An executed construction from the Studio. Only route A is open. The query token reads both route detectors. The small off-route weights are positive._

Two attention heads can write the two signals separately. A single symmetric head can instead retain the number of open routes. A final yes or no loses even the distinction between one open route and two. Every arrangement gives the correct ordinary answer in all 64 worlds.

Now borrow the first route from another world while leaving the second route alone. The visible answer from each world may be insufficient to compute the new one. Even where the information survives, an intervention restricted to a particular direction may fail to retrieve it.

The [Transformer preprint](https://doi.org/10.5281/zenodo.25536466) contains a particularly revealing tie. Two interventions at near-fused sites recover the correct counterfactual on **4,047 of 4,096** ordered pairs. Inspect the 49 failures in each case.

![Two four by four recovery matrices. The first misses 49 A-only base and B-only source pairs. The second misses 49 both-open base and neither-open source pairs.](/assets/img/posts/when-causes-become-consequences/fingerprint.svg)
_Each highlighted cell carries 49 ordered pairs. N means neither route, AB means both. The first setting counts threshold equality as open. The second has no ties._

In the first block Alice starts with only A. The source offers only B. Copying A from the source closes Alice's only route. The intervention incorrectly lets her in. In the second block Alice starts with both routes. The source offers neither. Replacing A should leave B open. The other intervention incorrectly keeps her out.

[Compare the inclusive 45° projection](https://l3ragio.github.io/neural-causal-laws-studio/?lab=transformer&patch=nf45&tie=ge&cell=6) with [the oblique projection](https://l3ragio.github.io/neural-causal-laws-studio/?lab=transformer&patch=nfobl&cell=12). The first has 98 threshold ties. Change only how equality is treated and its score falls to 3,949. The geometry, the threshold rule and the location of the errors belong with the number.

That distinction matters for editing too. If several candidate readouts fit what we measured, can we be sure an edit has the intended effect? There must be at least one compatible readout, and they must all agree on the cases we want to certify.

## What should a receipt promise?

Imagine a service that acknowledges each item in a batch correctly. At closing time it must report the last and third-last entries. A display preference is allowed to change how each receipt looks. It is forbidden to change the report.

If the final report varies with the preference, every receipt may still be correct. The service has violated a semantic integrity requirement. Its implementation could have stayed entirely within allocated memory. Establishing a security vulnerability would require separate evidence about authority, access and impact.

The specification also protects legitimate differences. Two deposits of different amounts can both receive “OK” and should leave different balances. Any demand for identical futures has to say **which prior differences are allowed to matter**.

## What does the observer know?

In [Understanding Causal Laws](https://doi.org/10.5281/zenodo.25215254), two circuits can agree on the function and still respond differently when an intermediate value is fixed. The experiment available to the observer is part of the question.

In the [MCK framework](https://doi.org/10.5281/zenodo.22016203) I can use a device for a known function, give a constructive material explanation of its latch, and still face unresolved complexity in the parts that detect an image feature. Those judgements depend on the object, the observer and the resources available. [Change the observation policy](https://l3ragio.github.io/neural-causal-laws-studio/?lab=foundations&contract=baseline) and watch which candidate mechanisms the record can distinguish.

## One experiment to take away

Open [the combinatorial atlas](https://l3ragio.github.io/neural-causal-laws-studio/?lab=atlas&n=2&cut=1&law=14&A=0&B=1&v=1&read=error). Either feature now suffices to produce the error. Turn off just the bottom-right cell. Each feature still works alone. Together they cancel.

If you had tested each image separately, what evidence in your notebook would have told you that the fourth cell was about to change?

The three neural studies are preprints. The [open-source Studio](https://github.com/l3ragio/neural-causal-laws-studio) and its [first release](https://github.com/l3ragio/neural-causal-laws-studio/releases/tag/v1.0.0) include the finite verifiers. The constructed experiments run in your browser. The historical comparisons use published aggregates.
