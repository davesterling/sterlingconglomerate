<template>
  <div class="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-void" :data-route="route.path">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bone focus:px-4 focus:py-2 focus:text-void">Skip to content</a>
    <SiteHeader />
    <main id="main" class="flex-1"><RouterView /></main>
    <SiteFooter />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
const route = useRoute()
</script>
