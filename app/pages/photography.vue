<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { filmPairs, photos } from '~/data/site'
import type { PhotoItem } from '~/data/site'
import { EASE_DRAWER, EASE_OUT, SPRING_LAYOUT, SPRING_TAB } from '~/utils/motion'
import { extractImagePalette, resolveAssetSrc } from '~/utils/photoPalette'

const hasDemoPhotos = computed(() => photos.some(photo => photo.demo))
const filmCount = computed(() => photos.filter(photo => photo.medium === 'film').length)
const digitalCount = computed(() => photos.filter(photo => photo.medium === 'digital').length)

useSeoMeta({
  title: '摄影 · Japan 2024',
  description: `ManHins 的《Japan 2024》摄影画册，共收录 ${photos.length} 张作品及 ${filmPairs.length} 组数码与 Kodak Ektachrome 5294 胶片同景对照。`
})

const route = useRoute()
const baseURL = useRuntimeConfig().app.baseURL

type ViewMode = 'grid' | 'sheet' | 'frame' | 'compare'
const viewModes: { id: ViewMode, label: string }[] = [
  { id: 'grid', label: 'GRID' },
  { id: 'sheet', label: 'SHEET' },
  { id: 'frame', label: 'FRAME' },
  { id: 'compare', label: 'COMPARE' }
]
const viewMode = ref<ViewMode>('grid')

type MediumFilter = 'all' | 'film' | 'digital'
const mediumFilter = ref<MediumFilter>('all')

const category = ref('全部')
const categories = ['全部', ...new Set(photos.map(photo => photo.category))]
const filtered = computed(() => photos.filter((photo) => {
  const catOk = category.value === '全部' || photo.category === category.value
  const medOk = mediumFilter.value === 'all' || photo.medium === mediumFilter.value
  return catOk && medOk
}))

const activePhoto = ref<PhotoItem | null>(photos[0] ?? null)
const selected = ref<PhotoItem | null>(null)
const slideDirection = ref(1)
const dialog = useTemplateRef('lightbox')

const palettes = ref<Record<string, string[]>>({})
const copiedHex = ref('')
let copyTimer: ReturnType<typeof setTimeout> | undefined

function photoSrc(photo: PhotoItem) {
  return resolveAssetSrc(baseURL, photo.src)
}

function photoMetaLine(photo: PhotoItem) {
  const parts: string[] = []
  if (photo.location) parts.push(photo.location)
  if (photo.year) parts.push(photo.year)
  if (!parts.length) parts.push(photo.category)
  return parts.join(' · ')
}

function photoTechLine(photo: PhotoItem) {
  const parts: string[] = []
  if (photo.camera) parts.push(photo.camera)
  if (photo.exif) parts.push(photo.exif)
  if (photo.page) parts.push(`BOOK P.${String(photo.page).padStart(2, '0')}`)
  if (parts.length) return parts.join(' · ')
  return photo.demo ? 'TEMPLATE PLATE · 模板示例影像' : 'DIGITAL ARCHIVE'
}

async function ensurePalette(photo: PhotoItem | null) {
  if (!photo || !import.meta.client) return
  if (photo.palette?.length) {
    palettes.value[photo.id] = photo.palette
    return
  }
  if (palettes.value[photo.id]?.length) return
  const extracted = await extractImagePalette(photoSrc(photo))
  if (extracted.length) {
    palettes.value[photo.id] = extracted
  }
}

function getPalette(photo: PhotoItem | null): string[] {
  if (!photo) return []
  return photo.palette?.length ? photo.palette : (palettes.value[photo.id] ?? [])
}

async function copyHex(hex: string) {
  try {
    await navigator.clipboard.writeText(hex)
    copiedHex.value = hex
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedHex.value = ''
    }, 1500)
  } catch {
    copiedHex.value = ''
  }
}

const activeIndex = computed(() => {
  const idx = filtered.value.findIndex(photo => photo.id === activePhoto.value?.id)
  return idx >= 0 ? idx : 0
})

const selectedIndex = computed(() => {
  const idx = filtered.value.findIndex(photo => photo.id === selected.value?.id)
  return idx >= 0 ? idx : 0
})

watch(filtered, (list) => {
  if (!list.length) {
    activePhoto.value = null
    return
  }
  if (!activePhoto.value || !list.some(p => p.id === activePhoto.value?.id)) {
    activePhoto.value = list[0] ?? null
  }
})

watch(activePhoto, (photo) => {
  ensurePalette(photo)
})

watch(selected, (photo) => {
  ensurePalette(photo)
})

function selectCategory(item: string) {
  category.value = item
  if (item === '一半胶片一半数码') {
    viewMode.value = 'compare'
  } else if (viewMode.value === 'compare') {
    viewMode.value = 'grid'
  }
}

function selectViewMode(mode: ViewMode) {
  viewMode.value = mode
  if (mode === 'compare') {
    category.value = '一半胶片一半数码'
  } else if (category.value === '一半胶片一半数码') {
    // Allow browsing the 18 paired shots in GRID/SHEET/FRAME too
  }
}

function selectFrame(photo: PhotoItem) {
  const currentIdx = filtered.value.findIndex(item => item.id === activePhoto.value?.id)
  const nextIdx = filtered.value.findIndex(item => item.id === photo.id)
  slideDirection.value = nextIdx >= currentIdx ? 1 : -1
  activePhoto.value = photo
}

function stepFrame(direction: number) {
  if (!filtered.value.length) return
  slideDirection.value = direction
  const index = activeIndex.value
  activePhoto.value = filtered.value[(index + direction + filtered.value.length) % filtered.value.length] ?? null
}

async function openPhoto(photo: PhotoItem) {
  slideDirection.value = 0
  activePhoto.value = photo
  selected.value = photo
  ensurePalette(photo)
  await nextTick()
  dialog.value?.showModal()
}

function openPhotoById(id: string) {
  const match = photos.find(p => p.id === id)
  if (match) openPhoto(match)
}

function closePhoto() {
  dialog.value?.close()
}

function handleBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) closePhoto()
}

function stepPhoto(direction: number) {
  if (!filtered.value.length) return
  slideDirection.value = direction
  const index = selectedIndex.value
  const next = filtered.value[(index + direction + filtered.value.length) % filtered.value.length] ?? null
  selected.value = next
  activePhoto.value = next
}

function jumpLightboxPhoto(photo: PhotoItem) {
  const currentIdx = selectedIndex.value
  const nextIdx = filtered.value.findIndex(item => item.id === photo.id)
  slideDirection.value = nextIdx >= currentIdx ? 1 : -1
  selected.value = photo
  activePhoto.value = photo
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

function handleGlobalKey(event: KeyboardEvent) {
  if (viewMode.value !== 'frame' || dialog.value?.open) return
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepFrame(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepFrame(-1)
  }
}

onMounted(() => {
  ensurePalette(activePhoto.value)
  window.addEventListener('keydown', handleGlobalKey)

  const queryMode = typeof route.query.mode === 'string' ? route.query.mode : ''
  const queryId = typeof route.query.photo === 'string' ? route.query.photo : ''
  if (queryMode === 'compare') {
    category.value = '一半胶片一半数码'
    viewMode.value = 'compare'
  } else if (queryId) {
    const matched = photos.find(p => p.id === queryId)
    if (matched) {
      activePhoto.value = matched
      viewMode.value = 'frame'
      ensurePalette(matched)
    }
  }
})

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
  window.removeEventListener('keydown', handleGlobalKey)
})
</script>

<template>
  <div class="inner-page">
    <PageIntro
      index="01"
      eyebrow="PHOTOGRAPHY · JAPAN 2024"
      title="Japan 2024."
      :description="`东京、湘南、京都、神户与大阪——${photos.length} 幅实拍档案，含 ${filmPairs.length} 组数码与 Kodak Ektachrome 5294 胶片同景对照。`"
    />

    <div class="gallery-toolbar reveal reveal-1">
      <div
        class="filter-tabs"
        role="group"
        aria-label="画册章节分类"
      >
        <button
          v-for="item in categories"
          :key="item"
          :class="{ selected: category === item }"
          :aria-pressed="category === item"
          @click="selectCategory(item)"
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

      <div class="gallery-toolbar-right">
        <div
          class="view-switcher"
          role="group"
          aria-label="相册视图模式"
        >
          <button
            v-for="mode in viewModes"
            :key="mode.id"
            class="bracket-switch"
            :class="{ active: viewMode === mode.id }"
            :aria-pressed="viewMode === mode.id"
            @click="selectViewMode(mode.id)"
          >
            <span>{{ mode.label }}</span>
            <span class="bracket-state">[{{ viewMode === mode.id ? 'Y' : 'N' }}]</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Sub-toolbar: Medium Filter + Archival Count -->
    <div
      v-if="viewMode !== 'compare'"
      class="gallery-subbar reveal reveal-1"
    >
      <div
        class="medium-filter"
        role="group"
        aria-label="按拍摄媒介筛选"
      >
        <button
          class="medium-pill"
          :class="{ active: mediumFilter === 'all' }"
          :aria-pressed="mediumFilter === 'all'"
          @click="mediumFilter = 'all'"
        >
          全部媒介 ({{ photos.length }})
        </button>
        <button
          class="medium-pill"
          :class="{ active: mediumFilter === 'film' }"
          :aria-pressed="mediumFilter === 'film'"
          @click="mediumFilter = 'film'"
        >
          <UIcon name="i-lucide-film" /> Kodak Ektachrome 5294 ({{ filmCount }})
        </button>
        <button
          class="medium-pill"
          :class="{ active: mediumFilter === 'digital' }"
          :aria-pressed="mediumFilter === 'digital'"
          @click="mediumFilter = 'digital'"
        >
          <UIcon name="i-lucide-camera" /> Digital ({{ digitalCount }})
        </button>
      </div>
      <div class="gallery-meta-right">
        <span>{{ String(filtered.length).padStart(2, '0') }} / {{ String(photos.length).padStart(2, '0') }}</span>
        <span>{{ hasDemoPhotos ? 'DEMO ARCHIVE' : 'JAPAN 2024 EDITION' }}</span>
      </div>
    </div>

    <!-- Mode 0: Dedicated Digital vs. Film Comparator -->
    <FilmComparator
      v-if="viewMode === 'compare'"
      @open-photo-id="openPhotoById"
    />

    <!-- Mode 1: Uncropped Museum-Mat Gallery Grid -->
    <div
      v-else-if="viewMode === 'grid'"
      class="photo-grid"
    >
      <AnimatePresence mode="popLayout">
        <Motion
          v-for="(photo, index) in filtered"
          :key="photo.id"
          layout
          as="div"
          :initial="{ opacity: 0, scale: 0.97, y: 10 }"
          :animate="{ opacity: 1, scale: 1, y: 0 }"
          :exit="{ opacity: 0, scale: 0.97 }"
          :transition="{ layout: SPRING_LAYOUT, duration: 0.36, delay: Math.min(index * 0.02, 0.16), ease: EASE_DRAWER }"
        >
          <button
            class="gallery-photo"
            @click="openPhoto(photo)"
          >
            <div class="gallery-image is-mat">
              <img
                :src="photoSrc(photo)"
                :alt="photo.alt"
                loading="lazy"
                :width="photo.width || 480"
                :height="photo.height || 640"
              >
              <span
                v-if="photo.medium === 'film'"
                class="film-corner-tag"
              >EKTACHROME</span>
            </div>
            <span class="photo-info">
              <strong>{{ photo.title }}</strong>
              <span>{{ photo.location || photo.category }} · N° {{ photo.id }}</span>
            </span>
          </button>
        </Motion>
      </AnimatePresence>
    </div>

    <!-- Mode 2: Darkroom Contact Sheet (inspired by The Black Dial) -->
    <section
      v-else-if="viewMode === 'sheet'"
      class="contact-sheet reveal"
      aria-label="暗房接触印相表"
    >
      <div class="contact-sheet-head">
        <span>CONTACT SHEET · {{ category }}</span>
        <span>{{ String(filtered.length).padStart(2, '0') }} FRAMES</span>
      </div>
      <div class="contact-sheet-grid">
        <button
          v-for="photo in filtered"
          :key="photo.id"
          class="sheet-cell"
          :aria-label="`查看 ${photo.title}`"
          @click="openPhoto(photo)"
        >
          <div class="sheet-frame is-uncropped">
            <img
              :src="photoSrc(photo)"
              :alt="photo.alt"
              loading="lazy"
              :width="photo.width || 240"
              :height="photo.height || 240"
            >
          </div>
          <span class="sheet-meta">
            <span>{{ photo.id }}</span>
            <span class="sheet-title">{{ photo.title }}</span>
          </span>
        </button>
      </div>
      <div class="contact-sheet-foot">
        <span>CLICK ANY FRAME FOR DARKROOM VIEW</span>
        <span>JAPAN 2024 · 35MM &amp; DIGITAL INDEX</span>
      </div>
    </section>

    <!-- Mode 3: Museum Single-Frame Wall + Side Filmstrip (Filip Zrnzević + Gregor Collienne) -->
    <section
      v-else-if="activePhoto"
      class="museum-wall reveal"
      aria-label="单张美术馆展签模式"
    >
      <div
        class="filmstrip-rail"
        role="listbox"
        aria-label="系列缩略图"
      >
        <button
          v-for="photo in filtered"
          :key="photo.id"
          role="option"
          :aria-selected="activePhoto.id === photo.id"
          class="filmstrip-thumb"
          :class="{ active: activePhoto.id === photo.id }"
          @click="selectFrame(photo)"
        >
          <img
            :src="photoSrc(photo)"
            :alt="photo.alt"
            loading="lazy"
            width="72"
            height="96"
          >
          <span class="filmstrip-num">{{ photo.id }}</span>
        </button>
      </div>

      <div class="museum-stage-col">
        <div class="museum-stage">
          <span class="museum-counter">
            {{ String(activeIndex + 1).padStart(2, '0') }} | {{ String(filtered.length).padStart(2, '0') }}
          </span>
          <button
            class="museum-zoom icon-button"
            aria-label="在暗房大图查看"
            title="在暗房大图查看"
            @click="openPhoto(activePhoto)"
          >
            <UIcon name="i-lucide-maximize-2" />
          </button>
          <AnimatePresence mode="wait">
            <Motion
              :key="activePhoto.id"
              as="img"
              :src="photoSrc(activePhoto)"
              :alt="activePhoto.alt"
              class="museum-image"
              :initial="{ opacity: 0, x: slideDirection * 18, scale: 0.985 }"
              :animate="{ opacity: 1, x: 0, scale: 1 }"
              :exit="{ opacity: 0, x: slideDirection * -14, scale: 0.99 }"
              :transition="{ duration: 0.28, ease: EASE_OUT }"
              @click="openPhoto(activePhoto)"
            />
          </AnimatePresence>
        </div>
        <div class="museum-nav-row">
          <button
            class="link-quiet"
            @click="stepFrame(-1)"
          >
            <UIcon name="i-lucide-arrow-left" /> 上一张
          </button>
          <span class="museum-hint">← / → 键盘切图</span>
          <button
            class="link-quiet"
            @click="stepFrame(1)"
          >
            下一张 <UIcon name="i-lucide-arrow-right" />
          </button>
        </div>
      </div>

      <aside class="museum-placard">
        <span class="placard-index">N° {{ activePhoto.id }}</span>
        <h2 class="placard-title">
          {{ activePhoto.title }}
        </h2>
        <p class="placard-meta">
          {{ photoMetaLine(activePhoto) }}
        </p>
        <p class="placard-tech">
          {{ photoTechLine(activePhoto) }}
        </p>

        <div
          v-if="getPalette(activePhoto).length"
          class="placard-palette"
        >
          <div class="placard-palette-head">
            <span>COLOR PALETTE</span>
            <span>{{ copiedHex ? `COPIED ${copiedHex}` : 'CLICK TO COPY' }}</span>
          </div>
          <div class="palette-swatches">
            <button
              v-for="hex in getPalette(activePhoto)"
              :key="hex"
              class="palette-swatch"
              :title="`复制色值 ${hex}`"
              @click="copyHex(hex)"
            >
              <span
                class="palette-chip"
                :style="{ backgroundColor: hex }"
              />
              <span class="palette-hex">{{ hex }}</span>
            </button>
          </div>
        </div>
      </aside>
    </section>

    <div
      v-if="hasDemoPhotos"
      class="gallery-footnote"
    >
      <span class="brass-dot" />
      <p>相册正在准备中。当前展示为 Nuxt Portfolio 模板示例影像，用于预览版式；将真实照片放入 <code>public/photos/</code> 并在 <code>app/data/site.ts</code> 设置 <code>demo: false</code> 后，此提示会自动消失。</p>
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
          <Transition
            name="lightbox-fade"
            mode="out-in"
          >
            <img
              :key="selected.id"
              :src="photoSrc(selected)"
              :alt="selected.alt"
            >
          </Transition>
        </div>

        <div class="lightbox-caption">
          <div class="lightbox-placard">
            <div class="lightbox-title-row">
              <span class="lightbox-index">N° {{ selected.id }}</span>
              <h2 id="lightbox-title">
                {{ selected.title }}
              </h2>
            </div>
            <p>{{ photoMetaLine(selected) }} · {{ photoTechLine(selected) }}</p>
            <div
              v-if="getPalette(selected).length"
              class="lightbox-palette"
            >
              <button
                v-for="hex in getPalette(selected)"
                :key="hex"
                class="lightbox-swatch"
                :style="{ backgroundColor: hex }"
                :title="`复制色值 ${hex}`"
                @click="copyHex(hex)"
              />
              <span class="lightbox-palette-label">
                {{ copiedHex ? `已复制 ${copiedHex}` : getPalette(selected).join(' · ') }}
              </span>
            </div>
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

        <div
          v-if="filtered.length > 1"
          class="lightbox-strip"
          aria-label="快速切换缩略图"
        >
          <button
            v-for="photo in filtered"
            :key="photo.id"
            class="lightbox-strip-item"
            :class="{ active: selected.id === photo.id }"
            :aria-label="photo.title"
            @click="jumpLightboxPhoto(photo)"
          >
            <img
              :src="photoSrc(photo)"
              :alt="photo.alt"
              loading="lazy"
              width="48"
              height="64"
            >
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>
