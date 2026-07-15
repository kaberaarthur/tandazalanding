<script setup lang="ts">
const config = useRuntimeConfig()

useSeoMeta({
  title: 'Pricing — Kshs. 25 per PPPoE User, 3% on Hotspot Revenue',
  description:
    'Tandaza ISP billing pricing: Kshs. 25 per PPPoE user per month (minimum Kshs. 1,000), and 3% of hotspot revenue collected (minimum Kshs. 500). No setup fees.',
  ogTitle: 'Tandaza Pricing — Simple ISP Billing Rates',
  ogDescription:
    'PPPoE billing at Kshs. 25 per user/month (min. Kshs. 1,000). Hotspot billing at 3% of revenue (min. Kshs. 500). Try the calculator.',
  ogType: 'website',
  ogUrl: `${config.public.siteUrl}/pricing`,
})

useHead({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/pricing` }],
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Pricing"
      title="Pay only for what you collect"
      description="No bloated licence fees. Tandaza charges a small, predictable rate on PPPoE subscribers and hotspot revenue — nothing more."
    />

    <PricingSection />

    <FaqSection />
    <CtaBanner />
  </div>
</template>
