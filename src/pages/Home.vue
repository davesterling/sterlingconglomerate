<template>
  <section class="relative">
    <Nebula name="ember" eager class="-right-72 -top-24 w-[52rem] sm:-right-64 sm:w-[64rem] lg:-right-48 lg:-top-40 lg:w-[74rem]" />
    <div class="mx-auto flex min-h-[min(100svh,58rem)] max-w-7xl flex-col justify-end px-6 pb-20 pt-40 lg:px-8 lg:pb-28">
      <h1 class="max-w-4xl text-5xl font-semibold sm:text-7xl lg:text-8xl">We build software, tools and products that do a job.</h1>
      <p class="mt-8 max-w-2xl text-lg/8 sm:text-xl/8">Sterling Conglomerate LLC is a New York company. We own and operate Digital Firehouse and four other businesses in data, engineering, consumer products and payments.</p>
      <div class="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
        <RouterLink to="/companies" class="btn">See our companies</RouterLink>
        <RouterLink to="/digital-firehouse" class="link font-medium">About Digital Firehouse</RouterLink>
      </div>
    </div>
  </section>

  <section class="border-t border-line">
    <div class="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:py-32 lg:grid-cols-5 lg:px-8">
      <div class="lg:col-span-2">
        <img src="/img/logo-dfh.webp" alt="Digital Firehouse logo" width="56" height="56" class="size-14 rounded-xl" />
        <h2 class="mt-8 text-4xl font-semibold sm:text-5xl">Digital Firehouse is our flagship.</h2>
        <p class="mt-6 text-lg/8">It gives fire departments one place to run their website, records, call logs and fundraising, so volunteers spend less time on paperwork.</p>
        <p class="mt-4 text-lg/8">Digital Firehouse is owned and operated by Sterling Conglomerate LLC. It runs on the web and is available on Google Play.</p>
        <p class="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-medium">
          <RouterLink to="/digital-firehouse" class="link">What it does</RouterLink>
          <a href="https://digitalfirehouse.com" class="link">digitalfirehouse.com</a>
        </p>
      </div>
      <ProductShot class="lg:col-span-3 lg:-mr-24 xl:-mr-40" src="/img/dfh-calls.webp" alt="The Digital Firehouse call log, listing recent calls for a demo department" />
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
    <h2 class="max-w-2xl text-4xl font-semibold sm:text-5xl">Five businesses under one roof</h2>
    <p class="mt-5 max-w-2xl text-lg/8">They share the same people, tools and standards. What we learn in one tends to end up in the others.</p>
    <div class="mt-14 grid gap-4 lg:grid-cols-6">
      <RouterLink v-for="(b, i) in businesses" :key="b.id" :to="b.to || `/companies#${b.id}`"
        :class="[i < 2 ? 'lg:col-span-3 lg:min-h-96' : 'lg:col-span-2', 'group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-panel p-8 ring-1 ring-white/8 transition hover:ring-white/20']">
        <Nebula :name="b.nebula" :class="[i < 2 ? '-top-52 w-[40rem]' : '-top-44 w-[32rem]', 'left-1/2 -translate-x-1/2 opacity-80 transition-opacity duration-500 group-hover:opacity-100']" />
        <h3 class="text-2xl font-semibold tracking-tight">{{ b.name }}</h3>
        <p class="mt-2 max-w-md text-base/7 text-bone/75">{{ b.summary }}</p>
        <p class="mt-5 text-sm/6">{{ b.kind }} · {{ b.status }}</p>
      </RouterLink>
    </div>
  </section>

  <section class="border-t border-line">
    <div class="mx-auto grid max-w-7xl gap-14 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:px-8">
      <div>
        <h2 class="text-4xl font-semibold sm:text-5xl">A registered New York company</h2>
        <p class="mt-6 max-w-lg text-lg/8">Sterling Conglomerate has operated from Weedsport since 2021. You can look up our filing with the New York Department of State by name or ID.</p>
        <p class="mt-8 font-medium"><RouterLink to="/contact" class="link">Contact us</RouterLink></p>
      </div>
      <CompanyRecord />
    </div>
  </section>
</template>

<script setup>
import Nebula from '@/components/Nebula.vue'
import ProductShot from '@/components/ProductShot.vue'
import CompanyRecord from '@/components/CompanyRecord.vue'
import { businesses } from '@/data'
</script>
