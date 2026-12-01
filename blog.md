---
layout: default
title: Blog
permalink: /blog/
description: "Notes on modern C++, systems programming, performance, concurrency, and deep learning."
---

{% assign all_tags = site.posts | map: 'tags' | join: '|' | split: '|' | uniq | sort %}

<div class="blog-index">
  <header class="blog-header">
    <h1 class="dynamic-title" data-toc-skip>Blog</h1>
    <p class="blog-subtitle">Notes on modern C++, systems programming, performance, concurrency, and deep learning.</p>
  </header>

  <div class="blog-filters" role="group" aria-label="Filter posts by tag">
    <button type="button" class="blog-filter is-active" data-filter="all" aria-pressed="true">All</button>
    {% for tag in all_tags %}
      {% assign tag_slug = tag | slugify %}
      {% if tag != '' %}
        <button type="button" class="blog-filter" data-filter="{{ tag_slug }}">{{ tag }}</button>
      {% endif %}
    {% endfor %}
  </div>

  <div class="blog-list">
    {% for post in site.posts %}
      <article class="blog-card" data-tags="{% for tag in post.tags %}{{ tag | slugify }} {% endfor %}">
        {% assign preview = post.image.path | default: post.image %}
        {% if preview %}
          <a
            class="blog-card-thumb"
            href="{{ post.url | relative_url }}"
            aria-label="Read {{ post.title | escape }}"
            style="background-image: url('{{ preview | relative_url }}');"
          ></a>
        {% endif %}

        <div class="blog-card-meta">
          <span>{{ post.date | date: '%b %-d, %Y' }}</span>
          <span class="blog-meta-dot">&middot;</span>
          {% include read-time.html content=post.content prompt=false lang='en' %}
          <span class="blog-meta-dot">&middot;</span>
          <span class="post-views" data-view-key="{{ post.view_key | default: post.slug }}">
            <i class="fas fa-eye fa-fw"></i>
            <span class="view-count">&mdash;</span>
            <span class="view-label">views</span>
          </span>
        </div>

        <h2 class="blog-card-title">
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        </h2>

        {% if post.description %}
          <p class="blog-card-desc">{{ post.description }}</p>
        {% elsif post.excerpt %}
          <p class="blog-card-desc">{{ post.excerpt | strip_html | normalize_whitespace | truncatewords: 46 }}</p>
        {% endif %}

        <div class="blog-card-footer">
          <div class="blog-card-tags">
            {% for tag in post.tags %}
              <span class="blog-tag">{{ tag }}</span>
            {% endfor %}
          </div>
          <a class="blog-card-link" href="{{ post.url | relative_url }}">Read post &rarr;</a>
        </div>
      </article>
    {% endfor %}
  </div>

  <p class="blog-empty" hidden>No posts match this filter.</p>
</div>

<script src="{{ '/assets/js/blog-filter.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/views.js' | relative_url }}" data-namespace="{{ site.views.namespace | default: 'roshaniruku-github-io' }}" defer></script>
