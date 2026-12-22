import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles/main.css'

createApp(App).mount('#app')

/**
 * Reveal-on-scroll: adds the `reveal-ready` class only when IntersectionObserver
 * is available and the visitor has not asked for reduced motion. Content is
 * always visible when JavaScript is unavailable.
 */
function setupReveal() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !('IntersectionObserver' in window)) return

  const root = document.documentElement
  root.classList.add('reveal-ready')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
  )

  document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => observer.observe(el))
}

setupReveal()
