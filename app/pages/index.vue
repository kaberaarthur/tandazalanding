<script setup lang="ts">
const config = useRuntimeConfig()

useSeoMeta({
  title: 'The Best ISP Billing System in Kenya',
  description:
    'Tandaza is the best ISP billing system in Kenya — automate PPPoE subscriber billing and hotspot payments with just a till number. Kshs. 25 per PPPoE user, 3% on hotspot revenue.',
  ogTitle: 'Tandaza — The Best ISP Billing System in Kenya',
  ogDescription:
    'Automate PPPoE and hotspot billing for your ISP. Hotspot payments need just a till number. From Kshs. 25 per PPPoE user per month.',
  ogType: 'website',
  ogUrl: config.public.siteUrl,
  ogImage: `${config.public.siteUrl}/images/tandaza-logo.png`,
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: config.public.siteUrl }],
})
</script>

<template>
  <div>
    <HeroSection />
    <FeaturesGrid />
    <HotspotHighlight />
    <PricingSection :show-calculator="false" />
    <ReviewsSection :limit="3" />
    <FaqSection />
    <CtaBanner />
  </div>
</template>
