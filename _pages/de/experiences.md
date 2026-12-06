---
layout: page
title: Erfahrung
permalink: /de/experiences/
lang: de
description: "Data Scientist & Machine Learning Engineer. Lebenslauf als <a href='/assets/pdf/Erem_Karalar_CV.pdf' target='_blank' rel='noopener noreferrer'>PDF</a> (auf Englisch)."
toc:
  sidebar: left
---

<script src="/assets/js/i18n-nav.js" defer></script>

<link rel="stylesheet" href="{{ '/assets/css/al-folio-cv.css' | relative_url }}">
{% assign c = site.data.cv_i18n.de %}{% assign base = site.data.cv.cv %}
<div class="cv">
<a class="anchor" id="contact"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.contact }}</h3>
<table class="table table-cv table-sm table-borderless">
<tr><td class="p-1 pr-2 font-weight-bold"><b>{{ c.headings.name }}</b></td><td class="p-1 pl-2 font-weight-light">{{ base.name }}</td></tr>
<tr><td class="p-1 pr-2 font-weight-bold"><b>{{ c.headings.title }}</b></td><td class="p-1 pl-2 font-weight-light">{{ c.label }}</td></tr>
<tr><td class="p-1 pr-2 font-weight-bold"><b>{{ c.headings.email }}</b></td><td class="p-1 pl-2 font-weight-light">{{ base.email }}</td></tr>
</table>
</div>
<a class="anchor" id="summary"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.summary }}</h3>
<p>{{ c.summary }}</p>
</div>
<a class="anchor" id="experience"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.experience }}</h3>
<div>{% assign entries = c.sections.Experience %}{% include cv/experience.liquid %}</div>
</div>
<a class="anchor" id="education"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.education }}</h3>
<div>{% assign entries = c.sections.Education %}{% include cv/education.liquid %}</div>
</div>
<a class="anchor" id="awards"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.awards }}</h3>
<div>{% assign entries = c.sections.Awards %}{% include cv/awards.liquid %}</div>
</div>
<a class="anchor" id="publications"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.publications }}</h3>
<div>{% assign entries = c.sections.Publications %}{% include cv/publications.liquid %}</div>
</div>
<a class="anchor" id="skills"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.skills }}</h3>
<div>{% assign entries = c.sections.Skills %}{% include cv/skills.liquid %}</div>
</div>
<a class="anchor" id="languages"></a>
<div class="card mt-3 p-3">
<h3 class="card-title font-weight-medium">{{ c.headings.languages }}</h3>
<div>{% assign entries = c.sections.Languages %}{% include cv/languages.liquid %}</div>
</div>
</div>
