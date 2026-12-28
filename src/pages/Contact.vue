<template>
  <PageHero title="Talk to us" nebula="cinder">Email or call, and tell us which business you're asking about.</PageHero>
  <section class="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
    <div class="grid gap-4 md:grid-cols-2">
      <div v-for="c in cards" :key="c.title" class="rounded-2xl bg-panel p-8 ring-1 ring-white/8 sm:p-10">
        <h2 class="text-2xl font-semibold">{{ c.title }}</h2>
        <p class="mt-3 text-base/7">{{ c.text }}</p>
        <p class="mt-6 font-medium"><a :href="c.href" class="link break-words">{{ c.label }}</a></p>
      </div>
      <div class="rounded-2xl bg-panel p-8 ring-1 ring-white/8 sm:p-10">
        <h2 class="text-2xl font-semibold">Mail</h2>
        <address class="mt-3 text-base/7 not-italic text-bone">{{ company.legal }}<br />{{ company.street }}<br />{{ company.city }}</address>
      </div>
    </div>
  </section>
</template>

<script setup>
import PageHero from '@/components/PageHero.vue'
import { company } from '@/data'
const cards = [
  { title: 'Company', text: 'General questions, partnerships, SterlingCAD projects and Boot Blazers.', href: `mailto:${company.email}`, label: company.email },
  { title: 'Digital Firehouse support', text: 'Help with a department website, an account or the mobile app.', href: `mailto:${company.support}`, label: company.support },
  { title: 'Phone', text: 'Call or text for any of our businesses.', href: company.tel, label: company.phone },
]
</script>
