---
layout: journal
title: Journal
permalink: /journal/
description: Daily notes and diary entries by Yanduo Fu.
---

<header class="page-header">
  <h1>Journal</h1>
  <p>Daily notes and diary entries.</p>
</header>

{% if site.posts.size > 0 %}
<ul class="journal-list">
  {% for post in site.posts %}
  <li class="journal-item">
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%Y-%m-%d' }}</time>
    <div class="journal-item-body">
      <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
      {% assign excerpt = post.excerpt | strip_html | strip_newlines | strip %}
      {% if excerpt != '' %}<p class="journal-excerpt">{{ excerpt }}</p>{% endif %}
    </div>
  </li>
  {% endfor %}
</ul>
{% else %}
<p class="journal-empty">No entries yet.</p>
{% endif %}
