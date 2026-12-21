---
layout: journal
title: 认知边界扩展
permalink: /journal/
description: 认知边界扩展——付彦铎的日常思考与笔记。
---

<header class="page-header">
  <h1>认知边界扩展</h1>
  <p>日常思考与笔记。</p>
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
<p class="journal-empty">暂无内容。</p>
{% endif %}
