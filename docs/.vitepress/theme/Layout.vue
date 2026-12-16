<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

const DefaultLayout = DefaultTheme.Layout
const route = useRoute()

const rootEl = ref(null)
const progress = ref(0)

let scrollRaf = 0
let stopRoute = null

const onScroll = () => {
  if (scrollRaf) return
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    const top = doc.scrollTop || window.scrollY
    progress.value = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0
    rootEl.value?.classList.toggle('is-scrolled', top > 8)
  })
}

const syncHomeClass = () => {
  const isHome = route.path === '/' || route.path === '/index.html' || route.path === '/index'
  rootEl.value?.classList.toggle('is-home-page', isHome)
}

const playPageIn = () => {
  const el = rootEl.value?.querySelector('.VPContent')
  if (!el) return
  el.classList.remove('ss-page-in')
  void el.offsetWidth
  el.classList.add('ss-page-in')
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  playPageIn()
  syncHomeClass()
  stopRoute = watch(
    () => route.path,
    () => {
      progress.value = 0
      playPageIn()
      syncHomeClass()
    }
  )
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (scrollRaf) cancelAnimationFrame(scrollRaf)
  if (typeof stopRoute === 'function') stopRoute()
})
</script>

<template>
  <div ref="rootEl" class="ss-theme-root">
    <div class="ss-scroll-progress" aria-hidden="true">
      <span class="ss-scroll-progress-bar" :style="{ transform: `scaleX(${progress})` }" />
    </div>
    <DefaultLayout />
  </div>
</template>
