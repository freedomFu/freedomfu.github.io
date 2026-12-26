---
layout: journal
title: 每日认知拓展
permalink: /journal/
description: 按核心问题、概念和学科浏览付彦铎的《每日认知拓展》，或在文章中搜索关键词。
---

<header class="page-header">
  <h1>{{ page.title }}</h1>
</header>

{% if site.posts.size > 0 %}
<div id="journal-index">
  <div class="journal-tools" role="search" aria-label="检索文章" hidden>
    <div class="journal-search">
      <label class="journal-query">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" aria-label="搜索问题、概念、学科、日期或篇号" placeholder="搜问题、概念、学科或篇号" autocomplete="off">
      </label>
      <label class="journal-scope"><input type="checkbox" data-src="{{ '/journal/search.json' | relative_url }}"> 包含正文</label>
    </div>
    <div class="journal-topics" role="group" aria-label="按学科筛选">
      <button type="button" data-topic="" aria-pressed="true">全部 <small>{{ site.posts.size }}</small></button>
      {% assign topics = site.tags | sort %}
      {% for topic in topics %}
      <button type="button" data-topic="{{ topic[0] | escape }}" aria-pressed="false">{{ topic[0] | escape }} <small>{{ topic[1].size }}</small></button>
      {% endfor %}
    </div>
  </div>
  <div class="journal-summary">
    <span role="status">共 {{ site.posts.size }} 篇</span>
    <button type="button" hidden>清除筛选</button>
  </div>
  <ul class="journal-list">
    {% for post in site.posts %}
    {% assign question = post.question %}
    {% if question == nil and post.content contains '<h1' %}
      {% assign question = post.content | split: '<h1' | slice: 1 | first | prepend: '<h1' | split: '</h1>' | first | strip_html %}
    {% endif %}
    <li class="journal-item" data-title="{{ post.title | escape }}">
      <div class="journal-date">
        <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%Y-%m-%d' }}</time>
        {% if question %}<span>{{ post.title | split: ' · ' | last | escape }}</span>{% endif %}
      </div>
      <div class="journal-item-body">
        <h2><a href="{{ post.url | relative_url }}">{{ question | default: post.title | escape }}</a></h2>
        {% if post.concept or post.tags.size > 0 %}
        <div class="journal-meta">
          {% if post.concept %}<strong>{{ post.concept | escape }}</strong>{% endif %}
          {% include journal-topics.html tags=post.tags %}
        </div>
        {% else %}
        <p class="journal-excerpt">{{ post.excerpt | strip_html | strip | truncate: 100 | escape }}</p>
        {% endif %}
        <p class="journal-excerpt" hidden></p>
      </div>
    </li>
    {% endfor %}
  </ul>
</div>

<script defer src="{{ '/assets/js/journal.js' | relative_url }}"></script>
{% else %}
<p class="journal-empty">暂无内容。</p>
{% endif %}
