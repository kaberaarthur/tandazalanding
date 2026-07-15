<script setup lang="ts">
import { EnvelopeIcon, PhoneIcon, ClockIcon, MapPinIcon } from '@heroicons/vue/24/outline'

const config = useRuntimeConfig()

useSeoMeta({
  title: 'Contact Us',
  description:
    'Get in touch with the Tandaza team for ISP billing sales and support. Email business@tandaza.net or call +254 100 382 882.',
  ogTitle: 'Contact Tandaza',
  ogDescription: 'Reach the Tandaza team by email or phone to get started with ISP billing automation.',
  ogType: 'website',
  ogUrl: `${config.public.siteUrl}/contact`,
})

useHead({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/contact` }],
})

const cards = [
  {
    icon: EnvelopeIcon,
    label: 'Email us',
    value: config.public.contactEmail,
    href: `mailto:${config.public.contactEmail}`,
  },
  {
    icon: PhoneIcon,
    label: 'Call us',
    value: config.public.contactPhone,
    href: `tel:${config.public.contactPhone.replace(/\s+/g, '')}`,
  },
]
</script>

<template>
  <div>
    <PageHero
      eyebrow="Contact"
      title="Talk to the Tandaza team"
      description="Have questions about PPPoE or hotspot billing, pricing, or getting set up? We're ready to help."
    />

    <section class="bg-white py-20 lg:py-28">
      <div class="container-page grid gap-14 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 class="font-display text-2xl font-bold text-brand-navy">Get in touch</h2>
          <p class="mt-3 text-slate-600">
            Reach out directly and our team will get back to you, or head
            straight to the app to start billing today.
          </p>

          <div class="mt-8 space-y-4">
            <a
              v-for="card in cards"
              :key="card.label"
              :href="card.href"
              class="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-brand-orange/40 hover:bg-slate-50"
            >
              <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                <component :is="card.icon" class="h-6 w-6" />
              </span>
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">{{ card.label }}</p>
                <p class="mt-0.5 font-display text-lg font-semibold text-brand-navy">{{ card.value }}</p>
              </div>
            </a>

            <div class="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
              <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                <ClockIcon class="h-6 w-6" />
              </span>
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Support hours</p>
                <p class="mt-0.5 font-display text-lg font-semibold text-brand-navy">Mon – Sat, 8:00 AM – 6:00 PM EAT</p>
              </div>
            </div>

            <div class="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
              <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                <MapPinIcon class="h-6 w-6" />
              </span>
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Based in</p>
                <p class="mt-0.5 font-display text-lg font-semibold text-brand-navy">Nairobi, Kenya</p>
              </div>
            </div>
          </div>

          <a
            :href="config.public.appUrl"
            target="_blank"
            rel="noopener"
            class="mt-8 inline-flex items-center justify-center rounded-full bg-brand-orange px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
          >
            Get Started with Tandaza
          </a>
        </div>

        <div class="rounded-3xl bg-brand-navy p-10 text-white">
          <h3 class="font-display text-xl font-bold">Already have a Tandaza account?</h3>
          <p class="mt-3 text-white/70">
            Log in to your dashboard to manage PPPoE subscribers, hotspot
            collections, and reports.
          </p>
          <a
            :href="config.public.appUrl"
            target="_blank"
            rel="noopener"
            class="mt-6 inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Go to app.tandaza.net
          </a>

          <div class="mt-10 border-t border-white/10 pt-6">
            <p class="text-sm text-white/50">
              For billing and partnership enquiries, reach our business team
              directly at
              <a :href="`mailto:${config.public.contactEmail}`" class="font-semibold text-brand-orange">{{ config.public.contactEmail }}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
