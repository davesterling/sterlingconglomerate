import { createApp, createSSRApp } from 'vue'
import './main.css'
import App from './App.vue'
import { makeRouter } from './router'

const root = document.getElementById('app')
const page = root.firstElementChild?.dataset.route
const here = location.pathname.replace(/\/+$/, '') || '/'
// CloudFront serves index.html for unknown paths, so only hydrate when the prerendered page matches the URL.
const matches = page === here
if (!matches) root.innerHTML = ''

const router = makeRouter()
router.afterEach((to) => {
  document.title = to.meta.title
  document.querySelector('meta[name=description]').content = to.meta.description
})
const app = (matches ? createSSRApp : createApp)(App).use(router)
router.isReady().then(() => app.mount(root))
