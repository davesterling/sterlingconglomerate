<template>
  <section class="relative">
    <Nebula :name="nebula" eager class="-top-48 left-1/2 w-[46rem] -translate-x-1/3 opacity-80 sm:w-[60rem] lg:-top-56 lg:left-auto lg:-right-40 lg:translate-x-0" />
    <div class="mx-auto max-w-7xl px-6 pb-20 pt-44 sm:pb-28 lg:px-8 lg:pt-56">
      <div class="max-w-3xl">
        <h1 class="text-5xl font-semibold sm:text-7xl">{{ title }}</h1>
        <p class="mt-7 max-w-2xl text-lg/8 sm:text-xl/8"><slot /></p>
        <div v-if="$slots.actions" class="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"><slot name="actions" /></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import Nebula from './Nebula.vue'
defineProps({ title: String, nebula: String })
</script>
