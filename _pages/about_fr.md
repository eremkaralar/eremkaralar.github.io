---
layout: about
title: À propos
permalink: /fr/
lang: fr
subtitle: Data Scientist & ingénieur en machine learning · étudiant en master à l'<a href='https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master'>Université de Heidelberg</a> · boursier <a href='https://eliza.school/'>ELIZA</a>

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>Heidelberg, Allemagne</p>
    <a class="eliza-badge" href="https://eliza.school/" target="_blank" rel="noopener noreferrer">
    <img src="/assets/img/eliza_logo.png" alt="Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)">
    </a>
    <p class="eliza-caption">Boursier de master ELIZA</p>

# Updates, selected publications and contact links are rendered in the page body (below),
# so that their headings can be translated. Generated layout sections are switched off.
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

Je suis ingénieur en machine learning et data scientist, avec plus de quatre ans d'expérience dans la distribution et le conseil,
où j'ai conçu des systèmes de prévision de la demande, de segmentation client et d'applications fondées sur les LLM.

Depuis octobre 2026, je suis le [master (M.Sc.) Data and Computer Science de l'Université de Heidelberg](https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master),
avec le soutien d'une **bourse de master ELIZA** de la [Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)](https://eliza.school/).
ELIZA est une école doctorale financée par le DAAD qui réunit sept unités ELLIS en Allemagne ; sa bourse de master récompense un profil orienté vers la recherche.

Mes intérêts de recherche portent sur les modèles génératifs profonds et les grands modèles de langage, la vision par ordinateur et l'analyse de séries temporelles,
avec un accent sur les applications aux sciences du vivant. Ces derniers temps, je m'intéresse particulièrement aux modèles qui associent langage et vision.

Avant Heidelberg, j'étais Senior Data Scientist chez [Boyner](https://www.boynergrup.com/en) à Istanbul (2024–2026), où j'ai dirigé la prévision du réapprovisionnement des stocks
et de la logistique avec des modèles d'apprentissage profond et de séries temporelles, développé un système de résumé des appels du centre de contact avec Whisper et PyAnnote,
et déployé des solutions d'IA générative sur Azure et Spark pour automatiser le service client. Auparavant, j'ai été ingénieur en machine learning
chez [Dogma Alares](https://dogmaalares.com/) et data scientist chez [Migros](https://www.migroskurumsal.com/en).

J'ai obtenu ma [licence (B.Sc.) en génie informatique à l'Université Galatasaray](https://bm.gsu.edu.tr/en) en 2022, en terminant 3e de ma promotion,
dans un environnement d'enseignement francophone. Mon mémoire analysait des trajectoires de carrière à partir de données de CV séquentialisées, avec du pattern mining et de l'apprentissage automatique.

**Je suis ouvert aux collaborations de recherche, aux postes d'assistant de recherche (HiWi), aux stages et aux postes d'étudiant salarié** en machine learning,
vision par ordinateur et LLM. Vous pouvez me contacter [ici](mailto:eremkaralar@hotmail.com) ou sur LinkedIn.

Plus de détails sur les pages [expériences](/fr/experiences/) et [publications](/fr/publications/).

<script src="/assets/js/i18n-nav.js" defer></script>

<h2><a href="{{ site.data.i18n.fr.prefix }}/updates/" style="color: inherit">{{ site.data.i18n.fr.updates }}</a></h2>
<div class="news updates">
<table class="table table-sm table-borderless">
{% for u in site.data.updates %}{% assign d = u.date | split: '-' %}{% assign m = d[1] | plus: 0 | minus: 1 %}
<tr><th scope="row">{{ site.data.i18n.fr.months[m] }} {{ d[0] }}</th><td>{{ u.fr | markdownify | remove: '<p>' | remove: '</p>' }}</td></tr>
{% endfor %}
</table>
</div>

<h2><a href="{{ site.data.i18n.fr.prefix }}/publications/" style="color: inherit">{{ site.data.i18n.fr.publications }}</a></h2>
{% include selected_papers.liquid %}

<div class="social">
<div class="contact-icons">{% social_links %}</div>
<div class="contact-note">{{ site.data.i18n.fr.contact_note }}</div>
</div>
