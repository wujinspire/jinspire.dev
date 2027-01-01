---
layout: default
title: YouTube Videos
permalink: /videos
---

<div class="videos-page">
  <h1 data-lang="zh">YouTube 视频</h1>
  <h1 data-lang="en">YouTube Videos</h1>

  {% for channel in site.youtube_channels %}
  <div class="artifact-links artifact-links--center" data-lang="{{ channel.lang }}">
    <a href="{{ channel.url }}" class="artifact-link artifact-link--primary"
       target="_blank" rel="noopener">{{ channel.label }} ↗</a>
  </div>
  {% endfor %}

  <p class="videos-intro" data-lang="zh">
    这里收录了我的中文技术视频，主题包括 Lean 4 与数学证明、大模型底层算力与系统原理、
    Ilya Sutskever Top 30 论文精读和硅谷 AI 创业观察。部分视频配有交互式讲义。
  </p>

  <div class="video-list">
    {% for video in site.data.videos %}
    <div class="artifact-feature" data-lang="{{ video.lang }}">
      <a href="{{ video.url }}" class="artifact-feature__thumb" target="_blank" rel="noopener">
        <img src="{{ video.cover | relative_url }}" alt="{{ video.alt | escape }}" loading="lazy">
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">{{ video.date_label }} · {{ video.duration }}</div>
        <h2 class="artifact-feature__title">
          <a href="{{ video.url }}" target="_blank" rel="noopener">{{ video.title | escape }}</a>
        </h2>
        <p class="artifact-feature__desc">{{ video.description | escape }}</p>
        <div class="artifact-links">
          <a href="{{ video.url }}" class="artifact-link artifact-link--primary"
             target="_blank" rel="noopener">
            {% if video.lang == 'zh' %}YouTube 观看{% else %}Watch on YouTube{% endif %} ↗
          </a>
          {% if video.slides %}
          <a href="{{ '/slides/' | relative_url }}?deck={{ video.slides }}" class="artifact-link"
             target="_blank" rel="noopener">中文讲义 →</a>
          <a href="{{ '/slides/' | relative_url }}?deck={{ video.slides }}-en" class="artifact-link"
             target="_blank" rel="noopener">EN Slides →</a>
          {% endif %}
        </div>
      </div>
    </div>
    {% endfor %}
  </div>

  <div class="videos-back">
    <a href="{{ '/artifacts' | relative_url }}" class="back-link" data-lang="zh">← 返回项目</a>
    <a href="{{ '/artifacts' | relative_url }}" class="back-link" data-lang="en">← Back to Artifacts</a>
  </div>
</div>
