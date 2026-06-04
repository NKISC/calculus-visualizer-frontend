import type { Component } from 'vue'

export type ControlType = 'expression' | 'slider' | 'select' | 'toggle'

export interface ControlField {
  key: string
  label: string
  type: ControlType
  default: string | number | boolean
  min?: number
  max?: number
  step?: number
  placeholder?: string
  options?: { label: string; value: string }[]
  hint?: string
  latex?: boolean
}

export interface TabDefinition {
  id: string
  label: string
  subtitle: string
  icon: Component | string
  controls: ControlField[]
}
