<template>
  <LegalPage title="Terms of use">
    <p>These terms cover sterlingconglomerate.com, which is owned and operated by Sterling Conglomerate LLC, a New York limited liability company. By using this site you agree to them.</p>
    <h2>Ownership</h2>
    <p>Sterling Conglomerate LLC owns and operates Digital Firehouse, Intellect United, SterlingCAD, Boot Blazers and DogePay. The text, design, names and logos on this site belong to Sterling Conglomerate LLC or are used with permission. Please ask before reusing them.</p>
    <h2>Our products</h2>
    <p>This site describes our businesses in general terms. Each product or service may have its own terms, and those apply when you use it. Nothing on this site is an offer to sell securities or an invitation to invest.</p>
    <h2>Using this site</h2>
    <p>Please don't try to disrupt the site, gain access you weren't given, or misrepresent a connection with us.</p>
    <h2>Links and liability</h2>
    <p>We link to other websites that we may not control. This site is provided as is. To the extent the law allows, we are not liable for losses that come from relying on it.</p>
    <h2>Governing law and contact</h2>
    <p>New York law governs these terms. Questions can go to <a :href="`mailto:${company.email}`">{{ company.email }}</a>.</p>
  </LegalPage>
</template>

<script setup>
import LegalPage from '@/components/LegalPage.vue'
import { company } from '@/data'
</script>
