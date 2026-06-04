import { ref } from 'vue'
import type { TabDefinition } from '@renderer/types/tabs'

export const tabs: TabDefinition[] = [
  {
    id: 'limits',
    label: 'Limits',
    subtitle: 'Explore limits and continuity',
    icon: '\\lim',
    controls: [
      {
        key: 'expression',
        label: 'f(x) =',
        type: 'expression',
        default: 'sin(x) / x',
        placeholder: 'e.g., sin(x)/x',
        latex: true
      },
      {
        key: 'approachX',
        label: 'Approach x =',
        type: 'slider',
        default: 0,
        min: -10,
        max: 10,
        step: 0.1
      },
      {
        key: 'showGraph',
        label: 'Show Graph',
        type: 'toggle',
        default: true
      },
      {
        key: 'showTable',
        label: 'Show Table',
        type: 'toggle',
        default: false
      }
    ]
  },
  {
    id: 'derivatives',
    label: 'Derivatives',
    subtitle: 'Tangent lines and rates of change',
    icon: '\\frac{\\mathrm d x}{\\mathrm d y}',
    controls: [
      {
        key: 'expression',
        label: 'f(x) =',
        type: 'expression',
        default: 'x^2',
        placeholder: 'e.g., x^2 + 3x',
        latex: true
      },
      {
        key: 'pointX',
        label: 'Evaluate at x =',
        type: 'slider',
        default: 1,
        min: -10,
        max: 10,
        step: 0.1
      },
      {
        key: 'order',
        label: 'Derivative Order',
        type: 'select',
        default: '1',
        options: [
          { label: "f'(x) — First", value: '1' },
          { label: "f''(x) — Second", value: '2' },
          { label: "f'''(x) — Third", value: '3' }
        ]
      },
      {
        key: 'showTangent',
        label: 'Show Tangent Line',
        type: 'toggle',
        default: true
      }
    ]
  },
  {
    id: 'integrals',
    label: 'Integrals',
    subtitle: 'Area under curves',
    icon: '\\int',
    controls: [
      {
        key: 'expression',
        label: 'f(x) =',
        type: 'expression',
        default: 'x^2',
        placeholder: 'e.g., x^2',
        latex: true
      },
      {
        key: 'lowerBound',
        label: 'Lower bound',
        type: 'slider',
        default: 0,
        min: -10,
        max: 10,
        step: 0.1
      },
      {
        key: 'upperBound',
        label: 'Upper bound',
        type: 'slider',
        default: 3,
        min: -10,
        max: 10,
        step: 0.1
      },
      {
        key: 'region',
        label: 'Region',
        type: 'select',
        default: 'area',
        options: [
          { label: 'Signed Area', value: 'area' },
          { label: 'Absolute Area', value: 'absolute' },
          { label: 'Between Curves', value: 'between' }
        ]
      },
      {
        key: 'showArea',
        label: 'Shade Region',
        type: 'toggle',
        default: true
      }
    ]
  },
  {
    id: 'series',
    label: 'Series',
    subtitle: 'Infinite sums and convergence',
    icon: '\\sum',
    controls: [
      {
        key: 'expression',
        label: 'Series',
        type: 'expression',
        default: '1/n^2',
        placeholder: 'e.g., 1/n^2, (-1)^n/n',
        latex: true
      },
      {
        key: 'terms',
        label: 'Number of Terms',
        type: 'slider',
        default: 20,
        min: 1,
        max: 200,
        step: 1
      },
      {
        key: 'showPartialSums',
        label: 'Show Partial Sums',
        type: 'toggle',
        default: true
      },
      {
        key: 'showConvergence',
        label: 'Show Convergence',
        type: 'toggle',
        default: false
      }
    ]
  },
  {
    id: 'multivariable',
    label: 'Multivariable',
    subtitle: 'Functions of multiple variables',
    icon: 'f(x,y)',
    controls: [
      {
        key: 'expression',
        label: 'f(x, y) =',
        type: 'expression',
        default: 'sin(x) * cos(y)',
        placeholder: 'e.g., sin(x)*cos(y)',
        latex: true
      },
      {
        key: 'xRange',
        label: 'X Range',
        type: 'slider',
        default: 5,
        min: 1,
        max: 20,
        step: 0.5
      },
      {
        key: 'yRange',
        label: 'Y Range',
        type: 'slider',
        default: 5,
        min: 1,
        max: 20,
        step: 0.5
      },
      {
        key: 'view',
        label: 'View',
        type: 'select',
        default: 'surface',
        options: [
          { label: '3D Surface', value: 'surface' },
          { label: 'Contour Map', value: 'contour' },
          { label: 'Heat Map', value: 'heatmap' }
        ]
      }
    ]
  }
]

const activeTab = ref<string>('limits')

export function useActiveTab(): {
  activeTab: ReturnType<typeof ref<string>>
  tabs: TabDefinition[]
} {
  return { activeTab, tabs }
}
