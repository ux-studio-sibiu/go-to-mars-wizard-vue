<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { marsSteps } from '~~/shared/wizard/steps/mars'
import WizardDialog from '~/wizard/components/wizard-dialog.vue'
import { marsStepRegistry } from '~/wizard/steps/mars/registry'

definePageMeta({ layout: 'blank' })

useHead({
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&family=Share+Tech+Mono&family=Cinzel:wght@400;600;700;900&display=swap',
    },
  ],
})

const open = ref(false)

// Pick a random Mars background once per page load. Filenames inlined because
// extensions are mixed (mars-6 and mars-8 are PNGs).
const BACKGROUNDS = [
  '/backgrounds/mars-1.jpg',
  '/backgrounds/mars-2.jpg',
  '/backgrounds/mars-3.jpg',
  '/backgrounds/mars-4.jpg',
  '/backgrounds/mars-5.jpg',
  '/backgrounds/mars-6.png',
  '/backgrounds/mars-7.jpg',
  '/backgrounds/mars-8.png',
  '/backgrounds/mars-9.jpg',
]
const bgIndex = ref(Math.floor(Math.random() * BACKGROUNDS.length))
const bgSrc = computed(() => BACKGROUNDS[bgIndex.value])

// Press Q / W to cycle through the backgrounds (previous / next, wrapping).
function onKeydown(e: KeyboardEvent) {
  // Ignore when typing into form controls so the wizard inputs aren't hijacked.
  const target = e.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return

  const key = e.key.toLowerCase()
  if (key === 'q') bgIndex.value = (bgIndex.value - 1 + BACKGROUNDS.length) % BACKGROUNDS.length
  else if (key === 'w') bgIndex.value = (bgIndex.value + 1) % BACKGROUNDS.length
}
onMounted(() => { if (import.meta.client) window.addEventListener('keydown', onKeydown) })
onBeforeUnmount(() => { if (import.meta.client) window.removeEventListener('keydown', onKeydown) })

const route = useRoute()
const router = useRouter()
type StyleParam = '' | 'dark' | 'mars' | 'winamp'
const CLASS_MAP: Record<StyleParam, string> = { '': '', 'dark': 'dark', 'mars': 'theme-mars', 'winamp': 'theme-winamp' }

const styleParam = computed<StyleParam>({
  get() {
    const s = route.query.style
    if (s === 'dark' || s === 'mars' || s === 'winamp') return s
    return ''
  },
  set(value: StyleParam) {
    router.replace({ query: value ? { style: value } : {} })
  },
})

const themeClass = computed(() => CLASS_MAP[styleParam.value])

watch(themeClass, (newClass, oldClass) => {
  if (!import.meta.client) return
  const root = document.documentElement
  if (oldClass) root.classList.remove(oldClass)
  if (newClass) root.classList.add(newClass)
}, { immediate: true })

onBeforeUnmount(() => {
  if (!import.meta.client) return
  if (themeClass.value) document.documentElement.classList.remove(themeClass.value)
})
</script>

<template>
  <main class="mars-page relative isolate flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-background p-6">
    <img :src="bgSrc" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover">
    <h1 class="mars-page-title relative z-10 text-center font-bold tracking-tight">Mars Relocation Program — 2026</h1>
    <p class="mars-page-subtitle relative z-10 max-w-md text-center">Apply for a one-way ticket to humanity's red and dusty future. Applications close when Earth does.</p>

    <div class="relative z-10 flex flex-wrap items-center justify-center gap-3">
      <label class="flex items-center gap-2 text-sm">
        <span>Theme</span>
        <Select v-model="styleParam" class="w-44">
          <option value="">Default (light)</option>
          <option value="dark">Dark</option>
          <option value="mars">Mars (rust)</option>
          <option value="winamp">Good ol' Winamp</option>
        </Select>
      </label>
      <Button variant="btn-primary" size="lg" @click="open = true">Begin application</Button>
    </div>

    <WizardDialog v-model:open="open" :steps="marsSteps" :step-registry="marsStepRegistry" fallback-title="Mars Relocation Application">
      <template #review="{ wizard: w }">
        <h3 class="text-lg font-semibold">Ready for launch?</h3>
        <p class="mt-2 text-sm">All required steps completed. There is no return flight.</p>
        <div class="mt-4 flex gap-2">
          <Button variant="btn-default" :disabled="w.isSubmitting.value" @click="w.back">Back</Button>
          <Button variant="btn-primary" :disabled="w.isSubmitting.value" @click="w.finalize">Launch</Button>
        </div>
      </template>

      <template #done="{ payload }">
        <h3 class="text-lg font-semibold">Application transmitted to Mars Control.</h3>
        <p class="mt-2 text-sm">Keep this confirmation for your records. There is no return flight.</p>
        <pre class="mt-4 overflow-auto rounded bg-muted p-3 text-xs">{{ JSON.stringify(payload, null, 2) }}</pre>
      </template>
    </WizardDialog>
  </main>
</template>

<style scoped lang="scss" src="./mars.scss"></style>
<style scoped lang="scss" src="./mars.theme-dark.scss"></style>
<style scoped lang="scss" src="./mars.theme-mars.scss"></style>
