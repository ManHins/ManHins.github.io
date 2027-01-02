<script setup lang="ts">
import { Motion } from 'motion-v'
import { featuredPhotoIds, filmPairs, photos, projects } from '~/data/site'
import { REVEAL_TRANSITION } from '~/utils/motion'
import { resolveAssetSrc } from '~/utils/photoPalette'

const baseURL = useRuntimeConfig().app.baseURL
const hasDemoPhotos = computed(() => photos.some(photo => photo.demo))
const featuredPhotos = computed(() => {
  const picked = featuredPhotoIds
    .map(id => photos.find(photo => photo.id === id))
    .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo))
  return picked.length ? picked : photos.slice(0, 4)
})
useSeoMeta({ title: '首页' })
const { data: posts } = await useAsyncData('home-posts', () => queryCollection('blog').order('date', 'DESC').limit(2).all())
</script>

<template>
  <div>
    <section class="hero">
      <div class="hero-top reveal">
        <p class="kicker">
          <span class="kicker-accent">MANHINS</span>
          <span>PERSONAL ARCHIVE</span>
        </p>
        <span class="hero-coord">PHOTOGRAPHY · NOTES · TOOLS</span>
      </div>

      <h1 class="hero-title">
        <span class="line-mask"><span class="line-mask-inner">把喜欢的事，</span></span>
        <span class="line-mask"><span class="line-mask-inner delay-1 hero-title-muted">慢慢记下来。</span></span>
      </h1>

      <div class="hero-footer reveal reveal-2">
        <p class="hero-bio">
          你好，我是 ManHins。这里是一个安静、克制的个人空间——用镜头收藏日常光影，用文字留住片段思考，也动手做一些能直接打开使用的小工具。
        </p>
        <div class="hero-actions">
          <NuxtLink
            class="btn btn-primary"
            to="/photography"
          >
            浏览相册 <UIcon name="i-lucide-arrow-up-right" />
          </NuxtLink>
          <NuxtLink
            class="link-quiet"
            to="/about"
          >
            关于我 <UIcon name="i-lucide-arrow-right" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <section
      class="gallery-preview"
      aria-label="相册版式预览"
    >
      <div class="plate-strip">
        <NuxtLink
          v-for="(photo, index) in featuredPhotos"
          :key="photo.id"
          :to="`/photography?photo=${photo.id}`"
          class="plate plate-reveal"
          :style="{ animationDelay: `${140 + index * 75}ms` }"
        >
          <div class="plate-frame">
            <img
              :src="resolveAssetSrc(baseURL, photo.src)"
              :alt="photo.alt"
              :width="photo.width || 360"
              :height="photo.height || 480"
              :fetchpriority="index < 2 ? 'high' : 'auto'"
            >
          </div>
          <div class="plate-caption">
            <span class="plate-title">{{ photo.title }}</span>
            <span class="plate-index">{{ photo.location ? `${photo.category} · ${photo.id}` : photo.id }}</span>
          </div>
        </NuxtLink>
      </div>
      <div class="preview-colophon reveal reveal-3">
        <span class="preview-colophon-note">
          <span class="brass-dot" />{{ hasDemoPhotos ? '相册版式预览 · 当前为模板示例影像，个人作品待更新' : `《Japan 2024》实拍画册 · 共 ${photos.length} 幅作品，含 ${filmPairs.length} 组胶片数码对照` }}
        </span>
        <div class="colophon-links">
          <NuxtLink
            to="/photography?mode=compare"
            class="link-quiet"
          >
            一半胶片一半数码 <UIcon name="i-lucide-sliders-horizontal" />
          </NuxtLink>
          <NuxtLink
            to="/photography"
            class="link-quiet"
          >
            查看全部影像 <UIcon name="i-lucide-arrow-right" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <Motion
      as="section"
      class="band"
      :initial="{ opacity: 0, y: 20 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.16 }"
      :transition="REVEAL_TRANSITION"
    >
      <div class="band-header">
        <div>
          <p class="kicker">
            <span class="kicker-accent">01</span>
            <span>DIRECTORY</span>
          </p>
          <h2>这里有什么</h2>
        </div>
        <p class="band-note">
          生活、想法与一点克制的创造力。
        </p>
      </div>

      <div class="directory-grid">
        <NuxtLink
          to="/photography"
          class="directory-col"
        >
          <span class="directory-num">01</span>
          <h3 class="directory-title">
            光影之间
          </h3>
          <p class="directory-desc">
            把看见的风景与日常切片，留作可以反复重温的影像档案。
          </p>
          <span class="directory-action">摄影相册 <UIcon name="i-lucide-arrow-up-right" /></span>
        </NuxtLink>

        <NuxtLink
          to="/journal"
          class="directory-col"
        >
          <span class="directory-num">02</span>
          <h3 class="directory-title">
            值得分享
          </h3>
          <p class="directory-desc">
            关于建站、阅读与灵感的随记，以及值得留存的参考收藏。
          </p>
          <span class="directory-action">随记与收藏 <UIcon name="i-lucide-arrow-up-right" /></span>
        </NuxtLink>

        <NuxtLink
          to="/lab"
          class="directory-col"
        >
          <span class="directory-num">03</span>
          <h3 class="directory-title">
            好奇心实验室
          </h3>
          <p class="directory-desc">
            把零散的想法做成打开就能用的轻量工具，无需注册登录。
          </p>
          <span class="directory-action">打开实验室 <UIcon name="i-lucide-arrow-up-right" /></span>
        </NuxtLink>
      </div>
    </Motion>

    <Motion
      as="section"
      class="band split-grid"
      :initial="{ opacity: 0, y: 20 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.16 }"
      :transition="REVEAL_TRANSITION"
    >
      <div>
        <div class="column-head">
          <h2>最近记录</h2>
          <NuxtLink
            class="link-quiet"
            to="/journal"
          >
            全部 <UIcon name="i-lucide-arrow-up-right" />
          </NuxtLink>
        </div>
        <NuxtLink
          v-for="post in posts"
          :key="post.path"
          :to="post.path"
          class="editorial-row"
        >
          <div class="editorial-row-main">
            <span class="editorial-meta">
              <span>{{ post.date }}</span>
              <span>·</span>
              <span>{{ post.category }}</span>
            </span>
            <h3>{{ post.title }}</h3>
            <p>{{ post.description }}</p>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="editorial-arrow"
          />
        </NuxtLink>
      </div>

      <div>
        <div class="column-head">
          <h2>开源项目</h2>
          <a
            class="link-quiet"
            href="https://github.com/ManHins"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <UIcon name="i-lucide-arrow-up-right" />
          </a>
        </div>
        <a
          v-for="project in projects"
          :key="project.name"
          class="editorial-row is-repo"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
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
      </div>
    </Motion>

    <Motion
      as="section"
      class="closing-band"
      :initial="{ opacity: 0, y: 18 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.25 }"
      :transition="REVEAL_TRANSITION"
    >
      <p class="closing-quote">
        不急着定义自己。<br>
        <strong>先记录，先尝试，先喜欢。</strong>
      </p>
      <NuxtLink
        to="/about"
        class="btn btn-outline"
      >
        更多关于我 <UIcon name="i-lucide-arrow-up-right" />
      </NuxtLink>
    </Motion>
  </div>
</template>
