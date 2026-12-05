---
layout: page
title: Activities and Talks
permalink: /activities/
nav: true
nav_order: 3
_styles: ".post-header .post-title {\n  font-size: 0.875rem;\n}\narticle .about-section h2 {\n  font-size: 1rem;\n  font-weight: 400;\n}"
---

<section class="about-section">
  <h2>Upcoming activities</h2>
  {% if site.data.upcoming_activities and site.data.upcoming_activities.size > 0 %}
    {% include talks.liquid talks=site.data.upcoming_activities %}
  {% endif %}
</section>

{% if site.data.conferences and site.data.conferences.size > 0 %}

  <section class="about-section">
    <h2>Conferences</h2>
    {% include talks.liquid talks=site.data.conferences %}
  </section>
{% endif %}

{% if site.data.seminar_talks and site.data.seminar_talks.size > 0 %}

  <section class="about-section">
    <h2>Seminar Talks</h2>
    {% include talks.liquid talks=site.data.seminar_talks %}
  </section>
{% endif %}
