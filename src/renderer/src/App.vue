<script setup lang="ts">
import { computed, reactive } from 'vue'
import { type GlobalThemeOverrides, NConfigProvider, NMessageProvider } from 'naive-ui'
import AppSidebar from '@renderer/components/layout/AppSidebar.vue'
import ContentArea from '@renderer/components/layout/ContentArea.vue'
import ControlPanel from '@renderer/components/layout/ControlPanel.vue'
import { useTheme } from '@renderer/composables/useTheme'
import { useActiveTab } from '@renderer/composables/useActiveTab'

const { naiveTheme } = useTheme()
const { activeTab, tabs } = useActiveTab()

const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#4361ee',
    primaryColorHover: '#3a56d4',
    borderRadius: '8px',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
  }
}

// Per-tab parameter state, initialized from tab control defaults
const tabParams = reactive<Record<string, Record<string, string | number | boolean>>>(
  Object.fromEntries(
    tabs.map((tab) => [tab.id, Object.fromEntries(tab.controls.map((c) => [c.key, c.default]))])
  )
)

const currentTab = computed(() => tabs.find((t) => t.id === activeTab.value))
const currentParams = computed(() => tabParams[activeTab.value] ?? {})

function updateParams(newParams: Record<string, string | number | boolean>): void {
  tabParams[activeTab.value] = newParams
}
</script>

<template>
  <n-config-provider :theme="naiveTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <div class="app-layout">
        <AppSidebar />
        <ContentArea :params="currentParams" />
        <ControlPanel
          v-if="currentTab"
          :tab="currentTab"
          :params="currentParams"
          @update:params="updateParams"
        />
      </div>
    </n-message-provider>
  </n-config-provider>
</template>
