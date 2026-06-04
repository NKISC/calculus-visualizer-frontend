import { computed, type ComputedRef, ref, watchEffect } from 'vue'
import { darkTheme } from 'naive-ui'

const STORAGE_KEY = 'calc-viz-theme'

type ThemeMode = 'light' | 'dark'

function getInitialTheme(): ThemeMode {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const mode = ref<ThemeMode>(getInitialTheme())

// Sync .dark class and localStorage
watchEffect(() => {
  localStorage.setItem(STORAGE_KEY, mode.value)
  document.documentElement.classList.toggle('dark', mode.value === 'dark')
})

export function useTheme(): {
  mode: ReturnType<typeof ref<ThemeMode>>
  isDark: ComputedRef<boolean>
  naiveTheme: ComputedRef<import('naive-ui').GlobalTheme | null>
  toggle: () => void
} {
  const isDark = computed(() => mode.value === 'dark')
  const naiveTheme = computed(() => (isDark.value ? darkTheme : null))

  function toggle(): void {
    mode.value = isDark.value ? 'light' : 'dark'
  }

  return { mode, isDark, naiveTheme, toggle }
}
