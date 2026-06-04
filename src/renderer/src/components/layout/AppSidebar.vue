<script setup lang="ts">
import { NIcon, NTooltip } from 'naive-ui'
import LatexIcon from '@renderer/components/common/LatexIcon.vue'
import ThemeToggle from '@renderer/components/common/ThemeToggle.vue'
import { useActiveTab } from '@renderer/composables/useActiveTab'
import type { Component } from 'vue'

const { activeTab, tabs } = useActiveTab()

function isComponent(icon: Component | string): icon is Component {
  return typeof icon !== 'string'
}
</script>

<template>
  <aside class="sidebar">
    <nav class="sidebar-nav">
      <n-tooltip v-for="tab in tabs" :key="tab.id" placement="right" :delay="400">
        <template #trigger>
          <button
            :class="['sidebar-item', { active: activeTab === tab.id }]"
            @click="activeTab = tab.id"
          >
            <n-icon v-if="isComponent(tab.icon)" :size="22">
              <component :is="tab.icon" />
            </n-icon>
            <LatexIcon v-else :expression="tab.icon" />
          </button>
        </template>
        {{ tab.label }}
      </n-tooltip>
    </nav>
    <div class="sidebar-footer">
      <ThemeToggle />
    </div>
  </aside>
</template>
