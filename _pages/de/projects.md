---
layout: page
title: Projekte
permalink: /de/projects/
lang: de
description: Ausgewählte Projekte in Machine Learning und Computer Vision.
---

<script src="/assets/js/i18n-nav.js" defer></script>

<div class="projects">
  <h2 class="category">Computer Vision</h2>
  {% assign projects_in_lang = site.projects | where: "lang", "de" | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in projects_in_lang %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
