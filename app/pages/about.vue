<script setup lang="ts">
import { projects, resumeFile } from '~/data/site'

useSeoMeta({ title: '关于我', description: '认识 ManHins，查看公开项目与简历信息。' })
const baseURL = useRuntimeConfig().app.baseURL
</script>

<template>
  <div class="inner-page">
    <PageIntro
      index="04"
      eyebrow="ABOUT"
      title="你好，我是 ManHins。"
      description="喜欢摄影，喜欢分享，也喜欢动手做点有趣的东西。"
    />

    <section class="about-lead reveal reveal-1">
      <div>
        <h2>很高兴在这里遇见你。</h2>
        <p>这是我的个人小站，把摄影、喜欢的事物和小工具放在一起。你可以从一张照片、一篇记录，或者一个 GitHub 项目开始认识我。</p>
        <a
          href="https://github.com/ManHins"
          class="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          <UIcon name="i-simple-icons-github" />访问 GitHub <UIcon name="i-lucide-arrow-up-right" />
        </a>
      </div>

      <dl class="about-facts">
        <div class="about-fact-row">
          <dt>Focus</dt>
          <dd>摄影 · 随记 · 代码</dd>
        </div>
        <div class="about-fact-row">
          <dt>GitHub</dt>
          <dd>@ManHins</dd>
        </div>
        <div class="about-fact-row">
          <dt>Repositories</dt>
          <dd>{{ projects.length }} 公开项目</dd>
        </div>
      </dl>
    </section>

    <section class="about-section reveal reveal-2">
      <div class="column-head">
        <h2>公开项目</h2>
        <a
          class="link-quiet"
          href="https://github.com/ManHins"
          target="_blank"
          rel="noopener noreferrer"
        >
          全部仓库 <UIcon name="i-lucide-arrow-up-right" />
        </a>
      </div>
      <a
        v-for="project in projects"
        :key="project.name"
        :href="project.url"
        target="_blank"
        rel="noopener noreferrer"
        class="editorial-row is-repo"
      >
        <div class="editorial-row-main">
          <span class="editorial-meta">
            <span class="brass-dot" />
            <span>{{ project.language }}</span>
          </span>
          <h3>{{ project.name }}</h3>
          <p>{{ project.description }}</p>
        </div>
        <UIcon
          name="i-lucide-arrow-up-right"
          class="editorial-arrow"
        />
      </a>
    </section>

    <section class="resume-row reveal reveal-3">
      <div>
        <p class="kicker">
          <span class="kicker-accent">CURRICULUM VITAE</span>
        </p>
        <h2>经历与简历</h2>
        <p>完整的个人介绍与简历正在整理，之后会更新在这里。</p>
      </div>
      <a
        v-if="resumeFile"
        class="btn btn-outline"
        :href="baseURL + resumeFile"
        download
      >
        下载简历 <UIcon name="i-lucide-download" />
      </a>
      <span
        v-else
        class="status-tag"
      >UPDATING</span>
    </section>
  </div>
</template>
