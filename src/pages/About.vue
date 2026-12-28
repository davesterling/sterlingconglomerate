<template>
  <PageHero title="A small company that builds its own software" nebula="slate">Sterling Conglomerate LLC is based in Weedsport, New York. We design, build and run every product we own.</PageHero>

  <section class="border-t border-line">
    <div class="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:px-8">
      <h2 class="text-4xl font-semibold sm:text-5xl">From the shop floor to the cloud</h2>
      <div class="space-y-5 text-lg/8">
        <p>The company was founded in 2021 by Dave Sterling, a software engineer who came up through industrial automation. Before Digital Firehouse, Dave programmed robots and production machinery.</p>
        <p>That background still shapes the work. We like software that behaves like good equipment: it's clear how to use, it holds up every day, and someone picks up the phone when it doesn't.</p>
        <p class="font-medium"><a href="https://dave-sterling.com" class="link">dave-sterling.com</a></p>
      </div>
    </div>
  </section>

  <section class="border-t border-line">
    <div class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
      <h2 class="text-4xl font-semibold sm:text-5xl">What we work on</h2>
      <dl class="mt-14 grid gap-10 lg:grid-cols-3">
        <div v-for="w in work" :key="w.name" class="border-t border-line pt-6">
          <dt class="text-xl font-semibold text-bone">{{ w.name }}</dt>
          <dd class="mt-3 text-base/7">{{ w.text }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <section id="record" class="border-t border-line">
    <div class="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:px-8">
      <div>
        <h2 class="text-4xl font-semibold sm:text-5xl">Company record</h2>
        <p class="mt-6 max-w-lg text-lg/8">Sterling Conglomerate LLC owns and operates every business listed on this site, including Digital Firehouse.</p>
        <p class="mt-8 font-medium"><a href="https://apps.dos.ny.gov/publicInquiry/" class="link">Search New York's public business database</a></p>
      </div>
      <CompanyRecord />
    </div>
  </section>
</template>

<script setup>
import PageHero from '@/components/PageHero.vue'
import CompanyRecord from '@/components/CompanyRecord.vue'
const work = [
  { name: 'Platforms and apps', text: 'Web platforms and mobile apps that people use every day. Digital Firehouse is built and run in-house, from the database to the Android app.' },
  { name: 'Data', text: 'Pipelines that turn raw public records into documented datasets, statistics and APIs. That work is published through Intellect United.' },
  { name: 'Cloud and automation', text: 'The hosting, email, deployment and notification systems behind our products, all of which we run ourselves.' },
]
</script>
