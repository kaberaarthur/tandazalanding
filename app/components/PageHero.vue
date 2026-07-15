<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-brand-navy py-16 lg:py-20">
    <div class="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" aria-hidden="true" />
    <div class="container-page relative text-center">
      <span v-if="eyebrow" class="text-sm font-semibold uppercase tracking-wide text-brand-orange">{{ eyebrow }}</span>
      <h1 class="mx-auto mt-3 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">{{ title }}</h1>
      <p v-if="description" class="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
        {{ description }}
      </p>
    </div>
  </section>
</template>
