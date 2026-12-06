---
layout: about
title: Über mich
permalink: /de/
lang: de
subtitle: Data Scientist & Machine Learning Engineer · M.Sc.-Student an der <a href='https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master'>Universität Heidelberg</a> · <a href='https://eliza.school/'>ELIZA</a>-Stipendiat

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>Heidelberg, Deutschland</p>
    <a class="eliza-badge" href="https://eliza.school/" target="_blank" rel="noopener noreferrer">
    <img src="/assets/img/eliza_logo.png" alt="Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)">
    </a>
    <p class="eliza-caption">ELIZA-Masterstipendiat</p>

# Updates, selected publications and contact links are rendered in the page body (below),
# so that their headings can be translated. Generated layout sections are switched off.
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

Ich bin Machine Learning Engineer und Data Scientist mit mehr als vier Jahren Industrieerfahrung in Einzelhandel und Beratung.
Dort habe ich Systeme für Nachfrageprognosen, Kundensegmentierung und LLM-basierte Anwendungen entwickelt.

Seit Oktober 2026 studiere ich im [M.Sc. Data and Computer Science an der Universität Heidelberg](https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master)
und werde durch ein **ELIZA-Masterstipendium** der [Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)](https://eliza.school/) gefördert.
ELIZA ist eine vom DAAD geförderte Graduiertenschule, die sieben deutsche ELLIS-Standorte verbindet; das Masterstipendium ist eine forschungsorientierte Auszeichnung.

Meine Forschungsinteressen sind tiefe generative Modelle und große Sprachmodelle, Computer Vision und Zeitreihenanalyse,
mit einem Schwerpunkt auf Anwendungen in den Lebenswissenschaften. Besonders reizen mich derzeit Modelle, die Sprache und Bild verbinden.

Vor Heidelberg war ich Senior Data Scientist bei [Boyner](https://www.boynergrup.com/en) in Istanbul (2024–2026). Dort habe ich die Prognose von Lagerauffüllung und Logistik
mit Deep-Learning- und Zeitreihenmodellen geleitet, ein System zur Zusammenfassung von Callcenter-Gesprächen mit Whisper und PyAnnote gebaut
und Generative-AI-Lösungen auf Azure und Spark zur Automatisierung des Kundenservice eingeführt. Davor war ich Machine Learning Engineer
bei [Dogma Alares](https://dogmaalares.com/) und Data Scientist bei [Migros](https://www.migroskurumsal.com/en).

Meinen [B.Sc. in Computer Engineering an der Galatasaray-Universität](https://bm.gsu.edu.tr/en) habe ich 2022 als Drittbester meines Jahrgangs abgeschlossen.
In meiner Abschlussarbeit habe ich Karriereverläufe aus sequenzialisierten Lebenslaufdaten mit Pattern Mining und maschinellem Lernen analysiert.

**Ich bin offen für Forschungskooperationen, HiWi-Stellen, Praktika und Werkstudentenstellen** in Machine Learning,
Computer Vision und LLMs. Sie können mich gern [hier](mailto:eremkaralar@hotmail.com) oder über LinkedIn kontaktieren.

Mehr Details finden Sie unter [Erfahrung](/de/experiences/) und [Publikationen](/de/publications/).

<script src="/assets/js/i18n-nav.js" defer></script>

<h2><a href="{{ site.data.i18n.de.prefix }}/updates/" style="color: inherit">{{ site.data.i18n.de.updates }}</a></h2>
<div class="news updates">
<table class="table table-sm table-borderless">
{% for u in site.data.updates %}{% assign d = u.date | split: '-' %}{% assign m = d[1] | plus: 0 | minus: 1 %}
<tr><th scope="row">{{ site.data.i18n.de.months[m] }} {{ d[0] }}</th><td>{{ u.de | markdownify | remove: '<p>' | remove: '</p>' }}</td></tr>
{% endfor %}
</table>
</div>

<h2><a href="{{ site.data.i18n.de.prefix }}/publications/" style="color: inherit">{{ site.data.i18n.de.publications }}</a></h2>
{% include selected_papers.liquid %}

<div class="social">
<div class="contact-icons">{% social_links %}</div>
<div class="contact-note">{{ site.data.i18n.de.contact_note }}</div>
</div>
