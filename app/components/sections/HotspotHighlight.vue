<script setup lang="ts">
import { CheckCircleIcon } from '@heroicons/vue/24/solid'
import { DevicePhoneMobileIcon, WifiIcon, BoltIcon } from '@heroicons/vue/24/outline'

const steps = [
  {
    icon: DevicePhoneMobileIcon,
    title: 'Give us your till number',
    description: 'That is the only setup required — no paybill, no API integrations to negotiate, no hardware to buy.',
  },
  {
    icon: BoltIcon,
    title: 'Customers pay via M-Pesa',
    description: 'Your hotspot customers pay directly to your till, exactly like they do today.',
  },
  {
    icon: WifiIcon,
    title: 'Access activates instantly',
    description: 'Tandaza detects the payment and connects the customer automatically — no vouchers, no waiting.',
  },
]
</script>

<template>
  <section class="bg-brand-navy py-20 lg:py-28">
    <div class="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
      <div>
        <span class="text-sm font-semibold uppercase tracking-wide text-brand-orange">Hotspot billing</span>
        <h2 class="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          All you need is a till number.
        </h2>
        <p class="mt-5 text-lg leading-relaxed text-white/70">
          Forget vouchers, PIN cards, and separate hotspot platforms. Tandaza
          turns the M-Pesa till you already have into a fully automated
          hotspot billing system — customers pay, and they're online.
        </p>

        <ul class="mt-8 space-y-4">
          <li v-for="point in hotspotIncludes" :key="point" class="flex items-start gap-3">
            <CheckCircleIcon class="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
            <span class="text-white/80">{{ point }}</span>
          </li>
        </ul>
      </div>

      <div class="space-y-5">
        <div
          v-for="(step, index) in steps"
          :key="step.title"
          class="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur"
        >
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-orange font-display text-lg font-bold text-white">
            {{ index + 1 }}
          </div>
          <div>
            <div class="flex items-center gap-2">
              <component :is="step.icon" class="h-5 w-5 text-brand-orange" />
              <h3 class="font-display text-lg font-semibold text-white">{{ step.title }}</h3>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-white/70">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
