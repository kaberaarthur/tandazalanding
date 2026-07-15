<script setup lang="ts">
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <section class="bg-slate-50 py-20 lg:py-28">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center">
        <span class="text-sm font-semibold uppercase tracking-wide text-brand-orange">FAQ</span>
        <h2 class="mt-3 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
          Frequently asked questions
        </h2>
      </div>

      <div class="mx-auto mt-12 max-w-3xl space-y-3">
        <details
          v-for="faq in faqs"
          :key="faq.question"
          class="group rounded-2xl border border-slate-200 bg-white p-5 open:border-brand-orange/40"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-brand-navy">
            {{ faq.question }}
            <ChevronDownIcon class="h-5 w-5 shrink-0 text-brand-orange transition group-open:rotate-180" />
          </summary>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ faq.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
