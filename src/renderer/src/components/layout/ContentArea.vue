<script setup lang="ts">
import { NIcon } from 'naive-ui'
import { EyeOutline } from '@vicons/ionicons5'
import { useActiveTab } from '@renderer/composables/useActiveTab'

defineProps<{
  params: Record<string, string | number | boolean>
}>()

const { tabs, activeTab } = useActiveTab()
</script>

<template>
  <main class="content-area">
    <div class="content-canvas">
      <div class="canvas-placeholder">
        <div class="canvas-placeholder-icon">
          <n-icon :size="48">
            <EyeOutline />
          </n-icon>
        </div>
        <div class="canvas-placeholder-text">Visualization</div>
        <div class="canvas-placeholder-sub">
          {{ tabs.find((t) => t.id === activeTab)?.label ?? 'Select a concept' }}
        </div>
        <div class="canvas-params">
          <div v-for="(value, key) in params" :key="key">
            <span style="color: var(--color-primary)">{{ key }}</span>
            <span style="color: var(--color-text-tertiary)">: </span>
            <span>{{ value }}</span>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
