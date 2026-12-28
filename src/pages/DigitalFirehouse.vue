<template>
  <PageHero title="Digital Firehouse" nebula="ember">
    Management software for fire departments, owned and operated by Sterling Conglomerate LLC.
    <template #actions>
      <a href="https://digitalfirehouse.com" class="btn">Visit digitalfirehouse.com</a>
      <a :href="company.play" class="link font-medium">Get it on Google Play</a>
    </template>
  </PageHero>

  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <ProductShot src="/img/dfh-documents.webp" alt="Digital Firehouse document library with folders for a demo fire department" caption="The document library, shown with a demo department." />
  </div>

  <section class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
    <h2 class="max-w-2xl text-4xl font-semibold sm:text-5xl">Less paperwork, more time for the calls</h2>
    <p class="mt-6 max-w-2xl text-lg/8">Many departments run on volunteers. Digital Firehouse was started by volunteer firefighters who wanted the administrative side to take less of their time.</p>
    <dl class="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="f in features" :key="f.name" class="border-t border-line pt-6">
        <dt class="flex items-center gap-3 text-lg font-semibold text-bone"><component :is="f.icon" class="size-5 text-ember" aria-hidden="true" />{{ f.name }}</dt>
        <dd class="mt-3 text-base/7">{{ f.text }}</dd>
      </div>
    </dl>
  </section>

  <section class="relative isolate border-y border-line">
    <div class="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:px-8">
      <h2 class="text-4xl font-semibold sm:text-5xl">Who owns Digital Firehouse</h2>
      <div class="space-y-5 text-lg/8">
        <p>Digital Firehouse is a product and brand of <strong class="font-semibold text-bone">Sterling Conglomerate LLC</strong>. The company owns the software, the website at digitalfirehouse.com and the Digital Firehouse mobile app.</p>
        <p>Customer agreements, billing and support for Digital Firehouse are handled by Sterling Conglomerate LLC.</p>
        <p class="font-medium"><a :href="`mailto:${company.support}`" class="link">{{ company.support }}</a></p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { GlobeAltIcon, UserGroupIcon, BellAlertIcon, DocumentTextIcon, WrenchScrewdriverIcon, HeartIcon } from '@heroicons/vue/24/outline'
import PageHero from '@/components/PageHero.vue'
import ProductShot from '@/components/ProductShot.vue'
import { company } from '@/data'

const features = [
  { name: 'Department website', icon: GlobeAltIcon, text: 'A public site the department can update itself, with news, apparatus, events and professional email.' },
  { name: 'Members and recruiting', icon: UserGroupIcon, text: 'Rosters, roles and permissions, plus online applications for people who want to join.' },
  { name: 'Call logs', icon: BellAlertIcon, text: 'A running record of calls, with yearly counts and notifications for members.' },
  { name: 'Documents and forms', icon: DocumentTextIcon, text: 'SOPs, bylaws and custom forms in one library, with control over who can see each file.' },
  { name: 'Equipment and fuel', icon: WrenchScrewdriverIcon, text: 'Track equipment, maintenance and fuel use without a separate spreadsheet.' },
  { name: 'Fundraising', icon: HeartIcon, text: 'Online donations, fundraisers and merchandise, managed alongside everything else.' },
]
</script>
