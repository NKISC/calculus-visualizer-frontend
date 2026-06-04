<script setup lang="ts">
import { NIcon } from 'naive-ui'
import { MoonOutline, SunnyOutline } from '@vicons/ionicons5'
import { useTheme } from '@renderer/composables/useTheme'

const { isDark, toggle } = useTheme()
</script>

<template>
  <div class="theme-toggle">
    <button
      class="theme-btn"
      :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      @click="toggle"
    >
      <n-icon :size="18">
        <MoonOutline v-if="!isDark" />
        <SunnyOutline v-else />
      </n-icon>
    </button>
  </div>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
}

.theme-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  color: var(--color-text-secondary);
  transition: all 0.2s ease;
}

.theme-btn:hover {
  background: var(--sidebar-hover-bg);
  color: var(--color-text);
}
</style>
