<script setup lang="ts">
useSeoMeta({ title: '分享', description: 'ManHins 的随记、收藏和建站记录。' })
const { data: posts } = await useAsyncData('journal-posts', () => queryCollection('blog').order('date', 'DESC').all())
const resources = [
  { num: '01', name: 'Nuxt Portfolio', description: '这个小站的设计起点。', url: 'https://github.com/nuxt-ui-templates/portfolio' },
  { num: '02', name: 'GitHub Pages', description: '给个人网站一个公开的地址。', url: 'https://docs.github.com/pages' },
  { num: '03', name: 'FastAPI', description: '未来扩展 Python 小工具的备选。', url: 'https://fastapi.tiangolo.com/' }
]
</script>

<template>
  <div class="inner-page">
    <PageIntro
      index="02"
      eyebrow="NOTES & FINDS"
      title="值得留下来的。"
      description="随记、收藏，还有一些想分享给你的东西。"
    />

    <section class="journal-list reveal reveal-1">
      <NuxtLink
        v-for="post in posts"
        :key="post.path"
        :to="post.path"
        class="journal-entry"
      >
        <div class="journal-date">
          <span>{{ post.date }}</span>
          <span class="journal-cat">{{ post.category }}</span>
        </div>
        <div>
          <h2>{{ post.title }}</h2>
          <p>{{ post.description }}</p>
        </div>
        <UIcon name="i-lucide-arrow-up-right" />
      </NuxtLink>
    </section>

    <section class="bookmarks-band reveal reveal-2">
      <div class="band-header">
        <div>
          <p class="kicker">
            <span class="kicker-accent">REFERENCES</span>
            <span>BOOKMARKS</span>
          </p>
          <h2>建站时用到的参考</h2>
        </div>
      </div>
      <div class="directory-grid">
        <a
          v-for="item in resources"
          :key="item.name"
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          class="directory-col"
        >
          <span class="directory-num">{{ item.num }}</span>
          <h3 class="directory-title">{{ item.name }}</h3>
          <p class="directory-desc">{{ item.description }}</p>
          <span class="directory-action">访问链接 <UIcon name="i-lucide-arrow-up-right" /></span>
        </a>
      </div>
    </section>

    <div class="quiet-note">
      <span class="brass-dot" />
      <p>书、电影、音乐和其他喜欢的事物，慢慢补进来。</p>
    </div>
  </div>
</template>
