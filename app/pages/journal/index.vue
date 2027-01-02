<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { EASE_OUT, SPRING_TAB } from '~/utils/motion'

useSeoMeta({ title: '分享', description: 'ManHins 的随记、收藏和建站记录。' })

const { data: posts } = await useAsyncData('journal-posts', () => queryCollection('blog').order('date', 'DESC').all())

type JournalView = 'index' | 'calendar'
const viewMode = ref<JournalView>('index')
const activeCategory = ref('全部')

const allPosts = computed(() => posts.value ?? [])
const categories = computed(() => ['全部', ...new Set(allPosts.value.map(post => post.category).filter(Boolean))])
const filteredPosts = computed(() => allPosts.value.filter(post => activeCategory.value === '全部' || post.category === activeCategory.value))

interface CalendarDay {
  key: string
  day: number | null
  dateStr: string
  posts: typeof allPosts.value
}

interface CalendarMonth {
  key: string
  label: string
  year: number
  month: number
  postCount: number
  days: CalendarDay[]
}

const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

const postsByDate = computed(() => {
  const map = new Map<string, typeof allPosts.value>()
  for (const post of filteredPosts.value) {
    const list = map.get(post.date) ?? []
    list.push(post)
    map.set(post.date, list)
  }
  return map
})

function buildMonth(year: number, monthIndex: number): CalendarMonth {
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const totalDays = new Date(year, monthIndex + 1, 0).getDate()
  const days: CalendarDay[] = []
  for (let i = 0; i < firstDay; i++) {
    days.push({ key: `pad-${year}-${monthIndex}-${i}`, day: null, dateStr: '', posts: [] })
  }
  let postCount = 0
  for (let d = 1; d <= totalDays; d++) {
    const mm = String(monthIndex + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    const dateStr = `${year}-${mm}-${dd}`
    const dayPosts = postsByDate.value.get(dateStr) ?? []
    postCount += dayPosts.length
    days.push({ key: dateStr, day: d, dateStr, posts: dayPosts })
  }
  return {
    key: `${year}-${monthIndex}`,
    label: `${year} · ${monthNames[monthIndex] ?? ''}`,
    year,
    month: monthIndex,
    postCount,
    days
  }
}

const calendarMonths = computed<CalendarMonth[]>(() => {
  const seen = new Set<string>()
  const targets: { year: number, month: number }[] = []

  for (const post of filteredPosts.value) {
    const parts = post.date.split('-').map(Number)
    const year = parts[0]
    const month = (parts[1] ?? 1) - 1
    if (year && month >= 0 && month <= 11) {
      const k = `${year}-${month}`
      if (!seen.has(k)) {
        seen.add(k)
        targets.push({ year, month })
      }
    }
  }

  // Pad to a balanced 3-month strip around the most recent entry so the grid stays visually cohesive.
  const anchor = targets[0] ?? { year: new Date().getFullYear(), month: new Date().getMonth() }
  let offset = 1
  while (targets.length < 3) {
    const d = new Date(anchor.year, anchor.month + offset, 1)
    const k = `${d.getFullYear()}-${d.getMonth()}`
    if (!seen.has(k)) {
      seen.add(k)
      targets.push({ year: d.getFullYear(), month: d.getMonth() })
    }
    offset = offset > 0 ? -offset : -offset + 1
  }

  return targets
    .sort((a, b) => (a.year - b.year) || (a.month - b.month))
    .map(({ year, month }) => buildMonth(year, month))
})

const selectedDate = ref('')

watch(filteredPosts, (list) => {
  if (!list.length) {
    selectedDate.value = ''
    return
  }
  if (!selectedDate.value || !list.some(p => p.date === selectedDate.value)) {
    selectedDate.value = list[0]?.date ?? ''
  }
}, { immediate: true })

const selectedDayPosts = computed(() => postsByDate.value.get(selectedDate.value) ?? [])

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

    <div class="gallery-toolbar reveal reveal-1">
      <div
        class="filter-tabs"
        role="group"
        aria-label="文章分类"
      >
        <button
          v-for="item in categories"
          :key="item"
          :class="{ selected: activeCategory === item }"
          :aria-pressed="activeCategory === item"
          @click="activeCategory = item"
        >
          {{ item }}
          <Motion
            v-if="activeCategory === item"
            layout-id="journal-filter-line"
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
          aria-label="文章视图切换"
        >
          <button
            class="bracket-switch"
            :class="{ active: viewMode === 'index' }"
            :aria-pressed="viewMode === 'index'"
            @click="viewMode = 'index'"
          >
            <span>INDEX</span>
            <span class="bracket-state">[{{ viewMode === 'index' ? 'Y' : 'N' }}]</span>
          </button>
          <button
            class="bracket-switch"
            :class="{ active: viewMode === 'calendar' }"
            :aria-pressed="viewMode === 'calendar'"
            @click="viewMode = 'calendar'"
          >
            <span>CALENDAR</span>
            <span class="bracket-state">[{{ viewMode === 'calendar' ? 'Y' : 'N' }}]</span>
          </button>
        </div>
        <span
          class="toolbar-sep"
          aria-hidden="true"
        />
        <div class="gallery-meta-right">
          <span>{{ String(filteredPosts.length).padStart(2, '0') }} {{ filteredPosts.length === 1 ? 'ENTRY' : 'ENTRIES' }}</span>
        </div>
      </div>
    </div>

    <AnimatePresence mode="wait">
      <!-- Mode 1: Hairline Tabular Archive (inspired by Dries Bos) -->
      <Motion
        v-if="viewMode === 'index'"
        key="journal-index"
        as="section"
        class="journal-table reveal"
        :initial="{ opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -4 }"
        :transition="{ duration: 0.24, ease: EASE_OUT }"
      >
        <div
          class="journal-table-head"
          aria-hidden="true"
        >
          <span>DATE</span>
          <span>CATEGORY</span>
          <span>ENTRY</span>
          <span class="align-right">OPEN</span>
        </div>
        <NuxtLink
          v-for="post in filteredPosts"
          :key="post.path"
          :to="post.path"
          class="journal-row"
        >
          <span class="journal-row-date">{{ post.date }}</span>
          <span class="journal-row-cat">{{ post.category }}</span>
          <div class="journal-row-body">
            <h2>{{ post.title }}</h2>
            <p>{{ post.description }}</p>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="journal-row-arrow"
          />
        </NuxtLink>
      </Motion>

      <!-- Mode 2: Monthly Calendar Grid (inspired by Logan Liffick) -->
      <Motion
        v-else
        key="journal-calendar"
        as="section"
        class="journal-calendar-wrap reveal"
        :initial="{ opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -4 }"
        :transition="{ duration: 0.24, ease: EASE_OUT }"
      >
        <div class="calendar-grid">
          <div
            v-for="month in calendarMonths"
            :key="month.key"
            class="calendar-card"
          >
            <div class="calendar-card-head">
              <span>{{ month.label }}</span>
              <span class="calendar-count">{{ month.postCount > 0 ? `${month.postCount} LOG` : 'QUIET' }}</span>
            </div>
            <div
              class="calendar-weekdays"
              aria-hidden="true"
            >
              <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
            </div>
            <div class="calendar-days">
              <template
                v-for="cell in month.days"
                :key="cell.key"
              >
                <span
                  v-if="cell.day === null"
                  class="calendar-pad"
                />
                <button
                  v-else-if="cell.posts.length"
                  class="calendar-day has-post"
                  :class="{ selected: selectedDate === cell.dateStr }"
                  :aria-label="`${cell.dateStr}，${cell.posts.length} 篇记录`"
                  :aria-pressed="selectedDate === cell.dateStr"
                  @click="selectedDate = cell.dateStr"
                >
                  <span>{{ cell.day }}</span>
                </button>
                <span
                  v-else
                  class="calendar-day"
                >
                  {{ cell.day }}
                </span>
              </template>
            </div>
          </div>
        </div>

        <div
          v-if="selectedDayPosts.length"
          class="calendar-preview"
        >
          <div class="calendar-preview-head">
            <span class="kicker">
              <span class="kicker-accent">{{ selectedDate }}</span>
              <span>SELECTED LOG</span>
            </span>
          </div>
          <NuxtLink
            v-for="post in selectedDayPosts"
            :key="post.path"
            :to="post.path"
            class="calendar-preview-item"
          >
            <div>
              <span class="journal-row-cat">{{ post.category }}</span>
              <h3>{{ post.title }}</h3>
              <p>{{ post.description }}</p>
            </div>
            <span class="link-quiet">
              阅读全文 <UIcon name="i-lucide-arrow-up-right" />
            </span>
          </NuxtLink>
        </div>
      </Motion>
    </AnimatePresence>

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
