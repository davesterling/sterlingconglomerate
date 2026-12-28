<template>
  <PageHero title="Our companies" nebula="tide">Every business here is owned and operated by Sterling Conglomerate LLC. Some are live products, one is an engineering studio, and one is still being built.</PageHero>
  <div class="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
    <article v-for="b in businesses" :id="b.id" :key="b.id" class="relative isolate grid scroll-mt-8 gap-10 border-t border-line py-20 lg:grid-cols-12 lg:py-28">
      <div class="relative min-h-56 lg:col-span-5">
        <Nebula :name="b.nebula" class="-left-24 -top-32 w-[30rem] lg:-left-44 lg:-top-44 lg:w-[42rem]" />
        <img v-if="b.logo" :src="b.logo" :alt="`${b.name} logo`" width="64" height="64" loading="lazy" class="size-16 rounded-xl object-contain" />
      </div>
      <div class="lg:col-span-7">
        <h2 class="text-4xl font-semibold sm:text-5xl">{{ b.name }}</h2>
        <p class="mt-3">{{ b.kind }} · {{ b.status }}</p>
        <p class="mt-7 max-w-2xl text-xl/8 text-bone">{{ b.summary }}</p>
        <p class="mt-4 max-w-2xl text-base/7">{{ b.detail }}</p>
        <ul v-if="b.points.length > 2" role="list" class="mt-8 grid max-w-2xl gap-x-8 gap-y-3 text-sm/6 text-bone sm:grid-cols-2">
          <li v-for="p in b.points" :key="p" class="border-t border-line pt-3">{{ p }}</li>
        </ul>
        <p class="mt-9 flex flex-wrap gap-x-7 gap-y-3 font-medium">
          <RouterLink v-if="b.to" :to="b.to" class="link">Learn more</RouterLink>
          <a v-if="b.href" :href="b.href" class="link">{{ b.label }}</a>
          <RouterLink v-if="!b.href" to="/contact" class="link">Ask about {{ b.name }}</RouterLink>
        </p>
      </div>
    </article>
  </div>
</template>

<script setup>
import PageHero from '@/components/PageHero.vue'
import Nebula from '@/components/Nebula.vue'
import { businesses } from '@/data'
</script>
