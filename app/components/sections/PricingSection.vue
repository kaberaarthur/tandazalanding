<script setup lang="ts">
import { CheckIcon } from '@heroicons/vue/24/solid'
import { UserGroupIcon, WifiIcon } from '@heroicons/vue/24/outline'

withDefaults(defineProps<{ showCalculator?: boolean }>(), { showCalculator: true })

const config = useRuntimeConfig()

const pppoeUsers = ref(100)
const hotspotRevenue = ref(20000)

const pppoeCost = computed(() => Math.max(1000, 25 * pppoeUsers.value))
const hotspotCost = computed(() => Math.max(500, 0.03 * hotspotRevenue.value))
</script>

<template>
  <section id="pricing" class="bg-slate-50 py-20 lg:py-28">
    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center">
        <span class="text-sm font-semibold uppercase tracking-wide text-brand-orange">Pricing</span>
        <h2 class="mt-3 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
          Simple, pay-as-you-collect pricing
        </h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-600">
          No large upfront licence fees. Tandaza charges a small, predictable
          rate tied to what you actually bill.
        </p>
      </div>

      <div class="mx-auto mt-14 grid max-w-4xl gap-8 lg:grid-cols-2">
        <div class="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <UserGroupIcon class="h-6 w-6" />
            </span>
            <h3 class="font-display text-xl font-bold text-brand-navy">PPPoE Billing</h3>
          </div>

          <p class="mt-6 font-display text-4xl font-bold text-brand-navy">
            Kshs. 25
            <span class="text-base font-medium text-slate-500">/ user / month</span>
          </p>
          <p class="mt-2 text-sm font-medium text-brand-orange">Minimum Kshs. 1,000 per month</p>

          <ul class="mt-6 space-y-3">
            <li v-for="item in pppoeIncludes" :key="item" class="flex items-start gap-2.5">
              <CheckIcon class="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
              <span class="text-sm text-slate-600">{{ item }}</span>
            </li>
          </ul>

          <a
            :href="config.public.appUrl"
            target="_blank"
            rel="noopener"
            class="mt-8 block rounded-full bg-brand-navy px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-navy-light"
          >
            Start billing PPPoE
          </a>
        </div>

        <div class="relative rounded-3xl border-2 border-brand-orange bg-white p-8 shadow-lg shadow-brand-orange/10">
          <span class="absolute -top-3 right-8 rounded-full bg-brand-orange px-3 py-1 text-xs font-semibold text-white">
            Just a till number
          </span>
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
              <WifiIcon class="h-6 w-6" />
            </span>
            <h3 class="font-display text-xl font-bold text-brand-navy">Hotspot Billing</h3>
          </div>

          <p class="mt-6 font-display text-4xl font-bold text-brand-navy">
            3%
            <span class="text-base font-medium text-slate-500">of revenue collected</span>
          </p>
          <p class="mt-2 text-sm font-medium text-brand-orange">Minimum Kshs. 500 per month</p>

          <ul class="mt-6 space-y-3">
            <li v-for="item in hotspotIncludes" :key="item" class="flex items-start gap-2.5">
              <CheckIcon class="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <span class="text-sm text-slate-600">{{ item }}</span>
            </li>
          </ul>

          <a
            :href="config.public.appUrl"
            target="_blank"
            rel="noopener"
            class="mt-8 block rounded-full bg-brand-orange px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-orange-dark"
          >
            Start billing Hotspot
          </a>
        </div>
      </div>

      <div v-if="showCalculator" class="mx-auto mt-14 max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h3 class="font-display text-xl font-bold text-brand-navy">Estimate your monthly cost</h3>
        <p class="mt-1 text-sm text-slate-600">Drag the sliders to see what you would pay with Tandaza.</p>

        <div class="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <div class="flex items-center justify-between">
              <label for="pppoe-users" class="text-sm font-semibold text-brand-navy">PPPoE subscribers</label>
              <span class="text-sm font-semibold text-brand-blue">{{ pppoeUsers.toLocaleString('en-KE') }} users</span>
            </div>
            <input
              id="pppoe-users"
              v-model.number="pppoeUsers"
              type="range"
              min="0"
              max="2000"
              step="10"
              class="mt-4 w-full accent-brand-blue"
            >
            <p class="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              Estimated monthly cost:
              <span class="font-display text-lg font-bold text-brand-navy">{{ formatKsh(pppoeCost) }}</span>
            </p>
          </div>

          <div>
            <div class="flex items-center justify-between">
              <label for="hotspot-revenue" class="text-sm font-semibold text-brand-navy">Monthly hotspot revenue</label>
              <span class="text-sm font-semibold text-brand-orange">{{ formatKsh(hotspotRevenue) }}</span>
            </div>
            <input
              id="hotspot-revenue"
              v-model.number="hotspotRevenue"
              type="range"
              min="0"
              max="500000"
              step="1000"
              class="mt-4 w-full accent-brand-orange"
            >
            <p class="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              Estimated monthly cost:
              <span class="font-display text-lg font-bold text-brand-navy">{{ formatKsh(hotspotCost) }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
