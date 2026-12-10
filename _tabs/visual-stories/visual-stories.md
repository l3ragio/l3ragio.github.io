---
title: Visual Stories
icon: fas fa-images
order: 5
permalink: /visual-stories/
---

<h2 class="outline-heading" data-toc-skip>All stories</h2>
<div class="visual-stories-grid">
  {% assign stories = site.visual_stories | sort: 'date' | reverse %}
  {% for s in stories %}
    <article class="vs-card">
      <a class="vs-link" href="{{ s.url | relative_url }}">
        {% assign story_hero = s.hero | default: s.panels[0].img %}
        <div class="vs-thumb"
             style="--vs-thumb:url('{{ story_hero | relative_url }}')"></div>
        <div class="vs-meta">
          <h3>{{ s.title }}</h3>
          {% if s.subtitle %}<p>{{ s.subtitle }}</p>{% endif %}
          <small>{{ s.date | date: "%Y-%m-%d" }}</small>
        </div>
      </a>
    </article>
  {% endfor %}
</div>

