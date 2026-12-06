---
layout: about
title: Hakkımda
permalink: /tr/
lang: tr
subtitle: Veri Bilimci & Makine Öğrenmesi Mühendisi · <a href='https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master'>Heidelberg Üniversitesi</a> yüksek lisans öğrencisi · <a href='https://eliza.school/'>ELIZA</a> bursiyeri

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>Heidelberg, Almanya</p>
    <a class="eliza-badge" href="https://eliza.school/" target="_blank" rel="noopener noreferrer">
    <img src="/assets/img/eliza_logo.png" alt="Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)">
    </a>
    <p class="eliza-caption">ELIZA Yüksek Lisans Bursiyeri</p>

# Updates, selected publications and contact links are rendered in the page body (below),
# so that their headings can be translated. Generated layout sections are switched off.
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

Perakende ve danışmanlık sektörlerinde dört yılı aşkın deneyime sahip bir makine öğrenmesi mühendisi ve veri bilimciyim.
Bu süreçte talep tahmini, müşteri segmentasyonu ve LLM tabanlı sistemler geliştirdim.

Ekim 2026'dan beri [Heidelberg Üniversitesi'nde Data and Computer Science yüksek lisans (M.Sc.)](https://www.uni-heidelberg.de/en/study/all-subjects/computer-science/data-and-computer-science-master) programında okuyorum.
Eğitimim, [Konrad Zuse School of Excellence in Learning and Intelligent Systems (ELIZA)](https://eliza.school/) tarafından verilen **ELIZA Yüksek Lisans Bursu** ile destekleniyor.
ELIZA, Almanya'daki yedi ELLIS birimini bir araya getiren ve DAAD tarafından finanse edilen bir lisansüstü okul; yüksek lisans bursu araştırma odaklı bir ödül.

Araştırma ilgi alanlarım derin üretici modeller ve büyük dil modelleri, bilgisayarlı görü ve zaman serisi analizi;
özellikle yaşam bilimlerindeki uygulamalarla ilgileniyorum. Son zamanlarda dil ve görüyü birleştiren modeller özellikle ilgimi çekiyor.

Heidelberg'den önce İstanbul'da [Boyner](https://www.boynergrup.com/)’de Kıdemli Veri Bilimci olarak çalıştım (2024–2026). Derin öğrenme ve zaman serisi modelleriyle
stok yenileme ve lojistik tahmin çalışmalarını yönettim, Whisper ve PyAnnote ile bir çağrı merkezi ses özetleme sistemi geliştirdim
ve müşteri hizmetleri süreçlerini otomatikleştirmek için Azure ve Spark üzerinde üretken yapay zekâ çözümleri devreye aldım. Daha önce
[Dogma Alares](https://dogmaalares.com/)’te Makine Öğrenmesi Mühendisi ve [Migros](https://www.migroskurumsal.com/)’ta Veri Bilimci olarak çalıştım.

2022'de [Galatasaray Üniversitesi Bilgisayar Mühendisliği](https://bm.gsu.edu.tr/tr) bölümünden (B.Sc.) bölüm üçüncüsü olarak mezun oldum.
Bitirme tezimde, sıralı hâle getirilmiş özgeçmiş verilerinden kariyer yollarını örüntü madenciliği ve makine öğrenmesiyle analiz ettim.

**Makine öğrenmesi, bilgisayarlı görü ve LLM alanlarında araştırma iş birliklerine, araştırma asistanlığına, staja ve öğrenciyken yarı zamanlı çalışabileceğim pozisyonlara açığım.**
Benimle [buradan](mailto:eremkaralar@hotmail.com) ya da LinkedIn üzerinden iletişime geçebilirsiniz.

Daha fazla ayrıntı için [deneyimler](/tr/experiences/) ve [yayınlar](/tr/publications/) sayfalarına bakabilirsiniz.

<script src="/assets/js/i18n-nav.js" defer></script>

<h2><a href="{{ site.data.i18n.tr.prefix }}/updates/" style="color: inherit">{{ site.data.i18n.tr.updates }}</a></h2>
<div class="news updates">
<table class="table table-sm table-borderless">
{% for u in site.data.updates %}{% assign d = u.date | split: '-' %}{% assign m = d[1] | plus: 0 | minus: 1 %}
<tr><th scope="row">{{ site.data.i18n.tr.months[m] }} {{ d[0] }}</th><td>{{ u.tr | markdownify | remove: '<p>' | remove: '</p>' }}</td></tr>
{% endfor %}
</table>
</div>

<h2><a href="{{ site.data.i18n.tr.prefix }}/publications/" style="color: inherit">{{ site.data.i18n.tr.publications }}</a></h2>
{% include selected_papers.liquid %}

<div class="social">
<div class="contact-icons">{% social_links %}</div>
<div class="contact-note">{{ site.data.i18n.tr.contact_note }}</div>
</div>
