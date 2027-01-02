<script setup lang="ts">
import { Motion } from 'motion-v'
import { SPRING_TAB } from '~/utils/motion'

const route = useRoute()
const { mono, init, toggle } = useMonoMode()

onMounted(() => {
  init()
})

function isActive(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(to + '/')
}
</script>

<template>
  <div class="site-header-wrap">
    <header class="container site-header">
      <NuxtLink
        to="/"
        class="wordmark"
        aria-label="ManHins 首页"
      >
        ManHins<span>.</span>
      </NuxtLink>
      <div class="header-right">
        <nav
          class="site-nav"
          aria-label="主导航"
        >
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="{ active: isActive(link.to) }"
          >
            {{ link.label }}
            <Motion
              v-if="isActive(link.to)"
              layout-id="nav-active-line"
              as="span"
              class="spring-underline"
              :transition="SPRING_TAB"
              aria-hidden="true"
            />
          </NuxtLink>
        </nav>
        <span
          class="header-divider"
          aria-hidden="true"
        />
        <div class="header-utils">
          <ClientOnly>
            <button
              class="bracket-switch header-mono"
              :class="{ active: mono }"
              :aria-pressed="mono"
              title="切换全站照片黑白暗房预览"
              @click="toggle"
            >
              <span>MONO</span>
              <span class="bracket-state">[{{ mono ? 'Y' : 'N' }}]</span>
            </button>
            <template #fallback>
              <span
                class="bracket-switch header-mono"
                aria-hidden="true"
              >
                <span>MONO</span>
                <span class="bracket-state">[N]</span>
              </span>
            </template>
          </ClientOnly>
          <ColorModeButton />
          <a
            class="icon-button header-github"
            href="https://github.com/ManHins"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="访问 ManHins 的 GitHub"
          >
            <UIcon name="i-simple-icons-github" />
          </a>
        </div>
      </div>
    </header>
  </div>
</template>
