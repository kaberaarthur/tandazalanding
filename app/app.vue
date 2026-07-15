<script setup lang="ts">
const config = useRuntimeConfig()

useHead({
  titleTemplate: (title) => (title ? `${title} | Tandaza ISP Billing System` : 'Tandaza — The Best ISP Billing System in Kenya'),
  link: [{ rel: 'canonical', href: config.public.siteUrl }],
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
