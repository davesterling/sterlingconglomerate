<template>
  <figure>
    <div class="overflow-hidden rounded-xl bg-panel p-1.5 ring-1 ring-white/10 sm:rounded-2xl sm:p-2">
      <img :src="src" :alt="alt" width="1800" height="998" loading="lazy" class="w-full rounded-lg" />
    </div>
    <figcaption v-if="caption" class="mt-4 text-sm/6">{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
defineProps({ src: String, alt: String, caption: String })
</script>
