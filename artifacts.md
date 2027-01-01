---
layout: default
title: Artifacts
---

<div class="projects-page">
  <h1 data-lang="en">Artifacts</h1>
  <h1 data-lang="zh">项目</h1>
  <p class="projects-desc" data-lang="en">Writing & creative projects</p>
  <p class="projects-desc" data-lang="zh">写作与创意项目</p>

  <div class="projects-grid">
    {% for channel in site.youtube_channels %}
    {% assign videos = site.data.videos | where: 'lang', channel.lang %}
    {% assign covers = 4 %}
    {% if videos.size < 4 %}{% assign covers = 2 %}{% endif %}
    <div class="project-card project-card--videos" data-lang="{{ channel.lang }}">
      <a href="{{ '/videos' | relative_url }}" class="video-collection">
        <div class="project-card__art video-grid">
          {% for video in videos limit:covers %}
          <img src="{{ video.cover | relative_url }}" alt="" loading="lazy">
          {% endfor %}
        </div>
        <h2>
          {% include youtube-icon.html %}
          {% if channel.lang == 'zh' %}视频列表{% else %}Videos{% endif %}
        </h2>
        <p>
          {% if channel.lang == 'zh' %}全部 {{ videos.size }} 期{% else %}All videos{% endif %} →
        </p>
      </a>
      {% if channel.lang == 'zh' %}
      <a href="{{ '/slides/?deck=gemm' | relative_url }}" target="_blank" rel="noopener">
        GEMM 交互讲义 ↗
      </a>
      {% else %}
      <a href="{{ '/slides/?deck=gemm-en' | relative_url }}" target="_blank" rel="noopener">
        GEMM interactive slides ↗
      </a>
      {% endif %}
    </div>
    {% endfor %}

    <a href="https://fiction.jinspire.dev/zh/" class="project-card" data-lang="zh" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/fiction.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>关于AI的原创科幻小说</h2>
      <p>War of AI · 朝花夕拾AI篇 · 短篇科幻</p>
    </a>

    <a href="https://wuyantonglun.jinspire.dev" class="project-card" data-lang="zh" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/wuyantonglun.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>《物演通论》深度解析</h2>
      <p>递弱代偿 · 王东岳——当代最伟大的哲学家 · 180 章精要解读</p>
    </a>

    <a href="https://cube.jinspire.dev" class="project-card" data-lang="zh" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/cube.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>魔方训练器</h2>
      <p>竞速魔方识别训练 · PLL · OLL · F2L</p>
    </a>

    <a href="https://quiz.jinspire.dev" class="project-card" data-lang="zh" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/quizify.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>Quizify 知识测验</h2>
      <p>选择题形式的概念闪卡</p>
    </a>

    <a href="https://fiction.jinspire.dev" class="project-card" data-lang="en" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/fiction.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>AI Sci-Fi Stories</h2>
      <p>War of AI · Short stories about AI and humanity</p>
    </a>

    <a href="https://cube.jinspire.dev" class="project-card" data-lang="en" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/cube.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>Cube Trainer</h2>
      <p>Recognition training for speedcubing · PLL · OLL · F2L</p>
    </a>

    <a href="https://quiz.jinspire.dev" class="project-card" data-lang="en" target="_blank" rel="noopener">
      <img class="project-card__art" src="{{ '/assets/images/artifacts/quizify.jpg' | relative_url }}" alt="" loading="lazy">
      <h2>Quizify</h2>
      <p>Conceptual flashcards in multiple-choice format</p>
    </a>
  </div>
</div>
