<script setup lang="ts">
const config = useRuntimeConfig()
</script>

<template>
  <section class="bg-gradient-to-r from-brand-navy via-brand-navy to-brand-blue-dark">
    <div class="container-page flex flex-col items-center gap-6 py-16 text-center lg:py-20">
      <h2 class="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
        Ready to automate your ISP billing?
      </h2>
      <p class="max-w-xl text-white/70">
        Join the ISPs already collecting PPPoE and hotspot revenue on Kenya's
        best-rated ISP billing system.
      </p>
      <div class="flex flex-col gap-4 sm:flex-row">
        <a
          :href="config.public.appUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center justify-center rounded-full bg-brand-orange px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
        >
          Get Started with Tandaza
        </a>
        <NuxtLink
          to="/contact"
          class="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
        >
          Talk to Sales
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
