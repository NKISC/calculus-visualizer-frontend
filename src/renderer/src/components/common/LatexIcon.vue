<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import katex from 'katex'

const props = defineProps<{
  expression: string
}>()

const container = ref<HTMLElement>()

const html = computed(() => {
  try {
    return katex.renderToString(props.expression, {
      displayMode: false,
      throwOnError: false,
      trust: true
    })
  } catch {
    return `<span class="katex-error">?</span>`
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
  <span ref="container" class="latex-icon" />
</template>

<style>
.latex-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.latex-icon .katex {
  font-size: 1em;
}

.latex-icon .katex .katex-html {
  display: inline;
}

.latex-icon .katex .katex-mathml {
  display: none;
}
</style>
