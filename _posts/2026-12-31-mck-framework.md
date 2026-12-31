---
title: "What Makes Understanding Possible?"
date: 2026-12-31T10:00:00+01:00
categories: [formal-methods]
tags: [mck, epistemology, attention, neural-networks, semantics]
description: "From meaning and attention to the construction of knowledge and the programming of neural capabilities."
math: false
image:
  path: /assets/img/posts/mck-framework/hero.jpg
  width: 1200
  height: 630
  alt: "Two keepers at a bench of brass shutters look across a mountain railway at three lit lamps on a tower."
---

> **TL;DR.** Two keepers see the same lights. One can read tomorrow’s signal because of an instrument she built yesterday. What did she understand, what did she learn to do, and could we give a machine that ability by changing its weights?
{: .prompt-tip }

## Three Lamps in the Valley

You have the night shift at a railway station in the mountains. On the other side of the valley a tower has three lamps. All three are lit. Your colleague, keeper A, writes down `001`.

You are keeper B. You look across the valley again. You would have written `111`, one for each light. So would she, yesterday.

On the bench are three brass fittings. Each reverses the reading of one lamp, exchanging light and dark. Yesterday you each had time for one coupling. She coupled the first fitting to the second. You fitted the first twice. Try the instrument you made on any signal. What goes in comes out.

You can do in two movements what she does in one. If the instrument has to be in its socket when the train enters the tunnel, there is some interest in the difference.

You may object that you can get `001` in your head. Quite so. I have given you a rule and allowed you to apply it. What have I allowed the keepers to do?

Even if you get `001`, what does it mean?

## What Is on the Bench?

You can operate the fitting without knowing how it works. Take it apart and draw the shutters. Suppose you can now predict which aperture opens at each position of the handle. Why does it jam in the cold?

In the foundations of MCK, [*Meaning, Opacity, and Function*][f], we ask three questions of an artifact, relative to an observer.

* **M.** What has the observer understood of it? For M to hold there must be a constructive witness. For the aspects covered, the observer can place the artifact in relation to others, enumerate its properties and predict its behavior under known operations.
* **C.** Is the artifact apprehended with something still unresolved?
* **K.** Does it act as an operator, transforming other artifacts?

<figure class="plate" id="regions">
  <img src="/assets/img/posts/mck-framework/regions.svg" w="480" h="426" alt="Blue M and yellow C overlap above red K. The shared lens contains R4 and R7. The hatched K-only crescent R3 carries the question “Noumenon?”">
  <figcaption><span class="plate-head">Seven regions of MCK</span>Redrawn from Bragetti and Asaro, Foundations, Figure 2 (CC BY 4.0). Read the bits in M, C, K order. Blue marks M, yellow C and red K. The question beside R₃ is mine.</figcaption>
</figure>

These three bits describe your relation to the fitting. All the lamps could be out and the fitting could still be `111`. R₁ is pure understanding, R₂ pure opacity. In R₃ a routine can run in your architecture without your having apprehended it. This is the objective reading of K. Require that you can run it and recognize its function, and R₃ is empty. The static convention leaves R₃ unoccupied. Outside the circles, `000` is unclassified. [Foundations, Figure 2 and §5.4][fp]

How far does the analogy with Kant’s [*noumenon*][kant] go? Your colleague may have written the very routine you have yet to notice. R₃ depends on whom I ask. Kant’s question concerns the limits of sensible knowledge.

R₄ is partial understanding of a nonoperator. R₅ is a transparent operator, R₆ an opaque one. Your account of the shutters and the unexplained jam put the fitting in R₇. The lens common to M and C, R₄ together with R₇, is where MCK places symbols.

## Can Opacity Stand Alone?

Pass the fitting to A. Keep your drawing. I told you how each fitting works. I need never have told her. Suppose she can work it and has seen it jam, but cannot yet explain any part of it. You classify the very same fitting differently. If A disagrees with B, B disagrees with A. That symmetry tells you nothing about who has the drawing. [Foundations, §5.3][fp]

<figure class="plate" id="two-keepers">
  <img src="/assets/img/posts/mck-framework/two-keepers.svg" w="480" h="616" alt="Solid circles show keeper A and dashed circles keeper B. The fitting x belongs to C and K for A and to M, C and K for B. The two smaller views isolate each keeper’s sets.">
  <figcaption><span class="plate-head">One fitting, two observers</span>Solid outlines belong to A, dashed ones to B. The point x stays put. At 1 it lies in R₆ for A and R₇ for B. Slide to 2. Each triple moves as a unit. Now follow the yellow that lies outside both blue and red in each smaller view.</figcaption>
</figure>

At 4 every pair overlaps within each triple, yet R₇ is empty. At 5, K meets only C for A and only M for B. Each keeper’s three sets stay connected throughout.

Keep going. At 6, A’s yellow circle fits entirely inside her blue one. At 7, B’s does too. Move to 8. The circles still drift. Can the yellow crescent, **R₂**, grow back? Moving left replays the earlier views.

Consider a **bias towards Understanding**. If I tell you I do not understand something, ask me what I have already understood of it. I can show you which shutter moves. What I cannot explain is why it sticks. Call that recognized remainder *Ununderstanding*. The two can coexist for the same object, observer and instant.

**Ununderstanding requires Understanding.** I may register a remainder only while I can give a constructive account of some aspect of that very object. In [*Understanding versus Complexity*, Figure 1][ucp] the corresponding state is absorption, `C ⊆ M`. The implication runs one way. I can understand something without a remainder.

R₂ contains whatever is in C alone. The part of C outside M also includes R₆, where an opaque tool can still work. Emptying R₂ alone would leave room for such a tool. Absorption empties **both R₂ and R₆**. R₄ and R₇ can keep their puzzles.

Try a simpler drift on a finite bench. Hold C and K fixed. For each item of C outside M, suppose A earns and keeps a first explanation. An inscription moves from R₂ to R₄, a tool from R₆ to R₇. Cover them all and C lies inside M.

Why insist on *while*? Take a puzzling inscription in R₄. Lose its only explanation, keep the puzzle, and it is back in R₂. No new puzzle has arrived. Once a keeper reaches absorption, I allow only changes that preserve it, including losses and arrivals. That is what keeps R₂ empty in this drift. The drawing assumes such a path exists.

Return to 1. Changing `011` to `111` takes one bit. A might derive the shutter account. Recording that change requires a license, here a generated artifact carrying the certificate. Flipping the bit back supplies no way to undo her discovery. [Foundations, Proposition 4.20 and Definition 8.12][fp] · [Region Transitions, §1][rtp]

Which keeper can read the next signal?

## How Did the Two Keepers Come to Disagree?

First try reading this newspaper twice.

<figure class="plate" id="plate-attention">
  <img src="/assets/img/posts/mck-framework/attention.svg" w="480" h="704" alt="The same newspaper twice. In the second copy the r of bridge, e of Wet, a of waited and d of clouds are highlighted and joined in that order.">
  <figcaption><span class="plate-head">The Morning Record</span>Davide Bragetti and Andrea Anastasi, MCK Attention v1.3, Figure 1 (CC BY 4.0). The original panels are stacked here. Join the four lines with single spaces and count from one.</figcaption>
</figure>

Positions 6, 35, 83 and 114 spell *read*. We put it there. But ignoring case, 391 choices of four increasing positions spell *read* and 371 spell *dear*. Which discovery would persuade you that somebody intended a message? [*MCK Attention*, §1][atp]

Attention can also help you find an operation. Take six pitches, C, C♯, D, D♯, E, F. Attend to C♯, D♯ and F. Twice you find a step of two semitones. Apply that rule wherever it fits, starting with the one pitch you can name, C. You reach C, D and E. **None was attended to.** Reachability alone supplies no certificate of understanding. [Figure 5 and Proposition 3][atp]

Now attend to the tools. Which pass a gate? Which do you run in the time available? With which parameters? Reweighting two coordinates can reverse which point is nearer. Even an eligible feedback operation may wait while another runs. [§§2, 4 and 6][atp]

Here is the calculation behind the night shift. Write `T(100)` for the fitting that reverses the first lamp. In general `T(b)(x) = x ⊕ b`, where ⊕ adds bits modulo two. Thus `111 ⊕ 110 = 001`. Composition adds the labels.

`T(b) ∘ T(d) = T(b ⊕ d)`

In the story a fitting is a translation. The socket imposes a condition on its use. In [*MCK Attention*][at] both agents start with `T(100)`, `T(010)` and `T(001)`. An operation passes the gate if its weight **exceeds** 0.50. For a new fitting both operands must be held, their composition defined and the result new. Among eligible pairs, choose the largest sum of weights, adding 0.15 if the operands differ. Break ties in lexicographic order. The new operation keeps the smaller weight until a change of focus.

<table>
  <caption>Weights and composition scores</caption>
  <thead>
    <tr><th scope="col" style="white-space:normal;padding:.45rem;text-align:left">Fitting or pair</th><th scope="col" style="white-space:normal;padding:.45rem;text-align:center">Keeper A</th><th scope="col" style="white-space:normal;padding:.45rem;text-align:center">Keeper B</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">100</th><td style="white-space:normal;padding:.45rem;text-align:center">0.90</td><td style="white-space:normal;padding:.45rem;text-align:center">0.90</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">010</th><td style="white-space:normal;padding:.45rem;text-align:center">0.80</td><td style="white-space:normal;padding:.45rem;text-align:center">0.60</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">001</th><td style="white-space:normal;padding:.45rem;text-align:center">0.60</td><td style="white-space:normal;padding:.45rem;text-align:center">0.55</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">First and second</th><td style="white-space:normal;padding:.45rem;text-align:center"><strong>1.85</strong></td><td style="white-space:normal;padding:.45rem;text-align:center">1.65</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">First twice</th><td style="white-space:normal;padding:.45rem;text-align:center">1.80</td><td style="white-space:normal;padding:.45rem;text-align:center"><strong>1.80</strong></td></tr>
  </tbody>
</table>

Thus A has made `T(110)` and B has made `T(000)`. The small bonus matters. Remove it and A too makes the identity first.

Tomorrow’s decoding graph has one edge. It requires `T(110)` and leads to a referent in R₁ with a positive verdict. This is our socket. A holds the operation at 0.80. B stalls. Raising the weight of an existing fitting cannot supply the missing one. [Example 6 and Figure 7][atp]

Who had the drawing at position 1? B. Who can read the message? A. Passing the drawing across the bench leaves every score unchanged here.

Give B time. New weights here stay above threshold. The three flips generate all eight translations. Each step adds one, so after five the keepers agree. Allow two successive calls instead of a single edge and the discrepancy need never arise.

Will A still read the message if you lower her second weight to 0.70? Try it. Restore the weights and allow five steps. At 0.50 an instrument stays on the bench.

{% include mck-experiment.html kind="attention" %}

In a Transformer head, attention weights mix value vectors. In the unnormalized linear example, each key–value pair contributes an outer product to a matrix applied to the query. A fresh context can change that matrix with learned parameters fixed. Retaining an operation across contexts, scheduling it and checking its work each require a mechanism. [Transformer §3.2][transformer] · [MCK Attention §§2 and 5][atp]

In [the post on computational frontiers][frontier], someone has to perform the [reduction][ucp] and afford the call. Here we can date the acquisition to yesterday’s shift. We have our `001`. Where should we look for the train?

## Where Does a Signal Point?

Let `001` mean that a train is in the east tunnel. Three marks name a whole interval of track. In the book for the opposite direction they might name the west tunnel.

In [*Intentional Semantic Geometry*][isg] a partial grammar takes a statement to a region of a spectrum. The spectrum specifies admissible regions. An absent entry differs from one naming an excluded region. These regions are stretches of railway. The MCK regions classify artifacts for a keeper.

To study the **dynamics of an embedding**, let `e(x)` be the point representing artifact `x`. If two entries get the same point, what have you lost?

<figure class="plate" id="plate-embedding">
  <img src="/assets/img/posts/mck-framework/embedding.svg" w="480" h="358" alt="Two R4 entries for different tunnels have vectors (0, 1) and (1, 1). The projection keeps only the second coordinate. Both points become 1 and the tunnel cannot be recovered.">
  <figcaption><span class="plate-head">A collision depends on the question</span>After projection both entries retain their R₄ label. Their destinations become indistinguishable.</figcaption>
</figure>

Keep only the second coordinate. Which tunnel do you send a party to? In [*MCK Region Transitions*][rt] even two structures with identical points and labels can give a symbol different targets. [Proposition 9.10 and Corollary 9.11][rtp]

Write `τ` for a step on artifacts and `g` for its proposed numerical counterpart. Where both routes are defined, do you get

`e′(τ(x)) = g(e(x))` ?

On the left you represent the result. On the right you operate on the representation. Sending everything to one point and keeping it there would satisfy the equality. Ask also which distinctions a reader can recover, and with what context. [Region Transitions, Definition 3.2][rtp]

## Can We Mine a Meaning Before It Has a Name?

Suppose I tell you which letters to read before tomorrow’s newspaper goes to press. Will the operation work again?

By **semantic mining** I mean looking for a distinction or a relation recoverable from a learned representation. Freeze the model. Pick a relation, leave some examples aside, and commit to a prediction before looking at them.

Take the plural. In a [Word2Vec][w2v] map subtract the vector for *train* from the vector for *trains*. Add that difference to *lamp*. Where should *lamps* be? Now try whole sentences in a [Sent2Vec][s2v] map. Estimate the arrow afresh in that space.

<figure class="plate" id="plate-mining">
  <img src="/assets/img/posts/mck-framework/mining.svg" w="480" h="628" alt="For words, train to trains and lamp to lamps both move two units right. For sentences, The lamps glow lies one unit above the prediction obtained from the two train sentences.">
  <figcaption><span class="plate-head">Does the arrow travel?</span>Invented coordinates in two separate spaces. The open circle predicts the plural. The red point gives its assigned position. No model was measured.</figcaption>
</figure>

The **regularity** holds for these words. Both offsets are `(2, 0)`. It fails for the sentences. The second offset is `(2, 1)`. You understand the plural perfectly well. One translation cannot recover it here.

For an offset-regular relation in our embedding dynamics paper, the separation condition forces equal offsets. With learned vectors I would declare a distance and tolerance, then compare against shuffled pairs. Does the reader actually use the distinction we recover? That takes another experiment. [Region Transitions, Definition 6.1 and Remark 6.2][rtp] · [Mikolov, Yih and Zweig][offsets]

Try a different relation, *the next stretch of track*. Suppose the predicted point has no name in the signal book. What would let us add one?

<figure class="plate" id="plate-transition">
  <img src="/assets/img/posts/mck-framework/transition.svg" w="480" h="380" alt="An existing token lets the verifier certify in place. Otherwise acceptance permits enlargement with an operator in R7. On rejection the concept remains unnamed.">
  <figcaption><span class="plate-head">When a concept has no name</span>Verifier branches redrawn from Bragetti, Palumbo and Asaro, Region Transitions, Figure 1 (CC BY 4.0).</figcaption>
</figure>

In the paper a construction with vector differences reaches a concept. If it has no token, acceptance admits a candidate operator in R₇ and the space is recomputed. Rejection leaves the concept unnamed. How the agent acquires that operator remains open. [Figure 1 and Definition 4.1][rtp]

Even after a name enters the book, someone must know how to follow it.

## Which Understanding Function Did the Machine Apply?

Put the following two entries in the signal book.

<table>
  <caption>Two entries in the book</caption>
  <thead>
    <tr><th scope="col" style="white-space:normal;padding:.45rem;text-align:left">Entry</th><th scope="col" style="white-space:normal;padding:.45rem;text-align:center">Where it sends you</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;text-align:left;font-weight:400">001</th><td style="white-space:normal;padding:.45rem;text-align:center">Plate IX</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;text-align:left;font-weight:400">Plate IX</th><td style="white-space:normal;padding:.45rem;text-align:center">East tunnel</td></tr>
  </tbody>
</table>

Does `001` name the east tunnel? One keeper says no. The other says yes. Before marking either answer wrong I would ask which instruction each keeper followed.

<figure class="plate" id="plate-graph">
  <img src="/assets/img/posts/mck-framework/graph.svg" w="480" h="362" alt="The original page links 001 to Plate IX, then to the east tunnel. An optional direct reference adds a one-step route. The two-step route and reachable destination remain the same.">
  <figcaption><span class="plate-head">A line and a cross-reference</span>The dashed arrow adds a shortcut. Read each row from 001. The boxes are entries and the circle is a terminal referent.</figcaption>
</figure>

In the graph of [Region Transitions, §9][rtp], an arrow leaves a symbol and goes to a symbol or a terminal referent. Only symbols mediate. One symbol can lead to several referents or to none. In Foundations the denotation function gives one referent per application.

In *MCK Understanding* I start by specifying an **understanding function**. It tells me what result to return for each admissible record and question. Two keepers can compute the same function by different procedures.

Start at `001` and return a set of tunnels. Read **one line**, follow **exactly two arrows**, or follow **as many as it takes**. The second composes the symbol-to-symbol and symbol-to-tunnel relations. Here the first returns the empty set. Both others return the east tunnel. Insert a second plate between Plate IX and the tunnel. Only the last instruction still works.

Back on the original page, add the shortcut. All three now agree. Remove the arrow to Plate IX. Which two agree now?

{% include mck-experiment.html kind="graph" %}

Group entries by reachable tunnels. On the original page `001` and Plate IX go together. Group them by direct mentions and they separate. Adding the shortcut preserves both reachable sets. Knowing the destinations alone cannot reconstruct the page.

Suppose I ask why `001` belongs with Plate IX. Could you show me the route? That would be a start on the constructive account my bias requires.

I distinguish **what a keeper understands** from **what she can come to understand**. Give both the same book, relations and certificates. That fixes the part of their *state* we are comparing. Give only one a procedure for following references and the time to use it. Their *capabilities* differ. A hundred correct answers on direct entries could leave us guessing which one can follow a reference.

Which operations must we supply, and which can she build?

## Which Pieces Do You Have to Supply?

The workshop can lay one-hole strips of brass side by side. Can it make a single three-hole strip?

You can still pick each strip up separately. Give the workshop a weld and you can lift all three together.

<figure class="plate" id="plate-generation">
  <img src="/assets/img/posts/mck-framework/generation.svg" w="480" h="326" alt="Three one-hole strips placed side by side remain separate. One weld joins two. A second weld gives a single three-hole strip. A permitted die makes the identical strip in one stroke.">
  <figcaption><span class="plate-head">The difference a weld makes</span>Each weld joins two pieces. A workshop with a die can produce the same strip in one stroke.</figcaption>
</figure>

Can you make a cross-reference just by putting two entries on the same page? Here is the question of *semantic primes*.

Fix a family of structures and the operations allowed. Which items must you supply even if you have all the others? A three-hole strip is primitive for a workshop that can only lay pieces side by side. Give it the weld and it ceases to be primitive. Nothing here requires a word common to all languages or a feature occupying the same neuron in every network.

Start with a stock, add everything one application can produce, then repeat. The union of the stages gives the generative closure for these finite-input rules. First appearance gives depth. Weld two pairs, then join them. Three welds, depth two.

{% include mck-experiment.html kind="strips" %}

Two workshops can weld. Give one a die as well. They can supply exactly the same lengths. Only one can honor the order “use the die.” An inventory of everything they could make would miss a difference in what you could ask them to do.

## Can We Program an Understanding Function?

I can put a cross-reference in the book with a stroke of the pen. How do I put the ability to follow it into the reader?

Write down the test first. Preserve every direct match. Add the route through Plate IX. A cancellation overrides both. Those are the only routes on our page. Longer chains would need more work.

Give it one bit for each arrow in the picture. Call the direct arrow `x` and the two arrows through Plate IX `p` and `q`. A fourth bit `z` marks a cancellation. There are sixteen pages.

A first neural unit adds `p` and `q`. Its output `y` is one if the sum reaches 1½ and zero otherwise. Those two wires and that threshold implement the two-arrow test. A second unit reports a match when

`x + w y − 2z ≥ ½`.

<figure class="plate" id="plate-weights">
  <img src="/assets/img/posts/mck-framework/weights.svg" w="480" h="476" alt="Two arrows p and q activate a hidden unit y. It feeds a reader alongside the direct arrow and the cancellation mark. The same indirect contribution can be split between two copies.">
  <figcaption><span class="plate-head">From the book to the weights</span>An arrow in the book records a reference. A wire in the network carries a number. The activation y depends on the page. The weight w stays on the wire when you turn the page.</figcaption>
</figure>

On our original page `y = 1`. With `w = 0` the reader has computed the very fact we need and ignores it. Set `w = 1` and the reader speaks. Even on a cancelled page with both routes, `1 + 1 − 2 = 0`. We have taught the reader to **use** a distinction it could already make. What would changing that weight accomplish if the detector were missing?

Build a second reader with two copies of the detector. A **weight program** takes a network and an instruction and writes parameters. This one counts the detectors, divides the requested weight equally among their outgoing wires and leaves everything else alone. Ask for a total of 1. It writes 1 in the first machine and two halves in the second.

Raise the total to 2. Every live page still passes. Which cancellation fails? Reset to 1 on the original page. Silence one detector in each reader by forcing its activation to zero. Leave the weights alone.

{% include mck-experiment.html kind="weight" %}

The intact readers agree on **all sixteen pages**. On the original page, silence one detector in each and only the second reader still speaks. Half is just enough. Could you have predicted which reader would survive from the sixteen answers alone?

This is why I want to bring *Weight Space Programming* into the study of understanding. The **formal** question gave us a page separating two functions. The **constructive** question gave us two machines for the same function. The **observational** question runs the other way. Given a machine, what must I see of its weights, activations or behavior to work out how it reads?

The independent check follows the arrows in the book on all sixteen pages, without consulting either circuit. I supplied the wiring diagram. How would a program find where to edit an unfamiliar network, where the distinction might be distributed across many units?

[Tracr][tracr] compiles programs into Transformers. [ROME][rome] studies an edit to a factual association. [WeightCode][wc] compares copying an edit with running the weight program again on another model. Restore both detectors. Copy 1 over just one of the two halves. Their total is now 1½, enough to break the refusal on the cancelled page with both routes.

Could training install the operation? A device starts in one fixed state and can realize eight behaviors. Tell it which you want through two yes-or-no answers. A deterministic update can select at most four behaviors. If it forgets the first answer, at most two.

This is *training channel capacity* in miniature. How much of what the machine can represent can we reliably install in the time allowed?

## What Would You Ask a Second Machine?

I would like to train an AI system to understand another AI system. How would I know if it even looked?

Give it the book and the reader. Ask for the next answer. Now take away the reader. The second machine may do just as well by reading the book itself.

Compile readers whose procedures we know. Each training example is a machine to inspect. From weights alone, can the learner identify available operations? From an activation trace, can it tell which ran? What does it gain by seeing both?

Withhold a reader from training. Hide its construction. Ask the learner to **decompile** it, proposing a procedure. Compile that proposal and compare answers on fresh pages. Before the trial, have it predict what silencing one unit in the original will do.

Give it snapshots during training and before and after fine-tuning. When did a reading become available? Can it pick a revealing page, then write an edit that adds a reading and preserves the refusals? Someone else sets the test. Even a successful edit leaves open how the original reader worked.

The learner might recognize the compiler’s habits. I would renumber hidden units with their connections and try independently trained networks as well. [Zhou and colleagues][nfn] study networks that take other networks’ weights as input. Whether a learner can recover the procedure, or discover a distinction I missed, is a question I want to put to it.

<figure class="plate" id="plate-map">
  <img src="/assets/img/posts/mck-framework/map.svg" w="480" h="621" alt="From explaining a fitting to choosing one, representing a signal, testing a pattern, specifying a reading, building the tool, programming it and verifying the result.">
  <figcaption><span class="plate-head">From one shift to the next</span>One way through the questions. A failed check can send you back to the book, the instrument or the specification.</figcaption>
</figure>

## What Would Count as Understanding?

Consider again the keeper who came to a stop. Did the signal pass verification?

In [*Verification Policies under Semantic Decoding in MCK*][vp] the verifier considers the possible outcomes of maximal readings. A reading can end at a referent, get stuck at a symbol, or continue indefinitely. In the example of the two keepers there is only one possible outcome for each.

<table>
  <caption>One reading per keeper</caption>
  <thead>
    <tr><th scope="col" style="white-space:normal;padding:.45rem;text-align:left">Policy</th><th scope="col" style="white-space:normal;padding:.45rem;text-align:center">A reaches R₁ with +</th><th scope="col" style="white-space:normal;padding:.45rem;text-align:center">B stalls</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">A · Every maximal reading ends in R₁ with +</th><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td><td style="white-space:normal;padding:.45rem;text-align:center">No</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">B · Some reading ends in R₁ with +</th><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td><td style="white-space:normal;padding:.45rem;text-align:center">No</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">C · None ends in R₂</th><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">E · Some reading ends with +</th><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td><td style="white-space:normal;padding:.45rem;text-align:center">No</td></tr>
    <tr><th scope="row" style="white-space:normal;padding:.45rem;font-weight:400">N · None ends with −</th><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td><td style="white-space:normal;padding:.45rem;text-align:center">Yes</td></tr>
  </tbody>
</table>

B passes two tests without reading the message. There is no negative verdict and no ending in R₂. That says nothing about whether R₂ is empty elsewhere in B’s world. A passes all five. Neither approval writes a certificate of understanding for the message. [Policies, Definitions 1–3][vpp] · [Attention, §3][atp]

Suppose the machine prints “I can read this signal.” What warrants that “I”? In [agent self-attribution][ad], the part of MCK I call *Critical*, an agent needs a referent for itself, a way to recognize the property and retained information. A certificate binds a claim to a referent, evidence, scope and verdict. Certifying possession of a certificate requires a way to refer to it. [Definitions 2.2, 2.6 and 3.5][adp]

Given the weights, I can tell you why your colleague picked the second fitting. What first made her attend to it? Was she free to attend to something else? My calculation begins one question too late.

Look again at the cover. The three lamps are still on. From here we can see the train, too. If the report means “the train is inside the tunnel now,” we have caught a mistake. Our coupling can be quite right, our reading of the book impeccable, and the train still outside. We could write down the reading and go home. Whether an observation leaves anything in the observer depends on what the observer retains. [One apparatus, four outcomes][dp]

I come back to the symmetry of the three bits. For any two MCK regions I can write down which ones to change. My philosopher's stone would give me a way to bring about the change and you a way to verify it.

Tonight I would settle for one page left on the bench. She could draw the coupling and show why it works. I would add the time and a sketch of the train, still outside the tunnel. That page might tell us more than the whole night's traffic.

Tomorrow I would send the two machines that page.

## Papers and Further Reading

The keepers, diagrams of their sets, workshop and circuits are illustrations. The scores and composition rule come from my preprint with Andrea Anastasi. The two adapted diagrams and original newspaper panels are credited in place under [CC BY 4.0][cc]. See also [the post on causal antecedents][closure].

- Davide Bragetti, Carmelo Asaro. [*Meaning, Opacity, and Function: An Observer-Relative Classification of Artifacts*][f]. [Zenodo v5][fdoi]
- Davide Bragetti, Edoardo Palumbo, Carmelo Asaro. [*MCK Region Transitions: Restricted Realization Mechanisms and Their Limits*][rt]. [Zenodo v3][rtdoi]
- Davide Bragetti, Paolo Spagnoletti. [*Intentional Semantic Geometry: Statements as Grammar-Mediated References into Determinable Spectra*][isg]. [Zenodo v2][isgdoi]
- Davide Bragetti, Andrea Anastasi. [*MCK Attention: How Agents Interpret and Construct Knowledge*][at]. [Zenodo v1.3][atdoi]
- Davide Bragetti. [*Understanding versus Complexity: On the Disappearance, Inversion and Reconstitution of Computational Frontiers*][uc]. [Zenodo v1.2][ucdoi]
- Davide Bragetti, Silvio Micali. [*Verification Policies under Semantic Decoding in MCK*][vp]. [Zenodo v1.1][vpdoi]
- Davide Bragetti, Silvio Micali. [*When Can an Agent Attribute Properties to Itself? A Cognitive Algebra for Identity, Integrity, and Freedom*][ad]. [Zenodo v4][addoi]
- Davide Bragetti, Pier Luca Baldetti. [*Dynamic Profiles of Observer–System Interactions*][dp]. [Zenodo v1.0][dpdoi] · [Discussion on alphaXiv][alpha]

- Immanuel Kant. *Critique of Pure Reason*, [B311, Akademie edition III, p. 211][kant].
- Mikolov et al. [*Efficient Estimation of Word Representations in Vector Space*][w2v].
- Mikolov, Yih and Zweig. [*Linguistic Regularities in Continuous Space Word Representations*][offsets].
- Pagliardini, Gupta and Jaggi. [*Unsupervised Learning of Sentence Embeddings Using Compositional n-Gram Features*][s2v].
- Vaswani et al. [*Attention Is All You Need*][transformer].
- Lindner et al. [*Tracr: Compiled Transformers as a Laboratory for Interpretability*][tracr].
- Meng et al. [*Locating and Editing Factual Associations in GPT*][rome].
- Li et al. [*WeightCode: Installing New Capabilities into Neural Networks via Weight-Space Programming*][wc].
- Zhou et al. [*Permutation Equivariant Neural Functionals*][nfn].

[kant]: https://www.korpora.org/Kant/aa03/211.html
[f]: /research/papers/meaning-opacity-function/
[fdoi]: https://doi.org/10.5281/zenodo.25745333
[fp]: /research/papers/meaning-opacity-function/paper.pdf
[rt]: /research/papers/mck-region-transitions/
[rtdoi]: https://doi.org/10.5281/zenodo.25745248
[rtp]: /research/papers/mck-region-transitions/paper.pdf
[isg]: /research/papers/intentional-semantic-geometry/
[isgdoi]: https://doi.org/10.5281/zenodo.25745312
[isgp]: /research/papers/intentional-semantic-geometry/paper.pdf
[at]: /research/papers/mck-attention/
[atdoi]: https://doi.org/10.5281/zenodo.25157478
[atp]: /research/papers/mck-attention/paper.pdf
[uc]: /research/papers/understanding-versus-complexity/
[ucdoi]: https://doi.org/10.5281/zenodo.25158527
[ucp]: /research/papers/understanding-versus-complexity/paper.pdf
[vp]: /research/papers/verification-policies-semantic-decoding/
[vpdoi]: https://doi.org/10.5281/zenodo.25245284
[vpp]: /research/papers/verification-policies-semantic-decoding/paper.pdf
[ad]: /research/papers/agent-self-attribution/
[addoi]: https://doi.org/10.5281/zenodo.25745279
[adp]: /research/papers/agent-self-attribution/paper.pdf
[dp]: /research/papers/dynamic-profiles-observer-system-interactions/
[dpdoi]: https://doi.org/10.5281/zenodo.24726425
[dpp]: /research/papers/dynamic-profiles-observer-system-interactions/paper.pdf
[alpha]: https://www.alphaxiv.org/abs/2612.dynamic-profiles-observer-system-interactions
[frontier]: /posts/understanding-versus-complexity/
[closure]: /posts/closure-of-causal-antecedents/
[cc]: https://creativecommons.org/licenses/by/4.0/
[transformer]: https://arxiv.org/abs/1706.03762
[tracr]: https://arxiv.org/abs/2301.05062
[rome]: https://arxiv.org/abs/2202.05262
[wc]: https://arxiv.org/abs/2611.25476
[nfn]: https://arxiv.org/abs/2302.14040
[w2v]: https://arxiv.org/abs/1301.3781
[offsets]: https://aclanthology.org/N13-1090/
[s2v]: https://aclanthology.org/N18-1049/
