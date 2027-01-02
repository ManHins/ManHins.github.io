<template>
  <div class="site-footer-wrap">
    <footer class="container site-footer">
      <div class="footer-left">
        <NuxtLink
          to="/"
          class="footer-brand"
        >
          ManHins<span>.</span>
        </NuxtLink>
        <p class="footer-tagline">
          记录生活，也保持好奇。
        </p>
      </div>
      <div class="footer-right">
        <NuxtLink to="/photography">
          摄影
        </NuxtLink>
        <NuxtLink to="/journal">
          分享
        </NuxtLink>
        <NuxtLink to="/lab">
          实验室
        </NuxtLink>
        <a
          href="https://github.com/ManHins"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub <UIcon name="i-lucide-arrow-up-right" /></a>
        <span class="footer-copy">© {{ new Date().getFullYear() }} ManHins</span>
      </div>
    </footer>
  </div>
</template>
