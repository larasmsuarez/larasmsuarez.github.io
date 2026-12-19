---
layout: page
permalink: /publications/
title: Articles
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<section class="about-section">
  <h2>In preparation</h2>
  <div class="publications">
    {% bibliography --group_by none --query @*[status=inpreparation,hide_from_articles!=true]* %}
  </div>
</section>

<section class="about-section">
  <h2>Preprints</h2>
  <div class="publications">
    {% bibliography --query @*[status=preprint,hide_from_articles!=true]* %}
  </div>
</section>
