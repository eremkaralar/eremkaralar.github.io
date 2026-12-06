---
layout: page
title: Projets
permalink: /fr/projects/
lang: fr
description: Projets choisis en machine learning et vision par ordinateur.
---

<script src="/assets/js/i18n-nav.js" defer></script>

<div class="projects">
  <h2 class="category">vision par ordinateur</h2>
  {% assign projects_in_lang = site.projects | where: "lang", "fr" | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in projects_in_lang %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
