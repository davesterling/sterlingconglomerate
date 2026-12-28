<template>
  <article class="mx-auto max-w-3xl px-6 pb-28 pt-40 lg:px-8 lg:pt-48">
    <h1 class="text-5xl font-semibold sm:text-6xl">{{ title }}</h1>
    <p class="mt-5 text-sm/6">Last updated December 28, 2026</p>
    <div class="mt-12 space-y-5 text-base/7 [&_a]:text-bone [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-semibold"><slot /></div>
  </article>
</template>

<script setup>
defineProps({ title: String })
</script>
