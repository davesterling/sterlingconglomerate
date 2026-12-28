<template>
  <LegalPage title="Privacy policy">
    <p>This policy covers sterlingconglomerate.com, which is owned and operated by Sterling Conglomerate LLC. Our products have their own policies. For Digital Firehouse, including its mobile app, see the <a href="https://digitalfirehouse.com/privacy">Digital Firehouse privacy policy</a>.</p>
    <h2>What this site collects</h2>
    <p>This site has no accounts, forms, advertising or analytics trackers, and it does not set cookies. Our hosting provider may record standard technical details, such as IP address, browser type and the page requested, to deliver the site and keep it secure.</p>
    <h2>When you contact us</h2>
    <p>If you email, call or text us, we receive your contact details and whatever you choose to share. We use that to reply and to keep a record of the conversation. We do not sell it.</p>
    <h2>Your choices</h2>
    <p>You can ask us what information we hold about you, or ask us to correct or delete it, by emailing <a :href="`mailto:${company.email}`">{{ company.email }}</a>. We may need to keep some records where the law requires it.</p>
    <h2>Changes and contact</h2>
    <p>If this policy changes, we will post the new version here with a new date. Questions can go to {{ company.legal }}, {{ company.street }}, {{ company.city }}.</p>
  </LegalPage>
</template>

<script setup>
import LegalPage from '@/components/LegalPage.vue'
import { company } from '@/data'
</script>
