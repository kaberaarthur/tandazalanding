<script setup lang="ts">
withDefaults(
  defineProps<{
    heading?: string
    subheading?: string
    items?: typeof coreFeatures
  }>(),
  {
    heading: 'Everything your billing operation needs',
    subheading:
      'From hotspot till payments to PPPoE subscriber management, Tandaza brings every part of ISP billing into one automated system.',
    items: () => coreFeatures,
  },
)
</script>

<template>
  <section class="bg-white py-20 lg:py-28">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="font-display text-3xl font-bold text-brand-navy sm:text-4xl">{{ heading }}</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-600">{{ subheading }}</p>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="feature in items"
          :key="feature.title"
          class="group rounded-2xl border border-slate-100 bg-slate-50/60 p-6 transition hover:-translate-y-1 hover:border-brand-orange/30 hover:bg-white hover:shadow-xl hover:shadow-brand-navy/5"
        >
          <span
            class="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-white transition group-hover:bg-brand-orange"
          >
            <component :is="feature.icon" class="h-6 w-6" />
          </span>
          <h3 class="mt-5 font-display text-lg font-semibold text-brand-navy">{{ feature.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
