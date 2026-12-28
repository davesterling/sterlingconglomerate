<template>
  <footer class="border-t border-line">
    <div class="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-3">
        <div>
          <BrandMark class="size-9 text-bone" />
          <address class="mt-6 text-sm/6 not-italic">
            <span class="font-medium text-bone">{{ company.legal }}</span><br />
            {{ company.street }}<br />{{ company.city }}<br />
            <a :href="company.tel" class="hover:text-bone">{{ company.phone }}</a>
          </address>
        </div>
        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-2">
          <div v-for="col in cols" :key="col.title">
            <h2 class="text-sm/6 font-semibold !tracking-normal">{{ col.title }}</h2>
            <ul role="list" class="mt-4 space-y-3 text-sm/6">
              <li v-for="l in col.links" :key="l.name">
                <RouterLink v-if="l.to" :to="l.to" class="transition-colors hover:text-bone">{{ l.name }}</RouterLink>
                <a v-else :href="l.href" class="transition-colors hover:text-bone">{{ l.name }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p class="mt-16 text-sm/6">© 2026 Sterling Conglomerate LLC. Digital Firehouse is owned and operated by Sterling Conglomerate LLC.</p>
    </div>
  </footer>
</template>

<script setup>
import BrandMark from './BrandMark.vue'
import { company, businesses } from '@/data'

const cols = [
  { title: 'Companies', links: businesses.map((b) => ({ name: b.name, to: b.to || `/companies#${b.id}` })) },
  { title: 'Company', links: [{ name: 'About', to: '/about' }, { name: 'Contact', to: '/contact' }, { name: 'digitalfirehouse.com', href: 'https://digitalfirehouse.com' }] },
  { title: 'Legal', links: [{ name: 'Privacy policy', to: '/privacy' }, { name: 'Terms of use', to: '/terms' }] },
]
</script>
