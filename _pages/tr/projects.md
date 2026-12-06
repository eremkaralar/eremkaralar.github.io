---
layout: page
title: Projeler
permalink: /tr/projects/
lang: tr
description: Makine öğrenmesi ve bilgisayarlı görü alanında seçilmiş projeler.
---

<script src="/assets/js/i18n-nav.js" defer></script>

<div class="projects">
  <h2 class="category">bilgisayarlı görü</h2>
  {% assign projects_in_lang = site.projects | where: "lang", "tr" | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in projects_in_lang %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
