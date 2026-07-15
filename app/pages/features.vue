<script setup lang="ts">
import { CheckIcon } from '@heroicons/vue/24/solid'
import { UserGroupIcon, WifiIcon } from '@heroicons/vue/24/outline'

const config = useRuntimeConfig()

useSeoMeta({
  title: 'Features — PPPoE & Hotspot Billing',
  description:
    'Explore Tandaza\'s ISP billing features: automated PPPoE subscriber management and hotspot billing that only needs a till number, M-Pesa reconciliation, reminders, and reporting.',
  ogTitle: 'Tandaza Features — PPPoE & Hotspot ISP Billing',
  ogDescription:
    'Automated PPPoE subscriber billing and till-number hotspot billing, with M-Pesa reconciliation, reminders and real-time reporting.',
  ogType: 'website',
  ogUrl: `${config.public.siteUrl}/features`,
})

useHead({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/features` }],
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Features"
      title="One platform for every way your ISP collects revenue"
      description="Tandaza brings PPPoE subscriber billing and hotspot till-number payments together, so your team stops juggling spreadsheets, vouchers, and manual disconnections."
    />

    <FeaturesGrid heading="Built for how Kenyan ISPs operate" subheading="Every feature is designed around one goal: automating revenue collection end to end." />

    <HotspotHighlight />

    <section class="bg-white py-20 lg:py-28">
      <div class="container-page">
        <div class="mx-auto max-w-2xl text-center">
          <span class="text-sm font-semibold uppercase tracking-wide text-brand-orange">PPPoE billing</span>
          <h2 class="mt-3 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
            Subscriber management that runs itself
          </h2>
          <p class="mt-4 text-lg leading-relaxed text-slate-600">
            Set it up once, and Tandaza keeps every PPPoE subscriber's access
            in sync with their payment status automatically.
          </p>
        </div>

        <div class="mx-auto mt-14 grid max-w-4xl gap-8 lg:grid-cols-2">
          <div class="rounded-3xl border border-slate-200 bg-slate-50/60 p-8">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <UserGroupIcon class="h-6 w-6" />
            </span>
            <h3 class="mt-5 font-display text-lg font-semibold text-brand-navy">PPPoE, handled automatically</h3>
            <ul class="mt-5 space-y-3">
              <li v-for="item in pppoeIncludes" :key="item" class="flex items-start gap-2.5">
                <CheckIcon class="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <span class="text-sm text-slate-600">{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="rounded-3xl border border-slate-200 bg-slate-50/60 p-8">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
              <WifiIcon class="h-6 w-6" />
            </span>
            <h3 class="mt-5 font-display text-lg font-semibold text-brand-navy">Hotspot, simplified to one till</h3>
            <ul class="mt-5 space-y-3">
              <li v-for="item in hotspotIncludes" :key="item" class="flex items-start gap-2.5">
                <CheckIcon class="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <span class="text-sm text-slate-600">{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <FaqSection />
    <CtaBanner />
  </div>
</template>
