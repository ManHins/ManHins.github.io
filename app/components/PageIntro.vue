<script setup lang="ts">
defineProps<{ index?: string, eyebrow: string, title: string, description: string }>()
</script>

<template>
  <section class="page-intro reveal">
    <p class="kicker">
      <span
        v-if="index"
        class="kicker-accent"
      >{{ index }}</span>
      <span>{{ eyebrow }}</span>
    </p>
    <h1>{{ title }}</h1>
    <p class="page-description">
      {{ description }}
    </p>
  </section>
</template>
