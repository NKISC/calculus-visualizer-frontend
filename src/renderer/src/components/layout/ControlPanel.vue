<script setup lang="ts">
import { NInput, NSelect, NSlider, NSwitch } from 'naive-ui'
import LatexRenderer from '@renderer/components/common/LatexRenderer.vue'
import type { TabDefinition } from '@renderer/types/tabs'

const props = defineProps<{
  tab: TabDefinition
  params: Record<string, string | number | boolean>
}>()

const emit = defineEmits<{
  'update:params': [value: Record<string, string | number | boolean>]
}>()

function updateParam(key: string, value: string | number | boolean): void {
  emit('update:params', { ...props.params, [key]: value })
}
</script>

<template>
  <aside class="control-panel">
    <div class="panel-header">
      <div class="panel-title">{{ tab.label }}</div>
      <div class="panel-subtitle">{{ tab.subtitle }}</div>
    </div>
    <div class="panel-body">
      <template v-for="(field, index) in tab.controls" :key="field.key">
        <div v-if="index > 0 && field.key === tab.controls[0]?.key" class="control-divider" />

        <div class="control-group">
          <label class="control-label">{{ field.label }}</label>

          <!-- Expression input -->
          <template v-if="field.type === 'expression'">
            <n-input
              :value="String(params[field.key])"
              :placeholder="field.placeholder"
              :monospace="!field.latex"
              size="small"
              @update:value="updateParam(field.key, $event)"
            />
            <LatexRenderer
              v-if="field.latex && params[field.key]"
              :expression="String(params[field.key])"
              :display-mode="true"
            />
          </template>

          <!-- Slider -->
          <div v-else-if="field.type === 'slider'" class="control-row">
            <n-slider
              :value="Number(params[field.key])"
              :min="field.min"
              :max="field.max"
              :step="field.step"
              style="flex: 1"
              @update:value="updateParam(field.key, $event)"
            />
            <span class="slider-value">{{ params[field.key] }}</span>
          </div>

          <!-- Select -->
          <n-select
            v-else-if="field.type === 'select'"
            :value="String(params[field.key])"
            :options="field.options ?? []"
            size="small"
            @update:value="updateParam(field.key, $event)"
          />

          <!-- Toggle -->
          <div v-else-if="field.type === 'toggle'" class="control-row">
            <n-switch
              :value="Boolean(params[field.key])"
              size="small"
              @update:value="updateParam(field.key, $event)"
            />
            <span class="toggle-label">{{ params[field.key] ? 'On' : 'Off' }}</span>
          </div>

          <div v-if="field.hint" class="control-hint">{{ field.hint }}</div>
        </div>
      </template>
    </div>
  </aside>
</template>

<style scoped>
.slider-value {
  min-width: 40px;
  text-align: right;
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--color-text);
}

.toggle-label {
  font-size: 13px;
  color: var(--color-text-secondary);
}
</style>
