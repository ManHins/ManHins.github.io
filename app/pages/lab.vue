<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { EASE_OUT, SPRING_TAB } from '~/utils/motion'
import { extractImagePalette } from '~/utils/photoPalette'

useSeoMeta({
  title: '实验室',
  description: '不用登录就能使用的小工具：JSON 格式化、专注计时器与本地照片色卡规格检查。'
})

type ToolId = 'json' | 'timer' | 'palette'

const tools: { id: ToolId, num: string, icon: string, title: string, summary: string }[] = [
  { id: 'json', num: '01', icon: 'i-lucide-braces', title: 'JSON 格式化', summary: '本地校验、格式化与压缩 JSON 文本。' },
  { id: 'timer', num: '02', icon: 'i-lucide-timer', title: '专注计时器', summary: '精密表盘倒计时，按真实截止时间校准。' },
  { id: 'palette', num: '03', icon: 'i-lucide-palette', title: '照片色卡与规格', summary: '拖入本地照片，提取 4 色主色卡并生成相册配置。' }
]

const activeTool = ref<ToolId>('json')

// Tool 01: JSON Formatter
const jsonInput = ref('{"hello":"world","things":["摄影","分享","创造"]}')
const jsonOutput = ref('')
const jsonError = ref('')
const copyStatus = ref('复制结果')
const copied = ref(false)

const inputChars = computed(() => jsonInput.value.length)
const outputLines = computed(() => (jsonOutput.value ? jsonOutput.value.split('\n').length : 0))

function formatJson(minify = false) {
  try {
    jsonOutput.value = JSON.stringify(JSON.parse(jsonInput.value), null, minify ? undefined : 2)
    jsonError.value = ''
    copyStatus.value = '复制结果'
    copied.value = false
  } catch {
    jsonError.value = '这段内容不是有效的 JSON，请检查引号、逗号和括号。'
    jsonOutput.value = ''
  }
}

async function copyResult() {
  try {
    await navigator.clipboard.writeText(jsonOutput.value)
    copyStatus.value = '已复制'
    copied.value = true
    setTimeout(() => {
      copyStatus.value = '复制结果'
      copied.value = false
    }, 1800)
  } catch {
    copyStatus.value = '复制失败，请手动选择结果复制'
    copied.value = false
  }
}

// Tool 02: Focus Timer
const presets = [
  { minutes: 25, label: '25 分钟 · 专注' },
  { minutes: 5, label: '5 分钟 · 短休' },
  { minutes: 15, label: '15 分钟 · 长休' }
]
const duration = ref(25)
const remaining = ref(25 * 60)
const running = ref(false)
const completed = ref(false)
let deadline = 0
let interval: ReturnType<typeof setInterval> | undefined

const ringRadius = 120
const ringCircumference = 2 * Math.PI * ringRadius
const timerText = computed(() => Math.floor(remaining.value / 60).toString().padStart(2, '0') + ':' + (remaining.value % 60).toString().padStart(2, '0'))
const progress = computed(() => 1 - remaining.value / (duration.value * 60))
const ringDashOffset = computed(() => ringCircumference * (1 - progress.value))

function tick() {
  remaining.value = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  if (remaining.value === 0) {
    running.value = false
    completed.value = true
    clearInterval(interval)
  }
}

function toggleTimer() {
  if (running.value) {
    tick()
    running.value = false
    clearInterval(interval)
    return
  }
  if (remaining.value === 0) remaining.value = duration.value * 60
  completed.value = false
  deadline = Date.now() + remaining.value * 1000
  running.value = true
  interval = setInterval(tick, 250)
}

function resetTimer() {
  clearInterval(interval)
  running.value = false
  completed.value = false
  remaining.value = duration.value * 60
}

function selectDuration(minutes: number) {
  duration.value = minutes
  resetTimer()
}

// Tool 03: Local Photo Palette & Spec Inspector
interface InspectedPhoto {
  name: string
  url: string
  width: number
  height: number
  sizeBytes: number
  ratio: string
  palette: string[]
}

const inspected = ref<InspectedPhoto | null>(null)
const inspectError = ref('')
const isDragging = ref(false)
const copiedToken = ref('')
let tokenTimer: ReturnType<typeof setTimeout> | undefined

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}

function formatRatio(w: number, h: number): string {
  if (!w || !h) return '—'
  const g = gcd(w, h)
  const rw = Math.round(w / g)
  const rh = Math.round(h / g)
  if (rw <= 20 && rh <= 20) return `${rw}:${rh}`
  return (w / h).toFixed(2) + ':1'
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

const webAdvice = computed(() => {
  if (!inspected.value) return ''
  const longEdge = Math.max(inspected.value.width, inspected.value.height)
  const kb = inspected.value.sizeBytes / 1024
  if (kb > 600 || longEdge > 2400) {
    return '体积或边长偏大，发布到 GitHub Pages 前建议将长边压到 1800px 并转为 WebP / AVIF（控制在 150–500 KB），同时清除 GPS 信息。'
  }
  return '尺寸与体积很适合静态站直接发布，放入 public/photos/ 即可。'
})

const siteSnippet = computed(() => {
  if (!inspected.value) return ''
  const cleanName = inspected.value.name.replace(/\s+/g, '-')
  const title = cleanName.replace(/\.[^.]+$/, '')
  const colors = inspected.value.palette.map(c => `'${c}'`).join(', ')
  return `{ id: '07', src: 'photos/${cleanName}', title: '${title}', category: '日常', alt: '${title}', demo: false, palette: [${colors}] }`
})

async function inspectFile(file: File | undefined) {
  if (!file) return
  if (!file.type.startsWith('image/')) {
    inspectError.value = '请选择 JPG、PNG、WebP 或 AVIF 等图片文件。'
    return
  }
  inspectError.value = ''
  if (inspected.value?.url) URL.revokeObjectURL(inspected.value.url)
  const url = URL.createObjectURL(file)
  const img = new Image()
  img.onload = async () => {
    const palette = await extractImagePalette(url)
    inspected.value = {
      name: file.name,
      url,
      width: img.naturalWidth,
      height: img.naturalHeight,
      sizeBytes: file.size,
      ratio: formatRatio(img.naturalWidth, img.naturalHeight),
      palette
    }
  }
  img.onerror = () => {
    URL.revokeObjectURL(url)
    inspectError.value = '无法读取该图片文件，请尝试其他常见图片格式。'
  }
  img.src = url
}

function handleFileInput(event: Event) {
  const input = event.target as HTMLInputElement
  inspectFile(input.files?.[0])
}

function handleDrop(event: DragEvent) {
  isDragging.value = false
  inspectFile(event.dataTransfer?.files?.[0])
}

async function copyText(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedToken.value = label
    clearTimeout(tokenTimer)
    tokenTimer = setTimeout(() => {
      copiedToken.value = ''
    }, 1600)
  } catch {
    copiedToken.value = ''
  }
}

onBeforeUnmount(() => {
  clearInterval(interval)
  clearTimeout(tokenTimer)
  if (inspected.value?.url) URL.revokeObjectURL(inspected.value.url)
})

function switchTool(direction: number) {
  const idx = tools.findIndex(t => t.id === activeTool.value)
  const next = tools[(idx + direction + tools.length) % tools.length]
  if (next) {
    activeTool.value = next.id
    document.getElementById(`${next.id}-tab`)?.focus()
  }
}
</script>

<template>
  <div class="inner-page">
    <PageIntro
      index="03"
      eyebrow="LABORATORY"
      title="让好奇心，动起来。"
      description="一些简单、克制的小工具。完全在浏览器本地运行，打开就能用。"
    />

    <!-- Lightweight 3-Column Tool Directory (inspired by Chris Halaska) -->
    <div
      class="tool-directory reveal reveal-1"
      role="tablist"
      aria-label="选择小工具"
    >
      <button
        v-for="tool in tools"
        :id="`${tool.id}-tab`"
        :key="tool.id"
        role="tab"
        :aria-controls="`${tool.id}-panel`"
        :aria-selected="activeTool === tool.id"
        :tabindex="activeTool === tool.id ? 0 : -1"
        class="tool-tile"
        :class="{ selected: activeTool === tool.id }"
        @click="activeTool = tool.id"
        @keydown.right="switchTool(1)"
        @keydown.left="switchTool(-1)"
      >
        <div class="tool-tile-head">
          <span class="tool-tile-icon">
            <UIcon :name="tool.icon" />
          </span>
          <span class="tool-tile-num">{{ tool.num }}</span>
        </div>
        <strong class="tool-tile-title">{{ tool.title }}</strong>
        <span class="tool-tile-desc">{{ tool.summary }}</span>
        <Motion
          v-if="activeTool === tool.id"
          layout-id="lab-tile-line"
          as="span"
          class="spring-underline is-tile"
          :transition="SPRING_TAB"
          aria-hidden="true"
        />
      </button>
    </div>

    <AnimatePresence mode="wait">
      <Motion
        v-if="activeTool === 'json'"
        id="json-panel"
        key="json-panel"
        as="section"
        role="tabpanel"
        aria-labelledby="json-tab"
        class="instrument-panel"
        :initial="{ opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -4 }"
        :transition="{ duration: 0.24, ease: EASE_OUT }"
      >
        <div class="instrument-head">
          <h2>JSON 格式化</h2>
          <span><UIcon name="i-lucide-lock-keyhole" />LOCAL BROWSER ONLY</span>
        </div>
        <div class="json-editors">
          <div class="editor-field">
            <div class="editor-label-row">
              <label for="json-input">输入 JSON</label>
              <span class="editor-stat">{{ inputChars }} chars</span>
            </div>
            <textarea
              id="json-input"
              v-model="jsonInput"
              spellcheck="false"
              placeholder="把 JSON 粘贴到这里…"
            />
          </div>
          <div class="editor-field">
            <div class="editor-label-row">
              <label for="json-output">格式化结果</label>
              <span class="editor-stat">{{ outputLines }} lines</span>
            </div>
            <textarea
              id="json-output"
              :value="jsonOutput"
              readonly
              spellcheck="false"
              placeholder="点击下方按钮，结果会显示在这里。"
            />
          </div>
        </div>
        <p
          v-if="jsonError"
          class="form-error"
          role="alert"
        >
          <UIcon name="i-lucide-circle-alert" />{{ jsonError }}
        </p>
        <div class="tool-actions">
          <button
            class="btn btn-primary"
            @click="formatJson()"
          >
            格式化
          </button>
          <button
            class="btn btn-outline"
            @click="formatJson(true)"
          >
            压缩
          </button>
          <button
            class="btn btn-outline"
            :disabled="!jsonOutput"
            @click="copyResult"
          >
            <UIcon
              v-if="copied"
              name="i-lucide-check"
            />
            {{ copyStatus }}
          </button>
          <button
            class="clear-button"
            @click="jsonInput = ''; jsonOutput = ''; jsonError = ''"
          >
            清空
          </button>
        </div>
      </Motion>

      <Motion
        v-else-if="activeTool === 'timer'"
        id="timer-panel"
        key="timer-panel"
        as="section"
        role="tabpanel"
        aria-labelledby="timer-tab"
        class="instrument-panel"
        :initial="{ opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -4 }"
        :transition="{ duration: 0.24, ease: EASE_OUT }"
      >
        <div class="instrument-head">
          <h2>专注计时器</h2>
          <span>ONE THING AT A TIME</span>
        </div>
        <div class="timer-presets">
          <div
            class="filter-tabs"
            role="group"
            aria-label="选择本次时长"
          >
            <button
              v-for="preset in presets"
              :key="preset.minutes"
              :class="{ selected: duration === preset.minutes }"
              :aria-pressed="duration === preset.minutes"
              @click="selectDuration(preset.minutes)"
            >
              {{ preset.label }}
              <Motion
                v-if="duration === preset.minutes"
                layout-id="timer-preset-line"
                as="span"
                class="spring-underline"
                :transition="SPRING_TAB"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
        <div class="timer-ring-wrap">
          <svg
            class="timer-svg"
            viewBox="0 0 264 264"
            aria-hidden="true"
          >
            <circle
              class="timer-track"
              cx="132"
              cy="132"
              :r="ringRadius"
            />
            <circle
              class="timer-ticks"
              cx="132"
              cy="132"
              :r="ringRadius - 10"
            />
            <circle
              class="timer-progress"
              cx="132"
              cy="132"
              :r="ringRadius"
              :stroke-dasharray="ringCircumference"
              :stroke-dashoffset="ringDashOffset"
            />
          </svg>
          <div class="timer-inner">
            <span class="timer-label">{{ running ? 'FOCUSING' : completed ? 'COMPLETED' : 'STANDBY' }}</span>
            <span
              class="timer-digits"
              :class="{ 'is-running': running }"
              role="timer"
              aria-label="剩余时间"
            >{{ timerText }}</span>
            <span class="timer-label">{{ duration }} MIN</span>
          </div>
        </div>
        <p
          class="timer-message"
          role="status"
        >
          {{ completed ? '这段时间完成了，起来活动一下吧。' : '计时期间请保留此页面；离开或刷新会重置。' }}
        </p>
        <div class="tool-actions centered">
          <button
            class="btn btn-primary"
            @click="toggleTimer"
          >
            {{ running ? '暂停' : remaining === duration * 60 ? '开始专注' : remaining === 0 ? '再来一轮' : '继续' }}
            <UIcon
              v-if="running"
              name="i-lucide-pause"
            />
            <UIcon
              v-else
              name="i-lucide-play"
            />
          </button>
          <button
            class="btn btn-outline"
            @click="resetTimer"
          >
            重置 <UIcon name="i-lucide-rotate-ccw" />
          </button>
        </div>
      </Motion>

      <Motion
        v-else
        id="palette-panel"
        key="palette-panel"
        as="section"
        role="tabpanel"
        aria-labelledby="palette-tab"
        class="instrument-panel"
        :initial="{ opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -4 }"
        :transition="{ duration: 0.24, ease: EASE_OUT }"
      >
        <div class="instrument-head">
          <h2>照片色卡与规格</h2>
          <span><UIcon name="i-lucide-shield-check" />ZERO UPLOAD · CANVAS LOCAL</span>
        </div>

        <label
          class="dropzone"
          :class="{ dragging: isDragging }"
          @dragover.prevent="isDragging = true"
          @dragleave="isDragging = false"
          @drop.prevent="handleDrop"
        >
          <input
            type="file"
            accept="image/*"
            class="sr-only"
            @change="handleFileInput"
          >
          <UIcon name="i-lucide-image-plus" />
          <strong>拖入一张照片，或点击选择本地图片</strong>
          <span>仅在浏览器内存读取，用于预览分辨率、提取 4 色主色卡和生成 <code>site.ts</code> 配置片段</span>
        </label>

        <p
          v-if="inspectError"
          class="form-error"
          role="alert"
        >
          <UIcon name="i-lucide-circle-alert" />{{ inspectError }}
        </p>

        <div
          v-if="inspected"
          class="inspector-result"
        >
          <div class="inspector-preview">
            <img
              :src="inspected.url"
              :alt="inspected.name"
            >
          </div>
          <div class="inspector-meta">
            <dl class="about-facts">
              <div class="about-fact-row">
                <dt>File</dt>
                <dd class="mono-val">
                  {{ inspected.name }}
                </dd>
              </div>
              <div class="about-fact-row">
                <dt>Dimensions</dt>
                <dd class="mono-val">
                  {{ inspected.width }} × {{ inspected.height }} ({{ inspected.ratio }})
                </dd>
              </div>
              <div class="about-fact-row">
                <dt>File Size</dt>
                <dd class="mono-val">
                  {{ formatBytes(inspected.sizeBytes) }}
                </dd>
              </div>
            </dl>

            <p class="inspector-advice">
              {{ webAdvice }}
            </p>

            <div
              v-if="inspected.palette.length"
              class="placard-palette"
            >
              <div class="placard-palette-head">
                <span>EXTRACTED PALETTE</span>
                <span>{{ copiedToken && copiedToken !== 'snippet' ? `COPIED ${copiedToken}` : 'CLICK SWATCH TO COPY' }}</span>
              </div>
              <div class="palette-swatches">
                <button
                  v-for="hex in inspected.palette"
                  :key="hex"
                  class="palette-swatch"
                  @click="copyText(hex, hex)"
                >
                  <span
                    class="palette-chip"
                    :style="{ backgroundColor: hex }"
                  />
                  <span class="palette-hex">{{ hex }}</span>
                </button>
              </div>
            </div>

            <div class="snippet-box">
              <div class="placard-palette-head">
                <span>APP/DATA/SITE.TS SNIPPET</span>
                <button
                  class="link-quiet"
                  @click="copyText(siteSnippet, 'snippet')"
                >
                  {{ copiedToken === 'snippet' ? '已复制' : '复制配置' }}
                </button>
              </div>
              <pre><code>{{ siteSnippet }}</code></pre>
            </div>
          </div>
        </div>
      </Motion>
    </AnimatePresence>

    <div class="quiet-note">
      <span class="brass-dot" />
      <p>小实验，持续生长中。</p>
    </div>
  </div>
</template>
