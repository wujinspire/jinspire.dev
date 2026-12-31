---
layout: default
title: YouTube Videos
permalink: /videos
---

<div class="videos-page">
  <h1 data-lang="zh">YouTube 视频</h1>
  <h1 data-lang="en">YouTube Videos</h1>

  <p class="videos-intro" data-lang="zh">
    这里收录了我发布在
    <a href="https://www.youtube.com/@ez.encoder.academy" target="_blank" rel="noopener">EZ.Encoder Academy</a>
    的中文技术视频，主题包括 Lean 4 与数学证明、大模型底层算力与系统原理、Ilya Sutskever Top 30 论文精读和硅谷 AI 创业观察。部分视频配有交互式讲义。
  </p>
  <p class="videos-intro" data-lang="en">
    A collection of my Chinese-language technical talks published on
    <a href="https://www.youtube.com/@ez.encoder.academy" target="_blank" rel="noopener">EZ.Encoder Academy</a>,
    covering mathematical proofs in Lean 4, GPU and LLM systems, Ilya Sutskever's Top 30 papers,
    and Silicon Valley AI startups.
    Interactive English slides are available for the GEMM talk.
  </p>

  <div class="video-list">
    {% include lean-video.html heading="h2" %}

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=4_y7HIGa1bk"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="{{ '/assets/images/artifacts/gemm-zh.png' | relative_url }}"
          alt="矩阵乘法 GEMM · 大模型的心脏"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2026年12月13日 · 27:37</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=4_y7HIGa1bk" target="_blank" rel="noopener">
            大模型背后的真正主角：同样算矩阵乘法，GPU 上速度为什么能差出 75 倍？
          </a>
        </h2>
        <p class="artifact-feature__desc">
          大模型吐出的每一个 token，背后都是 GPU 狂飙的矩阵乘法。从 4×4 手算例子、GPU 硬件层级、算子融合到 Roofline 模型一图打通。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=4_y7HIGa1bk"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
          <a
            href="{{ '/slides/?deck=gemm' | relative_url }}"
            class="artifact-link"
            target="_blank"
            rel="noopener"
          >中文讲义 →</a>
          <a
            href="{{ '/slides/?deck=gemm-en' | relative_url }}"
            class="artifact-link"
            target="_blank"
            rel="noopener"
          >EN Slides →</a>
        </div>
      </div>
    </div>

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=CFh-tEf0QGU"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="https://i.ytimg.com/vi/CFh-tEf0QGU/maxresdefault.jpg"
          alt="Flash Attention 深度拆解"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2026年06月04日 · 70:24</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=CFh-tEf0QGU" target="_blank" rel="noopener">
            打破长上下文内存瓶颈！深入拆解 Flash Attention 如何降维平方复杂度
          </a>
        </h2>
        <p class="artifact-feature__desc">
          从 GPU HBM 与 SRAM 的带宽墙出发，硬核拆解 Flash Attention 的分块计算（Tiling）、Online Softmax 与 IO 复杂度优化。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=CFh-tEf0QGU"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
        </div>
      </div>
    </div>

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=OrwnTBAsXYk"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="https://i.ytimg.com/vi/OrwnTBAsXYk/maxresdefault.jpg"
          alt="盘点 2025 年硅谷十大 AI 创业公司"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2025年12月29日 · 16:13</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=OrwnTBAsXYk" target="_blank" rel="noopener">
            盘点 2025 年硅谷十大 AI 创业公司
          </a>
        </h2>
        <p class="artifact-feature__desc">
          盘点 2025 年硅谷最具代表性的十家 AI 创业公司，梳理背后的技术路线、产品形态与行业竞争格局。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=OrwnTBAsXYk"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
        </div>
      </div>
    </div>

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=PfI7R-MQRpE"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="https://i.ytimg.com/vi/PfI7R-MQRpE/maxresdefault.jpg"
          alt="Ilya Top 30 GPipe 流水线并行"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2025年12月03日 · 11:22</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=PfI7R-MQRpE" target="_blank" rel="noopener">
            [Ilya Top 30] 流水线并行开山之作 GPipe（第 9 篇）
          </a>
        </h2>
        <p class="artifact-feature__desc">
          Ilya Sutskever 推荐第 9 篇：用微批次流水线并行与激活重计算突破单卡显存墙，奠定超大模型分布式训练基础。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=PfI7R-MQRpE"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
        </div>
      </div>
    </div>

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=upr6twBEK6k"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="https://i.ytimg.com/vi/upr6twBEK6k/maxresdefault.jpg"
          alt="Ilya Top 30 Scaling Laws"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2025年10月21日 · 44:31</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=upr6twBEK6k" target="_blank" rel="noopener">
            [Ilya Top 30] 精讲 Scaling Laws｜“大力出奇迹”还成立吗？（第 22 篇）
          </a>
        </h2>
        <p class="artifact-feature__desc">
          Ilya Sutskever 推荐第 22 篇：拆解算力、参数量与数据量的幂律关系，理解大模型缩放定律背后的核心直觉。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=upr6twBEK6k"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
        </div>
      </div>
    </div>

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=E3gyD59YZCc"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="https://i.ytimg.com/vi/E3gyD59YZCc/maxresdefault.jpg"
          alt="Ilya Top 30 Karpathy RNN"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2025年09月09日 · 33:31</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=E3gyD59YZCc" target="_blank" rel="noopener">
            [Ilya Top 30] Andrej Karpathy 的经典博客：RNN 的惊人效果（第 2 篇）
          </a>
        </h2>
        <p class="artifact-feature__desc">
          Ilya Sutskever 推荐第 2 篇：重读 Karpathy 的《The Unreasonable Effectiveness of RNNs》，回到序列生成建模的直觉起点。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=E3gyD59YZCc"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
        </div>
      </div>
    </div>

    <div class="artifact-feature">
      <a
        href="https://www.youtube.com/watch?v=yukH6wUAX58"
        class="artifact-feature__thumb"
        target="_blank"
        rel="noopener"
      >
        <img
          src="https://i.ytimg.com/vi/yukH6wUAX58/maxresdefault.jpg"
          alt="Ilya Top 30 复杂熵"
          loading="lazy"
        >
      </a>
      <div class="artifact-feature__body">
        <div class="video-meta">2025年09月04日 · 33:26</div>
        <h2 class="artifact-feature__title">
          <a href="https://www.youtube.com/watch?v=yukH6wUAX58" target="_blank" rel="noopener">
            [Ilya Top 30] 复杂熵：复杂动力学第一法则（第 1 篇）
          </a>
        </h2>
        <p class="artifact-feature__desc">
          Ilya Sutskever 推荐第 1 篇：从咖啡与牛奶混合的经典思想实验出发，理解混沌、秩序与复杂度之间的演化规律。
        </p>
        <div class="artifact-links">
          <a
            href="https://www.youtube.com/watch?v=yukH6wUAX58"
            class="artifact-link artifact-link--primary"
            target="_blank"
            rel="noopener"
          >YouTube 观看 ↗</a>
        </div>
      </div>
    </div>
  </div>

  <div class="videos-back">
    <a href="{{ '/artifacts' | relative_url }}" class="back-link" data-lang="zh">← 返回项目</a>
    <a href="{{ '/artifacts' | relative_url }}" class="back-link" data-lang="en">← Back to Artifacts</a>
  </div>
</div>
