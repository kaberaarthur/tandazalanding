<script setup lang="ts">
import { StarIcon } from '@heroicons/vue/24/solid'
import { ChatBubbleBottomCenterTextIcon } from '@heroicons/vue/24/outline'

const props = withDefaults(defineProps<{ limit?: number; heading?: string; subheading?: string }>(), {
  limit: undefined,
  heading: 'ISPs across Kenya rely on Tandaza',
  subheading: 'A sample of what teams running Tandaza say about billing on the platform.',
})

const items = computed(() => (props.limit ? testimonials.slice(0, props.limit) : testimonials))
</script>

<template>
  <section class="bg-white py-20 lg:py-28">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center">
        <span class="text-sm font-semibold uppercase tracking-wide text-brand-orange">Reviews</span>
        <h2 class="mt-3 font-display text-3xl font-bold text-brand-navy sm:text-4xl">{{ heading }}</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-600">{{ subheading }}</p>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <figure
          v-for="review in items"
          :key="review.quote"
          class="flex flex-col rounded-2xl border border-slate-100 bg-slate-50/60 p-6"
        >
          <div class="flex items-center gap-1">
            <StarIcon v-for="n in review.rating" :key="n" class="h-4 w-4 text-brand-orange" />
          </div>
          <blockquote class="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
            <ChatBubbleBottomCenterTextIcon class="mb-2 h-6 w-6 text-brand-navy/20" />
            “{{ review.quote }}”
          </blockquote>
          <figcaption class="mt-5 border-t border-slate-200 pt-4">
            <p class="text-sm font-semibold text-brand-navy">{{ review.name }}</p>
            <p class="text-xs text-slate-500">{{ review.role }}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
