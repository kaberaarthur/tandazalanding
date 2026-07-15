<script setup lang="ts">
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'

const config = useRuntimeConfig()
const mobileOpen = ref(false)
const route = useRoute()

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
]

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
    <nav class="container-page flex h-18 items-center justify-between py-3">
      <NuxtLink to="/" class="flex items-center gap-2" aria-label="Tandaza home">
        <img
          src="/images/tandaza-logo.png"
          alt="Tandaza ISP Billing System"
          class="h-9 w-auto sm:h-10"
        >
      </NuxtLink>

      <div class="hidden items-center gap-8 lg:flex">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="text-sm font-medium text-brand-navy/80 transition hover:text-brand-orange"
          active-class="!text-brand-orange"
        >
          {{ link.label }}
        </NuxtLink>
      </div>

      <div class="hidden items-center gap-3 lg:flex">
        <a
          :href="`tel:${config.public.contactPhone.replace(/\s+/g, '')}`"
          class="text-sm font-semibold text-brand-navy/80 transition hover:text-brand-orange"
        >
          {{ config.public.contactPhone }}
        </a>
        <a
          :href="config.public.appUrl"
          target="_blank"
          rel="noopener"
          class="rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
        >
          Get Started
        </a>
      </div>

      <button
        type="button"
        class="inline-flex items-center justify-center rounded-md p-2 text-brand-navy lg:hidden"
        aria-label="Toggle navigation menu"
        @click="mobileOpen = !mobileOpen"
      >
        <Bars3Icon v-if="!mobileOpen" class="h-7 w-7" />
        <XMarkIcon v-else class="h-7 w-7" />
      </button>
    </nav>

    <div v-if="mobileOpen" class="border-t border-slate-100 bg-white lg:hidden">
      <div class="container-page flex flex-col gap-1 py-4">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-navy/80 hover:bg-slate-50 hover:text-brand-orange"
          active-class="!text-brand-orange bg-slate-50"
        >
          {{ link.label }}
        </NuxtLink>
        <a
          :href="`tel:${config.public.contactPhone.replace(/\s+/g, '')}`"
          class="rounded-lg px-3 py-2.5 text-sm font-semibold text-brand-navy/80 hover:bg-slate-50"
        >
          Call {{ config.public.contactPhone }}
        </a>
        <a
          :href="config.public.appUrl"
          target="_blank"
          rel="noopener"
          class="mt-2 rounded-full bg-brand-orange px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-orange-dark"
        >
          Get Started
        </a>
      </div>
    </div>
  </header>
</template>
