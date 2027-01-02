<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { EASE_OUT, SPRING_TAB } from '~/utils/motion'

useSeoMeta({
  title: '实验室',
  description: '不用登录就能使用的小工具：JSON 格式化和专注计时器。'
})

const activeTool = ref('json')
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

onBeforeUnmount(() => clearInterval(interval))

function switchTool(tool: string) {
  activeTool.value = tool
  document.getElementById(tool + '-tab')?.focus()
}
</script>

<template>
  <div class="inner-page">
    <PageIntro
      index="03"
      eyebrow="LABORATORY"
      title="让好奇心，动起来。"
      description="一些简单、克制的小工具。打开就能用，不需要登录。"
    />

    <div
      class="lab-tabs reveal reveal-1"
      role="tablist"
      aria-label="选择小工具"
    >
      <button
        id="json-tab"
        role="tab"
        aria-controls="json-panel"
        :aria-selected="activeTool === 'json'"
        :tabindex="activeTool === 'json' ? 0 : -1"
        :class="{ selected: activeTool === 'json' }"
        @click="activeTool = 'json'"
        @keydown.right="switchTool('timer')"
        @keydown.left="switchTool('timer')"
      >
        <span class="lab-tab-num">01</span>
        <span>JSON 格式化</span>
        <Motion
          v-if="activeTool === 'json'"
          layout-id="lab-tab-line"
          as="span"
          class="spring-underline is-lab"
          :transition="SPRING_TAB"
          aria-hidden="true"
        />
      </button>
      <button
        id="timer-tab"
        role="tab"
        aria-controls="timer-panel"
        :aria-selected="activeTool === 'timer'"
        :tabindex="activeTool === 'timer' ? 0 : -1"
        :class="{ selected: activeTool === 'timer' }"
        @click="activeTool = 'timer'"
        @keydown.left="switchTool('json')"
        @keydown.right="switchTool('json')"
      >
        <span class="lab-tab-num">02</span>
        <span>专注计时器</span>
        <Motion
          v-if="activeTool === 'timer'"
          layout-id="lab-tab-line"
          as="span"
          class="spring-underline is-lab"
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
        v-else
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
    </AnimatePresence>

    <div class="quiet-note">
      <span class="brass-dot" />
      <p>小实验，持续生长中。</p>
    </div>
  </div>
</template>
