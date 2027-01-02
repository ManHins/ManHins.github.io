<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { photos } from '~/data/site'
import { EASE_DRAWER, EASE_OUT, SPRING_LAYOUT, SPRING_TAB } from '~/utils/motion'

useSeoMeta({
  title: '摄影',
  description: 'ManHins 的相册。用影像收藏日常，个人摄影作品即将更新。'
})

const baseURL = useRuntimeConfig().app.baseURL
const category = ref('全部')
const categories = ['全部', ...new Set(photos.map(photo => photo.category))]
const filtered = computed(() => photos.filter(photo => category.value === '全部' || photo.category === category.value))
const selected = ref<(typeof photos)[number] | null>(null)
const slideDirection = ref(1)
const selectedIndex = computed(() => filtered.value.findIndex(photo => photo.id === selected.value?.id))
const dialog = useTemplateRef('lightbox')

async function openPhoto(photo: (typeof photos)[number]) {
  slideDirection.value = 0
  selected.value = photo
  await nextTick()
  dialog.value?.showModal()
}

function closePhoto() {
  dialog.value?.close()
}

function handleBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) closePhoto()
}

function stepPhoto(direction: number) {
  slideDirection.value = direction
  const index = filtered.value.findIndex(photo => photo.id === selected.value?.id)
  selected.value = filtered.value[(index + direction + filtered.value.length) % filtered.value.length] ?? null
}

function handleKey(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepPhoto(1)
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepPhoto(-1)
  }
}
</script>

<template>
  <div class="inner-page">
    <PageIntro
      index="01"
      eyebrow="PHOTOGRAPHY"
      title="一些想留住的瞬间。"
      description="按下快门，让平常的一刻多停留一会儿。"
    />

    <div class="gallery-toolbar reveal reveal-1">
      <div
        class="filter-tabs"
        role="group"
        aria-label="相册分类"
      >
        <button
          v-for="item in categories"
          :key="item"
          :class="{ selected: category === item }"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
          <Motion
            v-if="category === item"
            layout-id="gallery-filter-line"
            as="span"
            class="spring-underline"
            :transition="SPRING_TAB"
            aria-hidden="true"
          />
        </button>
      </div>
      <div class="gallery-meta-right">
        <span>{{ String(filtered.length).padStart(2, '0') }} / {{ String(photos.length).padStart(2, '0') }}</span>
        <span>DEMO ARCHIVE</span>
      </div>
    </div>

    <div class="photo-grid">
      <AnimatePresence mode="popLayout">
        <Motion
          v-for="(photo, index) in filtered"
          :key="photo.id"
          layout
          as="div"
          :initial="{ opacity: 0, scale: 0.96, y: 12 }"
          :animate="{ opacity: 1, scale: 1, y: 0 }"
          :exit="{ opacity: 0, scale: 0.96 }"
          :transition="{ layout: SPRING_LAYOUT, duration: 0.42, delay: Math.min(index * 0.04, 0.2), ease: EASE_DRAWER }"
        >
          <button
            class="gallery-photo"
            @click="openPhoto(photo)"
          >
            <div class="gallery-image">
              <img
                :src="baseURL + photo.src"
                :alt="photo.alt"
                loading="lazy"
                width="480"
                height="640"
              >
            </div>
            <span class="photo-info">
              <strong>{{ photo.title }}</strong>
              <span>{{ photo.category }} · {{ photo.id }}</span>
            </span>
          </button>
        </Motion>
      </AnimatePresence>
    </div>

    <div class="gallery-footnote">
      <span class="brass-dot" />
      <p>相册正在准备中。当前展示为 Nuxt Portfolio 模板示例影像，用于预览版式，个人摄影作品整理后将替换上线。</p>
    </div>

    <dialog
      ref="lightbox"
      class="lightbox"
      aria-labelledby="lightbox-title"
      @keydown="handleKey"
      @click="handleBackdrop"
    >
      <div
        v-if="selected"
        class="lightbox-content"
      >
        <button
          class="lightbox-close icon-button"
          aria-label="关闭大图"
          autofocus
          @click="closePhoto"
        >
          <UIcon name="i-lucide-x" />
        </button>
        <div class="lightbox-stage">
          <AnimatePresence mode="wait">
            <Motion
              :key="selected.id"
              as="img"
              :src="baseURL + selected.src"
              :alt="selected.alt"
              :initial="{ opacity: 0, x: slideDirection * 18, scale: 0.985 }"
              :animate="{ opacity: 1, x: 0, scale: 1 }"
              :exit="{ opacity: 0, x: slideDirection * -14, scale: 0.99 }"
              :transition="{ duration: 0.24, ease: EASE_OUT }"
            />
          </AnimatePresence>
        </div>
        <div class="lightbox-caption">
          <div>
            <h2 id="lightbox-title">
              {{ selected.title }}
            </h2>
            <p>{{ selected.demo ? '模板示例影像 · 非本人作品' : selected.category }}</p>
          </div>
          <div class="lightbox-controls">
            <span class="lightbox-counter">
              {{ String(selectedIndex + 1).padStart(2, '0') }} / {{ String(filtered.length).padStart(2, '0') }}
            </span>
            <button
              class="icon-button"
              aria-label="上一张照片"
              @click="stepPhoto(-1)"
            >
              <UIcon name="i-lucide-arrow-left" />
            </button>
            <button
              class="icon-button"
              aria-label="下一张照片"
              @click="stepPhoto(1)"
            >
              <UIcon name="i-lucide-arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>
