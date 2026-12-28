import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import Home from './pages/Home.vue'
import Companies from './pages/Companies.vue'
import DigitalFirehouse from './pages/DigitalFirehouse.vue'
import About from './pages/About.vue'
import Contact from './pages/Contact.vue'
import Privacy from './pages/Privacy.vue'
import Terms from './pages/Terms.vue'
import NotFound from './pages/NotFound.vue'

export const routes = [
  { path: '/', component: Home, meta: { title: 'Sterling Conglomerate LLC | Parent company of Digital Firehouse', description: 'Sterling Conglomerate LLC is a New York company that owns and operates Digital Firehouse, Intellect United, SterlingCAD, Boot Blazers and DogePay.' } },
  { path: '/companies', component: Companies, meta: { title: 'Our companies | Sterling Conglomerate LLC', description: 'The businesses owned and operated by Sterling Conglomerate LLC, from fire service software to engineering and consumer products.' } },
  { path: '/digital-firehouse', component: DigitalFirehouse, meta: { title: 'Digital Firehouse | Owned by Sterling Conglomerate LLC', description: 'Digital Firehouse is fire department management software owned and operated by Sterling Conglomerate LLC.' } },
  { path: '/about', component: About, meta: { title: 'About | Sterling Conglomerate LLC', description: 'Who runs Sterling Conglomerate LLC, how we work, and our New York company record.' } },
  { path: '/contact', component: Contact, meta: { title: 'Contact | Sterling Conglomerate LLC', description: 'Phone, email and mailing address for Sterling Conglomerate LLC and Digital Firehouse support.' } },
  { path: '/privacy', component: Privacy, meta: { title: 'Privacy policy | Sterling Conglomerate LLC', description: 'How sterlingconglomerate.com handles personal information.' } },
  { path: '/terms', component: Terms, meta: { title: 'Terms of use | Sterling Conglomerate LLC', description: 'Terms for using sterlingconglomerate.com.' } },
  { path: '/:all(.*)*', component: NotFound, meta: { title: 'Page not found | Sterling Conglomerate LLC', description: 'This page does not exist.' } },
]

export const makeRouter = () => createRouter({
  history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
  routes,
  scrollBehavior: (to, from, saved) => saved || (to.hash ? { el: to.hash, top: 96 } : { top: 0 }),
})
