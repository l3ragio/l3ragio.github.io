---
layout: page
title: Research
icon: fas fa-microscope
order: 0
lastmod_deps:
  - _data/research_publications.yml
  - _data/research_projects.yml
  - _data/research_timeline.yml
  - _data/thesis.yml
  - _papers
description: "Research on temporal semantics for LLMs, formal AI evaluation, agent properties, multi-agent systems, and governance."
---

<div class="research-page" markdown="1">

<p class="research-lede">Machine-checkable temporal semantics for learning, evaluating, monitoring, and governing agentic systems.</p>

The research program asks how safety-relevant properties can be represented,
learned, observed, and preserved when agents act over time and under imperfect
governance. The public dependency runs from observer-relative properties and
temporal evidence, through ChronoSpec's model-level integration question, to
post-failure governance and role dynamics in multi-agent interaction.

{% assign funded_project = site.data.research_projects | where: "id", "ltl-triangles" | first %}
<aside class="research-grant-note" aria-label="Current funded pilot">
  <div>
    <p class="funding-kicker">Current funded pilot</p>
    <p class="research-grant-title">{{ funded_project.title }}</p>
    <p>Supported by a {{ funded_project.funding.type }} from {{ funded_project.funding.funder }} &middot; ${{ funded_project.funding.amount_usd }}.</p>
  </div>
  <a class="research-grant-cta" href="{{ funded_project.url | relative_url }}">View funded project <span aria-hidden="true">&rarr;</span></a>
</aside>

## Neural Causal Laws Studio

<section class="essay-list" aria-label="Interactive neural research">
  <article>
    <h3><a href="https://l3ragio.github.io/neural-causal-laws-studio/">Five experiments with neural causal laws</a></h3>
    <p>Compare a pixel threshold, a recurrent memory and two attention routes. Change the intervention or the observer and inspect what the same output can conceal.</p>
    <p class="research-links"><a href="https://l3ragio.github.io/neural-causal-laws-studio/?lab=ffnn">Feedforward</a><a href="https://l3ragio.github.io/neural-causal-laws-studio/?lab=rnn">Recurrent</a><a href="https://l3ragio.github.io/neural-causal-laws-studio/?lab=transformer">Transformer</a><a href="https://l3ragio.github.io/neural-causal-laws-studio/?lab=atlas">Atlas</a><a href="https://l3ragio.github.io/neural-causal-laws-studio/?lab=foundations">Foundations</a></p>
    <p class="research-links"><a href="{% post_url 2026-12-22-when-causes-become-consequences %}">Read the essay</a><a href="https://github.com/l3ragio/neural-causal-laws-studio">Source</a><a href="https://github.com/l3ragio/neural-causal-laws-studio/releases/tag/v1.0.0">Release 1.0.0</a></p>
  </article>
</section>

## Research Program

{% include research_projects.html %}

<section class="research-focus" aria-label="Current research focus">
  <div>
    <p class="focus-label">Current focus</p>
    <p>Feasibility testing for ChronoSpec: can explicit temporal contracts shape learned behavior while remaining independently monitorable and enforceable?</p>
  </div>
  <div>
    <p class="focus-label">Downstream testbed</p>
    <p>LTL Triangles continues the program at the governance layer by comparing recovery strategies across clean, honest-error, and adversarial traces.</p>
  </div>
</section>

## Progress & Roadmap
{:#progress-roadmap}

{% include research_timeline.html %}

## Doctoral Thesis
{:#doctoral-thesis}

<section class="essay-list" aria-label="Doctoral thesis">
  <article class="essay">
    <h3><a href="{{ '/research/thesis/' | relative_url }}">{{ site.data.thesis.title }}</a></h3>
    <p>Doctoral thesis, {{ site.data.thesis.institution }}, {{ site.data.thesis.issued | slice: 0, 4 }}. Abstract, record in the institutional repository (IRIS {{ site.data.thesis.handle }}), citation, and the papers it draws on.</p>
    <p class="research-links"><a href="{{ '/research/thesis/' | relative_url }}">Thesis page</a><a href="{{ site.data.thesis.iris_url }}">IRIS record</a></p>
  </article>
</section>

## Publications

<p class="research-links"><a href="{{ '/research/papers/' | relative_url }}">All papers, one page each</a></p>

{% include research_publications.html %}

## Research Notes
{:#research-notes}

<section class="essay-list" aria-label="Related public essays">
  <article class="essay">
    <h3><a href="{% post_url 2026-05-07-to-be-or-to-game %}">To Be or to Game</a></h3>
    <p>Motivates the science-of-evaluations problem: open-ended domains, evaluator gaming, and the need for formal property specifications.</p>
    <p class="research-links"><a href="{% post_url 2026-05-07-to-be-or-to-game %}">Read</a></p>
  </article>

  <article class="essay">
    <h3><a href="{% post_url 2026-05-07-does-safe-ai-equal-safe-world %}">Does Safe AI mean nothing bad can ever happen?</a></h3>
    <p>Motivates relational and ecosystem-level evaluation, where safety is not reducible to one isolated model.</p>
    <p class="research-links"><a href="{% post_url 2026-05-07-does-safe-ai-equal-safe-world %}">Read</a></p>
  </article>

  <article class="essay">
    <h3><a href="{% post_url 2026-05-09-misalignment-by-reaction %}">Misalignment by Reaction</a></h3>
    <p>Motivates governance-stability evaluation: coarse regimes can induce autonomy-seeking responses under reward disruption.</p>
    <p class="research-links"><a href="{% post_url 2026-05-09-misalignment-by-reaction %}">Read</a></p>
  </article>

  <article class="essay">
    <h3><a href="{% post_url 2026-05-19-uno_nessuno_centomila_e_tutti %}">Uno, nessuno, centomila e tutti</a></h3>
    <p>Develops the persona and mask-coupling vocabulary that connects agent identity, role selection, and evaluation under adversarial context shifts.</p>
    <p class="research-links"><a href="{% post_url 2026-05-19-uno_nessuno_centomila_e_tutti %}">Read</a></p>
  </article>

  <article class="essay">
    <h3><a href="{% post_url 2026-10-17-kipling-if-as-ltl %}">Kipling's If- as Linear Temporal Logic</a></h3>
    <p>Reads Kipling's poem as temporal invariants and response policies, and classifies each clause by what a finite observation can settle.</p>
    <p class="research-links"><a href="{% post_url 2026-10-17-kipling-if-as-ltl %}">Read</a></p>
  </article>

  <article class="essay">
    <h3><a href="{% post_url 2026-11-08-i-believe-only-what-i-can-prove %}">I Believe Only What I Can Prove</a></h3>
    <p>A short tour of Autoimmune Rationalization: why relying only on what a finite record can confirm can defeat the system the policy protects.</p>
    <p class="research-links"><a href="{% post_url 2026-11-08-i-believe-only-what-i-can-prove %}">Read</a></p>
  </article>

  <article class="essay">
    <h3><a href="{% post_url 2026-11-15-closure-of-causal-antecedents %}">When Is the List of Causes Complete?</a></h3>
    <p>A short note on antecedent closure: records can refute the completeness of a list of causes but never establish it, and a learned causal law inherits the same limit.</p>
    <p class="research-links"><a href="{% post_url 2026-11-15-closure-of-causal-antecedents %}">Read</a></p>
  </article>
</section>

## Current Questions

- Can explicit temporal contracts improve compositional generalization and reduce violating proposals or shield interventions without sacrificing task utility?
- Which candidate agent properties have enough structural and semantic support to be monitored rather than merely named?
- When does finite evidence license a continuing temporal claim, and which extra assumptions perform that lift?
- How can governance interventions prevent reactive role lock-in without destroying the agent properties they are meant to preserve?

</div>
