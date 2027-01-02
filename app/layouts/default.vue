<template>
  <div class="site-frame">
    <a
      class="skip-link"
      href="#main-content"
    >跳到主要内容</a>
    <AppHeader />
    <main
      id="main-content"
      class="site-main"
    >
      <div class="container">
        <slot />
      </div>
    </main>
    <AppFooter />
  </div>
</template>
