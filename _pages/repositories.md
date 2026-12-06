---
layout: page
permalink: /repositories/
title: repositories
description: My code and models.
nav: true
nav_order: 4
---

<script src="/assets/js/i18n-nav.js" defer></script>

<div class="repo-profiles">
  <a class="repo-profile card" href="https://github.com/eremkaralar" target="_blank" rel="noopener noreferrer">
    <span class="repo-profile-name">GitHub</span>
    <span class="repo-profile-handle">github.com/eremkaralar</span>
    <span class="repo-profile-desc">Code and projects</span>
  </a>
  <a class="repo-profile card" href="https://huggingface.co/eremkaralar" target="_blank" rel="noopener noreferrer">
    <span class="repo-profile-name">Hugging Face</span>
    <span class="repo-profile-handle">huggingface.co/eremkaralar</span>
    <span class="repo-profile-desc">Models, datasets and Spaces</span>
  </a>
</div>

{% if site.data.repositories.github_repos and site.data.repositories.github_repos.size > 0 %}

## GitHub repositories

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>
{% endif %}
