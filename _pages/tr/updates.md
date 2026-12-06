---
layout: page
title: Güncellemeler
permalink: /tr/updates/
lang: tr
---

<script src="/assets/js/i18n-nav.js" defer></script>

<div class="news updates">
<table class="table table-sm table-borderless">
{% for u in site.data.updates %}{% assign d = u.date | split: '-' %}{% assign m = d[1] | plus: 0 | minus: 1 %}
<tr><th scope="row">{{ site.data.i18n.tr.months[m] }} {{ d[0] }}</th><td>{{ u.tr | markdownify | remove: '<p>' | remove: '</p>' }}</td></tr>
{% endfor %}
</table>
</div>
