---
layout: about
title: about
permalink: /
subtitle: Data Scientist & Machine Learning Engineer · M.Sc. student at <a href='https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master'>Heidelberg University</a> · <a href='https://eliza.school/'>ELIZA</a> scholar

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>Heidelberg, Germany</p>
    <a class="eliza-badge" href="https://eliza.school/" target="_blank" rel="noopener noreferrer">
    <img src="/assets/img/eliza_logo.png" alt="Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)">
    </a>
    <p class="eliza-caption">ELIZA Master's Scholar</p>

# Updates, selected publications and contact links are rendered in the page body (below),
# so that their headings can be translated. Generated layout sections are switched off.
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

I am a machine learning engineer and data scientist with more than four years of industry experience in retail and consulting,
where I built demand forecasting, customer segmentation and LLM-based systems.

Since October 2026 I have been studying for the [M.Sc. in Data and Computer Science at Heidelberg University](https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master),
supported by an **ELIZA Master's Scholarship** from the [Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)](https://eliza.school/).
ELIZA is a DAAD-funded graduate school that connects seven German ELLIS units, and its master's scholarship is a research-oriented award.

My research interests are deep generative models and large language models, computer vision, and time-series analysis,
with a focus on applications in the life sciences. Lately I am especially drawn to models that combine language and vision.

Before Heidelberg, I was a Senior Data Scientist at [Boyner](https://www.boynergrup.com/en) in Istanbul (2024–2026), where I led stock replenishment and logistics
forecasting with deep learning and time-series models, built a call center voice summarization system with Whisper and PyAnnote,
and deployed generative AI solutions on Azure and Spark to automate customer service workflows. Earlier I worked as a Machine Learning
Engineer at [Dogma Alares](https://dogmaalares.com/) and as a Data Scientist at [Migros](https://www.migroskurumsal.com/en).

I received my [B.Sc. in Computer Engineering from Galatasaray University](https://bm.gsu.edu.tr/en) in 2022, ranked 3rd in my class.
My thesis analyzed career trajectories from sequentialized CV data with pattern mining and machine learning.

**I am open to research collaborations, research assistant (HiWi) positions, internships and working student roles** in machine learning,
computer vision and LLMs. You can reach me [here](mailto:eremkaralar@hotmail.com) or on LinkedIn.

You can find more details on my [experiences]({{ '/experiences/' | relative_url }}) and [publications]({{ '/publications/' | relative_url }}) pages.

<script src="/assets/js/i18n-nav.js" defer></script>

<h2><a href="{{ site.data.i18n.en.prefix }}/updates/" style="color: inherit">{{ site.data.i18n.en.updates }}</a></h2>
<div class="news updates">
<table class="table table-sm table-borderless">
{% for u in site.data.updates %}{% assign d = u.date | split: '-' %}{% assign m = d[1] | plus: 0 | minus: 1 %}
<tr><th scope="row">{{ site.data.i18n.en.months[m] }} {{ d[0] }}</th><td>{{ u.en | markdownify | remove: '<p>' | remove: '</p>' }}</td></tr>
{% endfor %}
</table>
</div>

<h2><a href="{{ site.data.i18n.en.prefix }}/publications/" style="color: inherit">{{ site.data.i18n.en.publications }}</a></h2>
{% include selected_papers.liquid %}

<div class="social">
<div class="contact-icons">{% social_links %}</div>
<div class="contact-note">{{ site.data.i18n.en.contact_note }}</div>
</div>
