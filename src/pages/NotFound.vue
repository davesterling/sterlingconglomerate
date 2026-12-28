<template>
  <PageHero title="Nothing out here" nebula="slate">
    This page doesn't exist, or it has moved.
    <template #actions><RouterLink to="/" class="btn">Back to the home page</RouterLink></template>
  </PageHero>
</template>

<script setup>
import PageHero from '@/components/PageHero.vue'
</script>
