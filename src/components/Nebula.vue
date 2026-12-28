<template>
  <div class="nebula pointer-events-none absolute -z-10 aspect-square select-none" aria-hidden="true">
    <img :src="`/img/${name}.webp`" alt="" width="1100" height="1100" class="size-full" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : 'auto'" />
  </div>
</template>

<script setup>
defineProps({ name: { type: String, required: true }, eager: Boolean })
</script>
