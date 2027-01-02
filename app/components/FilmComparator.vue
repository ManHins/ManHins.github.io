<script setup lang="ts">
import { filmPairs } from '~/data/site'
import type { FilmComparePair } from '~/data/site'
import { extractImagePalette, resolveAssetSrc } from '~/utils/photoPalette'

const emit = defineEmits<{
  openPhotoId: [id: string]
}>()

const baseURL = useRuntimeConfig().app.baseURL

type CompareMode = 'split' | 'spread'
const mode = ref<CompareMode>('split')
const activeIndex = ref(0)
const splitPos = ref(50)
const dragging = ref(false)
const stageRef = useTemplateRef<HTMLElement>('stage')

const activePair = computed<FilmComparePair>(() => filmPairs[activeIndex.value] ?? filmPairs[0]!)
const digitalPalettes = ref<Record<string, string[]>>({})
const filmPalettes = ref<Record<string, string[]>>({})
const copiedHex = ref('')
let copyTimer: ReturnType<typeof setTimeout> | undefined

function asset(src: string) {
  return resolveAssetSrc(baseURL, src)
}

async function loadPairPalettes(pair: FilmComparePair) {
  if (!import.meta.client) return
  if (!digitalPalettes.value[pair.id]?.length) {
    const colors = await extractImagePalette(asset(pair.digitalSrc))
    if (colors.length) digitalPalettes.value[pair.id] = colors
  }
  if (!filmPalettes.value[pair.id]?.length) {
    const colors = await extractImagePalette(asset(pair.filmSrc))
    if (colors.length) filmPalettes.value[pair.id] = colors
  }
}

watch(activePair, (pair) => {
  if (pair) loadPairPalettes(pair)
}, { immediate: true })

onMounted(() => {
  loadPairPalettes(activePair.value)
})

function updatePosition(clientX: number) {
  const el = stageRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (!rect.width) return
  const pct = ((clientX - rect.left) / rect.width) * 100
  splitPos.value = Math.max(4, Math.min(96, Math.round(pct * 10) / 10))
}

function onPointerDown(event: PointerEvent) {
  dragging.value = true
  ;(event.currentTarget as HTMLElement)?.setPointerCapture?.(event.pointerId)
  updatePosition(event.clientX)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  updatePosition(event.clientX)
}

function onPointerUp() {
  dragging.value = false
}

function stepPair(delta: number) {
  activeIndex.value = (activeIndex.value + delta + filmPairs.length) % filmPairs.length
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

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
})
</script>

<template>
  <section
    class="compare-section reveal"
    aria-label="一半胶片一半数码同景对照"
  >
    <div class="compare-header">
      <div>
        <p class="kicker">
          <span class="kicker-accent">HALF FILM, HALF DIGITAL</span>
          <span>9 MATCHED SCENES</span>
        </p>
        <h2 class="compare-heading">
          一半胶片一半数码
        </h2>
        <p class="compare-sub">
          同一场景下的数码与 Kodak Ektachrome 5294 反转片对照。拖动卷帘或切换双页摊开，观察色彩与反差的微妙偏移。
        </p>
      </div>

      <div class="compare-header-controls">
        <div
          class="view-switcher"
          role="group"
          aria-label="对比模式切换"
        >
          <button
            class="bracket-switch"
            :class="{ active: mode === 'split' }"
            :aria-pressed="mode === 'split'"
            @click="mode = 'split'"
          >
            <span>SPLIT</span>
            <span class="bracket-state">[{{ mode === 'split' ? 'Y' : 'N' }}]</span>
          </button>
          <button
            class="bracket-switch"
            :class="{ active: mode === 'spread' }"
            :aria-pressed="mode === 'spread'"
            @click="mode = 'spread'"
          >
            <span>SPREAD</span>
            <span class="bracket-state">[{{ mode === 'spread' ? 'Y' : 'N' }}]</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Scene Selector Rail -->
    <div
      class="compare-selector"
      role="tablist"
      aria-label="选择对比场景"
    >
      <button
        v-for="(pair, index) in filmPairs"
        :key="pair.id"
        role="tab"
        :aria-selected="activeIndex === index"
        class="compare-scene-btn"
        :class="{ active: activeIndex === index }"
        @click="activeIndex = index"
      >
        <span class="compare-scene-num">{{ pair.id }}</span>
        <span class="compare-scene-title">{{ pair.title }}</span>
      </button>
    </div>

    <!-- Mode 1: Interactive Split Curtain Comparator -->
    <div
      v-if="mode === 'split'"
      class="split-card"
    >
      <div class="split-topbar">
        <div class="split-scene-meta">
          <span class="placard-index is-inline">PAIR {{ activePair.id }} / {{ String(filmPairs.length).padStart(2, '0') }}</span>
          <strong>{{ activePair.title }}</strong>
          <span class="split-loc">{{ activePair.location }} · {{ activePair.year }}</span>
        </div>
        <div class="split-nav-btns">
          <button
            class="icon-button"
            aria-label="上一组对比"
            @click="stepPair(-1)"
          >
            <UIcon name="i-lucide-arrow-left" />
          </button>
          <button
            class="icon-button"
            aria-label="下一组对比"
            @click="stepPair(1)"
          >
            <UIcon name="i-lucide-arrow-right" />
          </button>
        </div>
      </div>

      <div
        ref="stage"
        class="split-stage"
        :style="{ aspectRatio: `${activePair.digitalWidth} / ${activePair.digitalHeight}` }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <!-- Base layer: Kodak Ektachrome 5294 (Right side) -->
        <img
          :src="asset(activePair.filmSrc)"
          :alt="`${activePair.title} — ${activePair.filmStock}`"
          class="split-img split-img-film"
          draggable="false"
        >
        <!-- Clipped top layer: Digital (Left side) -->
        <img
          :src="asset(activePair.digitalSrc)"
          :alt="`${activePair.title} — Digital`"
          class="split-img split-img-digital"
          :style="{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }"
          draggable="false"
        >

        <span class="split-badge is-left">DIGITAL</span>
        <span class="split-badge is-right">{{ activePair.filmStock }}</span>

        <div
          class="split-divider"
          :style="{ left: `${splitPos}%` }"
          aria-hidden="true"
        >
          <span class="split-handle">
            <UIcon name="i-lucide-sliders-horizontal" />
          </span>
        </div>

        <input
          v-model.number="splitPos"
          type="range"
          min="4"
          max="96"
          step="1"
          class="split-range"
          aria-label="拖动调整数码与胶片对比位置"
        >
      </div>

      <div class="split-foot">
        <span>← 向左拖看更多胶片 · 向右拖看更多数码 →</span>
        <div class="split-quick-jumps">
          <button
            class="bracket-switch"
            @click="splitPos = 15"
          >
            FILM
          </button>
          <button
            class="bracket-switch"
            @click="splitPos = 50"
          >
            50/50
          </button>
          <button
            class="bracket-switch"
            @click="splitPos = 85"
          >
            DIGITAL
          </button>
        </div>
      </div>
    </div>

    <!-- Mode 2: Photobook Side-by-Side Spread -->
    <div
      v-else
      class="spread-card"
    >
      <div class="split-topbar">
        <div class="split-scene-meta">
          <span class="placard-index is-inline">SPREAD {{ activePair.id }} / {{ String(filmPairs.length).padStart(2, '0') }}</span>
          <strong>{{ activePair.title }}</strong>
          <span class="split-loc">{{ activePair.location }} · {{ activePair.year }}</span>
        </div>
        <div class="split-nav-btns">
          <button
            class="icon-button"
            aria-label="上一组跨页"
            @click="stepPair(-1)"
          >
            <UIcon name="i-lucide-arrow-left" />
          </button>
          <button
            class="icon-button"
            aria-label="下一组跨页"
            @click="stepPair(1)"
          >
            <UIcon name="i-lucide-arrow-right" />
          </button>
        </div>
      </div>

      <div class="spread-pages">
        <button
          class="spread-page"
          @click="emit('openPhotoId', activePair.digitalId)"
        >
          <div class="spread-mat">
            <img
              :src="asset(activePair.digitalSrc)"
              :alt="`${activePair.title} — Digital`"
            >
          </div>
          <div class="spread-caption">
            <span>DIGITAL</span>
            <span>N° {{ activePair.digitalId }}</span>
          </div>
        </button>

        <button
          class="spread-page"
          @click="emit('openPhotoId', activePair.filmId)"
        >
          <div class="spread-mat">
            <img
              :src="asset(activePair.filmSrc)"
              :alt="`${activePair.title} — ${activePair.filmStock}`"
            >
          </div>
          <div class="spread-caption">
            <span class="spread-film-label">{{ activePair.filmStock }}</span>
            <span>N° {{ activePair.filmId }}</span>
          </div>
        </button>
      </div>
    </div>

    <!-- Dual Color Science Palette Comparison -->
    <div
      v-if="digitalPalettes[activePair.id]?.length || filmPalettes[activePair.id]?.length"
      class="dual-palette-bar"
    >
      <div class="dual-palette-col">
        <div class="placard-palette-head">
          <span>DIGITAL PALETTE</span>
          <span>{{ copiedHex ? `COPIED ${copiedHex}` : 'CLICK TO COPY' }}</span>
        </div>
        <div class="palette-swatches">
          <button
            v-for="hex in (digitalPalettes[activePair.id] ?? [])"
            :key="`d-${hex}`"
            class="palette-swatch"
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

      <div class="dual-palette-col">
        <div class="placard-palette-head">
          <span>{{ activePair.filmStock.toUpperCase() }}</span>
          <span>REVERSAL FILM TONES</span>
        </div>
        <div class="palette-swatches">
          <button
            v-for="hex in (filmPalettes[activePair.id] ?? [])"
            :key="`f-${hex}`"
            class="palette-swatch"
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
    </div>
  </section>
</template>
