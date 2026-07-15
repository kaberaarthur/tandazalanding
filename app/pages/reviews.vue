<script setup lang="ts">
const config = useRuntimeConfig()

useSeoMeta({
  title: 'Customer Reviews',
  description:
    'See why ISPs across Kenya rate Tandaza as the best ISP billing system for PPPoE and hotspot revenue collection.',
  ogTitle: 'Tandaza Reviews — What ISPs Say',
  ogDescription: 'ISPs across Kenya on automating billing with Tandaza.',
  ogType: 'website',
  ogUrl: `${config.public.siteUrl}/reviews`,
})

useHead({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/reviews` }],
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Reviews"
      title="Rated Kenya's best ISP billing system"
      description="Here's what ISP operators, finance leads, and network administrators say after moving their billing onto Tandaza."
    />

    <ReviewsSection heading="What our customers say" subheading="Real feedback from teams running PPPoE and hotspot billing on Tandaza." />

    <CtaBanner />
  </div>
</template>
