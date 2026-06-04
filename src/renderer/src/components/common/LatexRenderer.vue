<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import katex from 'katex'

const props = defineProps<{
  expression: string
  displayMode?: boolean
}>()

const container = ref<HTMLElement>()

const html = computed(() => {
  try {
    return katex.renderToString(props.expression, {
      displayMode: props.displayMode ?? false,
      throwOnError: false,
      trust: true
    })
  } catch {
    return `<span class="katex-error">${props.expression}</span>`
  }
})

watch(html, () => {
  if (container.value) {
    container.value.innerHTML = html.value
  }
})

onMounted(() => {
  if (container.value) {
    container.value.innerHTML = html.value
  }
})
</script>

<template>
  <div ref="container" class="latex-rendered" />
</template>

<style>
/* KaTeX styles must be unscoped to apply to rendered HTML */
@import 'katex/dist/katex.min.css';

.latex-rendered {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  margin-top: 6px;
  background: var(--color-background-soft);
  border-radius: 8px;
  overflow-x: auto;
  transition: background-color var(--transition-colors);
}

.latex-rendered .katex {
  font-size: 1.05em;
}

.katex-error {
  color: var(--color-text-tertiary);
  font-style: italic;
  font-size: 13px;
}
</style>
