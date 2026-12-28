<template>
  <dl class="divide-y divide-line border-y border-line">
    <div v-for="[k, v] in record" :key="k" class="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6">
      <dt class="text-sm/6">{{ k }}</dt>
      <dd class="text-sm/6 font-medium text-bone sm:col-span-2">{{ v }}</dd>
    </div>
  </dl>
</template>

<script setup>
import { record } from '@/data'
</script>
