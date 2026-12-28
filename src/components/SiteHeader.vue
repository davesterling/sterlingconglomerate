<template>
  <header class="absolute inset-x-0 top-0 z-40">
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8" aria-label="Main">
      <RouterLink to="/" class="flex items-center gap-3 text-bone">
        <BrandMark class="size-8" />
        <span class="font-semibold tracking-tight">Sterling Conglomerate</span>
      </RouterLink>
      <button type="button" class="-m-2.5 p-2.5 text-bone md:hidden" @click="open = true">
        <span class="sr-only">Open menu</span>
        <Bars3Icon class="size-6" aria-hidden="true" />
      </button>
      <div class="hidden gap-x-9 md:flex">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="text-sm/6 font-medium text-ash transition-colors hover:text-bone" active-class="!text-bone">{{ item.name }}</RouterLink>
      </div>
    </nav>
    <Dialog class="md:hidden" :open="open" @close="open = false">
      <DialogPanel class="fixed inset-0 z-50 overflow-y-auto bg-void px-6 py-6">
        <div class="flex items-center justify-between">
          <RouterLink to="/" class="flex items-center gap-3 text-bone" @click="open = false">
            <BrandMark class="size-8" />
            <span class="font-semibold tracking-tight">Sterling Conglomerate</span>
          </RouterLink>
          <button type="button" class="-m-2.5 p-2.5 text-bone" @click="open = false">
            <span class="sr-only">Close menu</span>
            <XMarkIcon class="size-6" aria-hidden="true" />
          </button>
        </div>
        <div class="mt-12 divide-y divide-line border-y border-line">
          <RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="block py-5 text-2xl font-semibold tracking-tight text-bone" @click="open = false">{{ item.name }}</RouterLink>
        </div>
      </DialogPanel>
    </Dialog>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { Dialog, DialogPanel } from '@headlessui/vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import BrandMark from './BrandMark.vue'

const nav = [
  { name: 'Companies', to: '/companies' },
  { name: 'Digital Firehouse', to: '/digital-firehouse' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
]
const open = ref(false)
</script>
