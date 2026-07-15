<script setup lang="ts">
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/vue/24/outline'

const config = useRuntimeConfig()
const year = new Date().getFullYear()

const productLinks = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/reviews' },
]

const companyLinks = [
  { label: 'Contact', to: '/contact' },
  { label: 'Login to Tandaza', href: 'https://app.tandaza.net' },
]
</script>

<template>
  <footer class="bg-brand-navy text-white">
    <div class="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
      <div class="sm:col-span-2 lg:col-span-1">
        <div class="inline-flex rounded-xl bg-white p-2.5">
          <img src="/images/tandaza-logo.png" alt="Tandaza" class="h-8 w-auto">
        </div>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
          The leading ISP billing system in Kenya — built to automate PPPoE and
          hotspot revenue collection end to end.
        </p>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wide text-white/50">Product</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="link in productLinks" :key="link.to">
            <NuxtLink :to="link.to" class="text-sm text-white/80 transition hover:text-brand-orange">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wide text-white/50">Company</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="link in companyLinks" :key="link.label">
            <NuxtLink v-if="link.to" :to="link.to" class="text-sm text-white/80 transition hover:text-brand-orange">
              {{ link.label }}
            </NuxtLink>
            <a
              v-else
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="text-sm text-white/80 transition hover:text-brand-orange"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-wide text-white/50">Get in touch</h3>
        <ul class="mt-4 space-y-3 text-sm text-white/80">
          <li class="flex items-center gap-2">
            <EnvelopeIcon class="h-4 w-4 shrink-0 text-brand-orange" />
            <a :href="`mailto:${config.public.contactEmail}`" class="transition hover:text-brand-orange">
              {{ config.public.contactEmail }}
            </a>
          </li>
          <li class="flex items-center gap-2">
            <PhoneIcon class="h-4 w-4 shrink-0 text-brand-orange" />
            <a :href="`tel:${config.public.contactPhone.replace(/\s+/g, '')}`" class="transition hover:text-brand-orange">
              {{ config.public.contactPhone }}
            </a>
          </li>
          <li class="flex items-center gap-2">
            <MapPinIcon class="h-4 w-4 shrink-0 text-brand-orange" />
            <span>Nairobi, Kenya</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
        <p>&copy; {{ year }} Tandaza. All rights reserved.</p>
        <p>Kenya's leading ISP billing system for PPPoE and hotspot networks.</p>
      </div>
    </div>
  </footer>
</template>
