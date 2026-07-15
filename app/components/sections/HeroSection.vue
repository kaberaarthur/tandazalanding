<script setup lang="ts">
import { CheckBadgeIcon, BanknotesIcon, WifiIcon, BellAlertIcon } from '@heroicons/vue/24/solid'

const config = useRuntimeConfig()
</script>

<template>
  <section class="relative overflow-hidden bg-brand-navy">
    <div
      class="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-orange/30 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl"
      aria-hidden="true"
    />

    <div class="container-page relative grid gap-14 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
      <div>
        <span
          class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/80"
        >
          <CheckBadgeIcon class="h-4 w-4 text-brand-orange" />
          Kenya's #1 rated ISP billing system
        </span>

        <h1 class="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Billing built for
          <span class="text-gradient">Kenyan ISPs</span>
          — hotspot and PPPoE, fully automated.
        </h1>

        <p class="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          Tandaza is the best ISP billing system in Kenya, trusted to automate
          M-Pesa collections, subscriber activation, and reporting — so your
          revenue never depends on manual reconciliation again.
        </p>

        <div class="mt-9 flex flex-col gap-4 sm:flex-row">
          <a
            :href="config.public.appUrl"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center rounded-full bg-brand-orange px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
          >
            Get Started with Tandaza
          </a>
          <NuxtLink
            to="/pricing"
            class="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
          >
            View Pricing
          </NuxtLink>
        </div>

        <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/60">
          <div class="flex items-center gap-2">
            <WifiIcon class="h-5 w-5 text-brand-orange" />
            Hotspot billing with just a till number
          </div>
          <div class="flex items-center gap-2">
            <BanknotesIcon class="h-5 w-5 text-brand-orange" />
            Automatic M-Pesa reconciliation
          </div>
        </div>
      </div>

      <div class="relative">
        <div class="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur">
          <div class="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p class="text-xs uppercase tracking-wide text-white/50">Today's collections</p>
              <p class="mt-1 font-display text-3xl font-bold text-white">Kshs 184,250</p>
            </div>
            <span class="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">Live</span>
          </div>

          <div class="mt-5 grid grid-cols-2 gap-4">
            <div class="rounded-xl bg-white/5 p-4">
              <p class="text-xs text-white/50">Active PPPoE</p>
              <p class="mt-1 font-display text-xl font-bold text-white">2,340</p>
            </div>
            <div class="rounded-xl bg-white/5 p-4">
              <p class="text-xs text-white/50">Hotspot sessions</p>
              <p class="mt-1 font-display text-xl font-bold text-white">918</p>
            </div>
          </div>

          <div class="mt-5 space-y-3">
            <div class="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange/20">
                <BanknotesIcon class="h-5 w-5 text-brand-orange" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-white">Till payment received — 0722 XXX 481</p>
                <p class="text-xs text-white/50">Hotspot access auto-activated</p>
              </div>
            </div>
            <div class="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/20">
                <BellAlertIcon class="h-5 w-5 text-brand-blue-light" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-white">PPPoE renewal reminder sent</p>
                <p class="text-xs text-white/50">32 subscribers due in 2 days</p>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-6 hidden justify-end sm:flex">
          <div class="rounded-2xl bg-white p-4 shadow-xl">
            <p class="text-xs font-semibold uppercase tracking-wide text-brand-navy/50">Hotspot setup</p>
            <p class="mt-1 font-display text-lg font-bold text-brand-navy">Just a till number</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
